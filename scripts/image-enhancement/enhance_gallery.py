"""Enhance and safely frame secondary gallery photographs (pack facts, panels)."""

from __future__ import annotations

import json
from pathlib import Path

from config import (
    PRODUCTS,
    SECONDARY_WIDTH,
    SOURCE_BY_PUBLIC,
    SOURCE_DIR,
    WORK_ROOT,
)
from enhance import (
    crop_4x5,
    enhance_base,
    read_rgb,
    resize_exact,
    upscale_and_sharpen,
    write_webp,
)

GALLERY_SIZE = (1200, 1500)


def main() -> None:
    boxes = json.loads((WORK_ROOT / "all_bboxes.json").read_text(encoding="utf-8"))
    metadata = {}

    for product in PRODUCTS:
        slug = product["slug"]
        for role, filename in product["gallery"]:
            if role == "front":
                continue
            source = SOURCE_DIR / SOURCE_BY_PUBLIC[filename]
            original = read_rgb(source)
            base = enhance_base(original)
            full = upscale_and_sharpen(base, SECONDARY_WIDTH)
            scale = SECONDARY_WIDTH / original.shape[1]
            x0, y0, x1, y1 = boxes[filename]
            scaled_bbox = (
                int(round(x0 * scale)),
                int(round(y0 * scale)),
                int(round(x1 * scale)),
                int(round(y1 * scale)),
            )
            framed = crop_4x5(full, scaled_bbox, margin=0.92, vertical_bias=0.5)
            framed = resize_exact(framed, GALLERY_SIZE)
            output = WORK_ROOT / "enhanced" / slug / f"gallery-{role}.webp"
            write_webp(framed, output, quality=88)
            metadata[f"{slug}/gallery-{role}.webp"] = {
                "source": source.name,
                "source_size": [original.shape[1], original.shape[0]],
                "bbox": [x0, y0, x1, y1],
                "output_size": list(GALLERY_SIZE),
            }
            print(f"{slug}/gallery-{role}.webp")

    (WORK_ROOT / "gallery_meta.json").write_text(
        json.dumps(metadata, indent=2), encoding="utf-8"
    )
    print(f"Wrote {len(metadata)} secondary gallery derivatives.")


if __name__ == "__main__":
    main()
