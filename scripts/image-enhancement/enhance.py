"""Deterministic photo enhancement and product-aware 4:5 framing.

No generative upscaling or inpainting is used, so label text and packaging
artwork remain the photographed originals.
"""

from __future__ import annotations

import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageOps

from config import (
    CARD_SIZE,
    CLOSEUP_SIZE,
    FULL_ORIGINAL_WIDTH,
    SECONDARY_WIDTH,
    SITE_CROP_SIZE,
    SOURCE_BY_PUBLIC,
    SOURCE_DIR,
    WORK_ROOT,
)


def read_rgb(path: Path) -> np.ndarray:
    with Image.open(path) as image:
        return np.array(image.convert("RGB"))


def write_webp(array: np.ndarray, path: Path, quality: int = 88) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    image = Image.fromarray(np.clip(array, 0, 255).astype(np.uint8), "RGB")
    image.save(path, "WEBP", quality=quality, method=6)


def neutral_white_balance(rgb: np.ndarray) -> np.ndarray:
    """Correct mild casts using bright, low-saturation pixels (caps and labels)."""
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    saturation = hsv[:, :, 1]
    value = hsv[:, :, 2]
    mask = (saturation < 40) & (value > 165)
    if int(mask.sum()) < 400:
        return rgb

    means = rgb[mask].reshape(-1, 3).mean(axis=0)
    target = float(means.mean())
    gains = np.clip(target / np.maximum(means, 1.0), 0.94, 1.06)
    corrected = rgb.astype(np.float32) * gains.reshape(1, 1, 3)
    return np.clip(corrected, 0, 255).astype(np.uint8)


def enhance_base(rgb: np.ndarray) -> np.ndarray:
    """Denoise, balance and gently lift a source photograph."""
    balanced = neutral_white_balance(rgb)

    denoised = cv2.fastNlMeansDenoisingColored(
        balanced, None, h=3, hColor=4, templateWindowSize=7, searchWindowSize=21
    )

    lab = cv2.cvtColor(denoised, cv2.COLOR_RGB2LAB)
    lightness, channel_a, channel_b = cv2.split(lab)
    clahe = cv2.createCLAHE(clipLimit=1.2, tileGridSize=(8, 8))
    local = clahe.apply(lightness)
    lightness = cv2.addWeighted(lightness, 0.55, local, 0.45, 0)

    # Gentle exposure lift with a soft highlight ceiling.
    p99 = float(np.percentile(lightness, 99.5))
    gain = min(1.07, 246.0 / max(p99, 1.0))
    lightness = np.clip(lightness.astype(np.float32) * gain, 0, 255)
    lightness = np.clip(255.0 * np.power(lightness / 255.0, 0.98), 0, 255).astype(
        np.uint8
    )

    merged = cv2.cvtColor(
        cv2.merge([lightness, channel_a, channel_b]), cv2.COLOR_LAB2RGB
    )
    return merged


def upscale_and_sharpen(rgb: np.ndarray, target_width: int) -> np.ndarray:
    height = round(rgb.shape[0] * target_width / rgb.shape[1])
    resized = cv2.resize(
        rgb, (target_width, height), interpolation=cv2.INTER_LANCZOS4
    )
    blurred = cv2.GaussianBlur(resized, (0, 0), 1.15)
    difference = resized.astype(np.float32) - blurred.astype(np.float32)
    gate = (np.abs(difference) > 1.5).astype(np.float32)
    sharpened = resized.astype(np.float32) + 0.38 * difference * gate
    return np.clip(sharpened, 0, 255).astype(np.uint8)


def _extend_pad_horizontal(image: np.ndarray, target_width: int) -> np.ndarray:
    """Extend a too-narrow crop with a blurred edge sample.

    A mirrored fill repeats wall and grass detail visibly on tall bottles;
    stretching and defocusing the edge strip reads as depth of field instead.
    """
    width = image.shape[1]
    if target_width <= width:
        start = max(0, (width - target_width) // 2)
        return image[:, start : start + target_width]

    pad_total = target_width - width
    left_pad = pad_total // 2
    right_pad = pad_total - left_pad
    sample = max(8, min(width // 4, 60))

    def extension(strip: np.ndarray, needed: int) -> np.ndarray:
        if needed <= 0:
            return image[:, :0]
        stretched = cv2.resize(
            strip, (needed, image.shape[0]), interpolation=cv2.INTER_LINEAR
        )
        return cv2.GaussianBlur(stretched, (0, 0), 16)

    left = extension(image[:, :sample], left_pad)
    right = extension(image[:, width - sample :], right_pad)

    blend = min(40, left_pad, right_pad, width)
    if blend > 1:
        alpha = np.linspace(0.0, 1.0, blend, dtype=np.float32)[None, :, None]
        left[:, left_pad - blend :] = (
            left[:, left_pad - blend :] * (1.0 - alpha)
            + image[:, :blend].astype(np.float32) * alpha
        )
        alpha = np.linspace(1.0, 0.0, blend, dtype=np.float32)[None, :, None]
        right[:, :blend] = (
            right[:, :blend] * (1.0 - alpha)
            + image[:, width - blend :].astype(np.float32) * alpha
        )

    return np.hstack(
        [left.astype(np.uint8), image, right.astype(np.uint8)]
    )


def crop_4x5(
    image: np.ndarray,
    bbox: tuple[int, int, int, int],
    margin: float = 0.84,
    vertical_bias: float = 0.50,
) -> np.ndarray:
    """Frame a product inside 4:5, padding only when a tall pack would clip.

    `margin` is the fraction of the crop that the product height may occupy.
    """
    height, width = image.shape[:2]
    x0, y0, x1, y1 = bbox
    product_width = max(1, x1 - x0)
    product_height = max(1, y1 - y0)

    crop_height = min(height, max(product_height / margin, product_width / 0.72))
    crop_width = crop_height * 0.8

    center_x = (x0 + x1) / 2.0
    center_y = (y0 + y1) / 2.0
    top = int(round(center_y - crop_height * vertical_bias))
    top = max(0, min(height - int(round(crop_height)), top))
    bottom = min(height, top + int(round(crop_height)))
    actual_height = bottom - top

    if crop_width <= width:
        left = int(round(center_x - crop_width / 2.0))
        left = max(0, min(width - int(round(crop_width)), left))
        right = min(width, left + int(round(crop_width)))
        crop = image[top:bottom, left:right]
    else:
        left = 0
        right = width
        crop = image[top:bottom, left:right]
        crop = _extend_pad_horizontal(crop, int(round(crop_width)))

    return crop


def crop_label_closeup(
    image: np.ndarray,
    bbox: tuple[int, int, int, int],
    hint: tuple[float, float, float, float],
    target: tuple[int, int] = (1600, 2000),
    padding: float = 0.06,
) -> np.ndarray:
    """Crop the printed label area using a product-specific relative hint."""
    height, width = image.shape[:2]
    x0, y0, x1, y1 = bbox
    product_width = x1 - x0
    product_height = y1 - y0

    hx0, hy0, hx1, hy1 = hint
    label_x0 = int(round(x0 + hx0 * product_width))
    label_y0 = int(round(y0 + hy0 * product_height))
    label_x1 = int(round(x0 + hx1 * product_width))
    label_y1 = int(round(y0 + hy1 * product_height))

    pad_x = int(round((label_x1 - label_x0) * padding))
    pad_y = int(round((label_y1 - label_y0) * padding))
    label_x0 = max(0, label_x0 - pad_x)
    label_y0 = max(0, label_y0 - pad_y)
    label_x1 = min(width, label_x1 + pad_x)
    label_y1 = min(height, label_y1 + pad_y)

    label_width = max(1, label_x1 - label_x0)
    label_height = max(1, label_y1 - label_y0)

    target_ratio = target[0] / target[1]
    if label_width / label_height > target_ratio:
        crop_height = label_width / target_ratio
        crop_width = label_width
    else:
        crop_width = label_height * target_ratio
        crop_height = label_height

    center_x = (label_x0 + label_x1) / 2.0
    center_y = (label_y0 + label_y1) / 2.0
    left = int(round(center_x - crop_width / 2.0))
    top = int(round(center_y - crop_height / 2.0))
    left = max(0, min(width - int(round(crop_width)), left))
    top = max(0, min(height - int(round(crop_height)), top))
    right = min(width, left + int(round(crop_width)))
    bottom = min(height, top + int(round(crop_height)))

    crop = image[top:bottom, left:right]
    if crop.shape[1] < int(round(crop_width)) or crop.shape[0] < int(round(crop_height)):
        crop = _extend_pad_horizontal(crop, int(round(crop_width)))

    factor = max(target[0] / crop.shape[1], target[1] / crop.shape[0])
    resized = cv2.resize(
        crop,
        (max(target[0], int(round(crop.shape[1] * factor))),
         max(target[1], int(round(crop.shape[0] * factor)))),
        interpolation=cv2.INTER_LANCZOS4,
    )
    start_y = max(0, (resized.shape[0] - target[1]) // 2)
    start_x = max(0, (resized.shape[1] - target[0]) // 2)
    resized = resized[start_y : start_y + target[1], start_x : start_x + target[0]]

    # A second, light sharpening pass restores edge definition lost in the crop
    # upscale without touching the underlying label content.
    soft = cv2.GaussianBlur(resized, (0, 0), 0.9)
    edge = resized.astype(np.float32) - soft.astype(np.float32)
    gate = (np.abs(edge) > 1.2).astype(np.float32)
    resized = np.clip(resized.astype(np.float32) + 0.32 * edge * gate, 0, 255)
    return resized.astype(np.uint8)


def resize_exact(image: np.ndarray, size: tuple[int, int]) -> np.ndarray:
    return cv2.resize(image, size, interpolation=cv2.INTER_LANCZOS4)


def enhance_primary(slug: str, public_name: str, bbox: tuple[int, int, int, int],
                    closeup_hint: tuple[float, float, float, float]) -> dict:
    source_path = SOURCE_DIR / SOURCE_BY_PUBLIC[public_name]
    original = read_rgb(source_path)
    base = enhance_base(original)
    full = upscale_and_sharpen(base, FULL_ORIGINAL_WIDTH)

    scale = FULL_ORIGINAL_WIDTH / original.shape[1]
    scaled_bbox = tuple(int(round(value * scale)) for value in bbox)
    framed = crop_4x5(full, scaled_bbox)
    framed = resize_exact(framed, SITE_CROP_SIZE)

    closeup = crop_label_closeup(full, scaled_bbox, closeup_hint)
    card = resize_exact(framed, CARD_SIZE)

    output_dir = WORK_ROOT / "enhanced" / slug
    write_webp(full, output_dir / "original-enhanced.webp", quality=90)
    write_webp(framed, output_dir / "original-enhanced-4x5.webp", quality=90)
    write_webp(card, output_dir / "card.webp", quality=88)
    write_webp(closeup, output_dir / "closeup.webp", quality=90)

    return {
        "slug": slug,
        "source": source_path.name,
        "source_size": [original.shape[1], original.shape[0]],
        "full_size": [full.shape[1], full.shape[0]],
        "crop_size": list(SITE_CROP_SIZE),
        "card_size": list(CARD_SIZE),
        "closeup_size": list(CLOSEUP_SIZE),
        "bbox": list(bbox),
    }


CLOSEUP_HINTS = {
    "ashwagandha": (0.04, 0.30, 0.96, 0.94),
    "yograj-guggul": (0.04, 0.28, 0.96, 0.94),
    "herbal-nutrient": (0.03, 0.28, 0.97, 0.95),
    "lip-o-gen": (0.03, 0.30, 0.97, 0.95),
    "ortho-gen-oil": (0.04, 0.36, 0.96, 0.96),
    "moringa": (0.03, 0.28, 0.97, 0.95),
    "livi-kare": (0.04, 0.42, 0.96, 0.96),
    "ayur-nutri-more": (0.02, 0.18, 0.98, 0.88),
    "ortho-gen-roll-on": (0.04, 0.44, 0.96, 0.98),
    "b-safe": (0.02, 0.06, 0.98, 0.96),
    "slim-tea": (0.02, 0.12, 0.98, 0.96),
}


if __name__ == "__main__":
    import sys

    from config import PRODUCTS

    slugs = sys.argv[1:] or ["ashwagandha"]
    cutout_meta = json.loads((WORK_ROOT / "cutouts.json").read_text(encoding="utf-8"))
    for slug in slugs:
        product = next(item for item in PRODUCTS if item["slug"] == slug)
        bbox = tuple(cutout_meta[slug]["bbox"])
        meta = enhance_primary(slug, product["primary"], bbox, CLOSEUP_HINTS[slug])
        print(json.dumps(meta, indent=2))
