"""Compose premium studio packshots from the cleaned product cutouts.

Only the set, light and shadows are generated. Product pixels, label text and
packaging artwork remain the photographed originals.
"""

from __future__ import annotations

import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from config import GOLD, GREEN, IVORY, PRODUCT_BY_SLUG, SAGE, STUDIO_SIZE, WORK_ROOT
from enhance import enhance_base, upscale_and_sharpen


def vertical_gradient(size: tuple[int, int]) -> Image.Image:
    width, height = size
    top = np.array((252, 250, 245), dtype=np.float32)
    bottom = np.array((240, 236, 224), dtype=np.float32)
    ramp = np.linspace(0.0, 1.0, height, dtype=np.float32)[:, None, None]
    rows = top[None, None, :] * (1.0 - ramp) + bottom[None, None, :] * ramp
    array = np.repeat(rows, width, axis=1).astype(np.uint8)
    return Image.fromarray(array, "RGB").convert("RGBA")


def radial_light(size: tuple[int, int]) -> Image.Image:
    """A smooth, edge-free top light wash (no visible ellipse boundary)."""
    width, height = size
    y, x = np.ogrid[:height, :width]
    distance = np.sqrt(
        ((x - width * 0.50) / (width * 0.90)) ** 2
        + ((y - height * 0.30) / (height * 0.95)) ** 2
    )
    strength = np.clip(1.0 - distance, 0, 1) ** 2 * 0.30
    mask = Image.fromarray((strength * 255).astype(np.uint8), "L")
    layer = Image.new("RGBA", size, (255, 253, 247, 0))
    layer.putalpha(mask)
    return layer


def botanical_arch(size: tuple[int, int]) -> Image.Image:
    width, height = size
    mask = Image.new("L", size, 0)
    draw = ImageDraw.Draw(mask)
    draw.rectangle(
        [width * 0.14, height * 0.34, width * 0.86, height * 0.94], fill=255
    )
    draw.ellipse(
        [width * 0.14, height * 0.05, width * 0.86, height * 0.63], fill=255
    )
    mask = mask.filter(ImageFilter.GaussianBlur(150))
    layer = Image.new("RGBA", size, SAGE + (0,))
    layer.putalpha(mask.point(lambda value: int(value * 0.10)))
    return layer


def floor_plane(size: tuple[int, int]) -> Image.Image:
    width, height = size
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    draw.rectangle(
        [0, int(height * 0.84), width, height], fill=(238, 233, 220, 95)
    )
    return layer.filter(ImageFilter.GaussianBlur(55))


def vignette(size: tuple[int, int]) -> Image.Image:
    width, height = size
    y, x = np.ogrid[:height, :width]
    distance = np.sqrt(
        ((x - width / 2) / (width * 0.68)) ** 2
        + ((y - height * 0.44) / (height * 0.74)) ** 2
    )
    strength = np.clip((distance - 0.58) / 0.82, 0, 1) * 0.10
    alpha = Image.fromarray((strength * 255).astype(np.uint8), "L")
    layer = Image.new("RGBA", size, GREEN + (0,))
    layer.putalpha(alpha)
    return layer


def soft_ellipse_shadow(
    size: tuple[int, int],
    center: tuple[int, int],
    width: int,
    height: int,
    color: tuple[int, int, int],
    opacity: int,
    blur: int,
) -> Image.Image:
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    draw.ellipse(
        [
            center[0] - width // 2,
            center[1] - height // 2,
            center[0] + width // 2,
            center[1] + height // 2,
        ],
        fill=color + (opacity,),
    )
    return layer.filter(ImageFilter.GaussianBlur(blur))


def product_shadow(
    alpha: Image.Image,
    size: tuple[int, int],
    offset: tuple[int, int],
    opacity: float,
    blur: int,
) -> Image.Image:
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    tint = Image.new("RGBA", alpha.size, (38, 48, 40, 0))
    tint.putalpha(alpha.point(lambda value: int(value * opacity)))
    layer.alpha_composite(tint, offset)
    return layer.filter(ImageFilter.GaussianBlur(blur))


def neutralize_white_spill(rgb: np.ndarray) -> np.ndarray:
    """Pull green grass reflections out of white plastic and cream labels."""
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    mask = (hsv[:, :, 1] < 42) & (hsv[:, :, 2] > 125)
    if int(mask.sum()) < 200:
        return rgb
    gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY).astype(np.float32)
    result = rgb.astype(np.float32)
    result[mask] = result[mask] * 0.66 + gray[mask, None] * 0.34
    return np.clip(result, 0, 255).astype(np.uint8)


def remove_green_base(
    rgb: np.ndarray, alpha: Image.Image, kind: str
) -> tuple[np.ndarray, Image.Image]:
    """Turn grass in front of the base into neutral shadow and fade the cut."""
    mask = np.array(alpha)
    result = rgb.copy()

    if kind != "box":
        band = max(24, int(mask.shape[0] * 0.10))
        bottom = result[-band:].astype(np.int16)
        green = (
            (bottom[:, :, 1] > bottom[:, :, 0] + 2)
            & (bottom[:, :, 1] > bottom[:, :, 2] + 2)
            & (bottom[:, :, 1] < 232)
        )
        if int(green.sum()):
            gray = cv2.cvtColor(result[-band:], cv2.COLOR_RGB2GRAY)
            target = result[-band:]
            target[green] = gray[green, None]
            result[-band:] = target

    height = mask.shape[0]
    fade = max(12, int(height * 0.012))
    ramp = np.ones((height, 1), dtype=np.float32)
    ramp[-fade:, 0] = np.linspace(1.0, 0.0, fade, dtype=np.float32)
    mask = (mask.astype(np.float32) * ramp).astype(np.uint8)
    return result, Image.fromarray(mask, "L")


def compose(slug: str, kind: str) -> dict:
    cutout_path = WORK_ROOT / "cutouts" / f"{slug}.png"
    cutout = Image.open(cutout_path).convert("RGBA")
    bbox = cutout.getchannel("A").getbbox()
    cutout = cutout.crop(bbox)

    alpha = np.array(cutout.getchannel("A"))
    rgb = np.array(cutout.convert("RGB"))
    rgb[alpha < 8] = (247, 244, 236)

    enhanced = enhance_base(rgb)
    enhanced = neutralize_white_spill(enhanced)

    height_fraction = 0.54 if kind == "tub" else 0.68
    target_height = int(STUDIO_SIZE[1] * height_fraction)
    target_width = max(1, int(round(enhanced.shape[1] * target_height / enhanced.shape[0])))
    enhanced = upscale_and_sharpen(enhanced, target_width)
    if enhanced.shape[0] != target_height:
        enhanced = cv2.resize(
            enhanced, (target_width, target_height), interpolation=cv2.INTER_LANCZOS4
        )

    alpha_image = cutout.getchannel("A").resize(
        (target_width, target_height), Image.Resampling.LANCZOS
    )
    enhanced, alpha_image = remove_green_base(enhanced, alpha_image, kind)
    alpha_image = alpha_image.filter(ImageFilter.GaussianBlur(0.7))
    product = Image.fromarray(enhanced, "RGB").convert("RGBA")
    product.putalpha(alpha_image)

    canvas = vertical_gradient(STUDIO_SIZE)
    canvas.alpha_composite(radial_light(STUDIO_SIZE))
    canvas.alpha_composite(botanical_arch(STUDIO_SIZE))
    canvas.alpha_composite(floor_plane(STUDIO_SIZE))

    product_bottom = int(STUDIO_SIZE[1] * 0.858)
    product_left = (STUDIO_SIZE[0] - product.width) // 2
    product_top = product_bottom - product.height

    canvas.alpha_composite(
        soft_ellipse_shadow(
            STUDIO_SIZE,
            (STUDIO_SIZE[0] // 2, product_bottom + 12),
            int(product.width * 1.48),
            max(90, int(product.width * 0.22)),
            (54, 63, 51),
            48,
            46,
        )
    )
    canvas.alpha_composite(
        soft_ellipse_shadow(
            STUDIO_SIZE,
            (STUDIO_SIZE[0] // 2, product_bottom + 6),
            int(product.width * 1.04),
            max(56, int(product.width * 0.10)),
            (52, 60, 48),
            92,
            18,
        )
    )
    canvas.alpha_composite(
        product_shadow(
            product.getchannel("A"),
            STUDIO_SIZE,
            (product_left + 14, product_top + 20),
            0.10,
            26,
        )
    )
    canvas.alpha_composite(product, (product_left, product_top))

    # A tight contact shadow laid over the bottom edge hides the inevitable
    # matte cut and visually seats the pack on the surface.
    canvas.alpha_composite(
        soft_ellipse_shadow(
            STUDIO_SIZE,
            (STUDIO_SIZE[0] // 2, product_bottom - 2),
            int(product.width * 0.98),
            max(50, int(product.width * 0.085)),
            (52, 60, 48),
            76,
            18,
        )
    )
    canvas.alpha_composite(vignette(STUDIO_SIZE))

    output = canvas.convert("RGB")
    output_path = WORK_ROOT / "enhanced" / slug / "studio.webp"
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output.save(output_path, "WEBP", quality=91, method=6)

    return {
        "slug": slug,
        "studio_size": list(output.size),
        "product_size": [product.width, product.height],
        "product_bottom": product_bottom,
    }


if __name__ == "__main__":
    import sys

    slugs = sys.argv[1:] or ["ashwagandha"]
    for slug in slugs:
        meta = compose(slug, PRODUCT_BY_SLUG[slug]["kind"])
        print(json.dumps(meta, indent=2))
