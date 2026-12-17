"""Export enhanced transparent packshots for the transparent-on-sage surfaces.

The redesigned storefront renders product cards, the homepage hero collage
and category icons as transparent front-of-pack cut-outs over sage or forest
tones. This module applies the same deterministic enhancement and matte
cleanup used for the studio packshots and writes an RGBA WebP cut-out at
roughly 1480 px tall, so those surfaces show the enhanced pixels without a
background box.
"""

from __future__ import annotations

import json
import os

import cv2
import numpy as np
from PIL import Image, ImageFilter

from config import PRODUCTS, WORK_ROOT
from enhance import enhance_base, upscale_and_sharpen
from studio import neutralize_white_spill, remove_green_base

PACKSHOT_HEIGHT = 1480
PACKSHOT_MARGIN = 0.03


def build_packshot(slug: str, kind: str) -> Image.Image:
    cutout = Image.open(WORK_ROOT / "cutouts" / f"{slug}.png").convert("RGBA")
    bbox = cutout.getchannel("A").getbbox()
    if bbox is None:
        raise ValueError(f"Empty cutout for {slug}")
    cutout = cutout.crop(bbox)

    alpha = np.array(cutout.getchannel("A"))
    rgb = np.array(cutout.convert("RGB"))
    rgb[alpha < 8] = (247, 244, 236)

    enhanced = enhance_base(rgb)
    enhanced = neutralize_white_spill(enhanced)

    target_width = max(
        1, int(round(enhanced.shape[1] * PACKSHOT_HEIGHT / enhanced.shape[0]))
    )
    enhanced = upscale_and_sharpen(enhanced, target_width)
    if enhanced.shape[0] != PACKSHOT_HEIGHT:
        enhanced = cv2.resize(
            enhanced,
            (target_width, PACKSHOT_HEIGHT),
            interpolation=cv2.INTER_LANCZOS4,
        )

    alpha_image = cutout.getchannel("A").resize(
        (target_width, PACKSHOT_HEIGHT), Image.Resampling.LANCZOS
    )
    enhanced, alpha_image = remove_green_base(enhanced, alpha_image, kind)
    alpha_image = alpha_image.filter(ImageFilter.GaussianBlur(0.6))

    product = Image.fromarray(enhanced, "RGB").convert("RGBA")
    product.putalpha(alpha_image)

    # Trim to the visible alpha and add a small even margin so the card stage
    # and hero collage can centre the pack without per-product offsets.
    tight = product.getchannel("A").getbbox()
    product = product.crop(tight)
    margin = int(max(product.size) * PACKSHOT_MARGIN)
    canvas = Image.new(
        "RGBA",
        (product.width + margin * 2, product.height + margin * 2),
        (0, 0, 0, 0),
    )
    canvas.alpha_composite(product, (margin, margin))
    return canvas


if __name__ == "__main__":
    metadata = {}
    for index, item in enumerate(PRODUCTS, start=1):
        slug = item["slug"]
        packshot = build_packshot(slug, item["kind"])
        out_dir = WORK_ROOT / "enhanced" / slug
        out_dir.mkdir(parents=True, exist_ok=True)
        output = out_dir / "packshot.webp"
        packshot.save(output, "WEBP", quality=90, method=6)
        metadata[slug] = {
            "size": list(packshot.size),
            "bytes": os.path.getsize(output),
        }
        print(
            f"[{index:02d}/{len(PRODUCTS)}] {slug}: "
            f"{packshot.width}x{packshot.height} "
            f"{os.path.getsize(output) // 1024} KB"
        )

    (WORK_ROOT / "packshots.json").write_text(
        json.dumps(metadata, indent=2), encoding="utf-8"
    )
