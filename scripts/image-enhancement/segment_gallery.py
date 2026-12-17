"""Find clean product bounds for every gallery photograph."""

from __future__ import annotations

import json

from PIL import Image
from rembg import new_session, remove

from config import PRODUCTS, SOURCE_BY_PUBLIC, SOURCE_DIR, WORK_ROOT
from segment import clean_alpha

PRIMARY_FILES = {product["primary"] for product in PRODUCTS}

if __name__ == "__main__":
    WORK_ROOT.mkdir(parents=True, exist_ok=True)
    primary_meta = json.loads(
        (WORK_ROOT / "cutouts.json").read_text(encoding="utf-8")
    )
    primary_bbox_by_file = {}
    for product in PRODUCTS:
        primary_bbox_by_file[product["primary"]] = primary_meta[product["slug"]][
            "bbox"
        ]

    session = new_session("isnet-general-use")
    boxes = dict(primary_bbox_by_file)

    pending = [
        (public, source)
        for public, source in SOURCE_BY_PUBLIC.items()
        if public not in PRIMARY_FILES
    ]

    for index, (public, source) in enumerate(pending, start=1):
        image = Image.open(SOURCE_DIR / source).convert("RGB")
        cutout = remove(image, session=session)
        alpha = clean_alpha(cutout.getchannel("A"))
        box = alpha.getbbox()
        boxes[public] = list(box) if box else [0, 0, image.width, image.height]
        print(f"[{index:02d}/{len(pending)}] {public}: {boxes[public]}")

    (WORK_ROOT / "all_bboxes.json").write_text(
        json.dumps(boxes, indent=2), encoding="utf-8"
    )
    print(f"Wrote {WORK_ROOT / 'all_bboxes.json'} with {len(boxes)} entries.")
