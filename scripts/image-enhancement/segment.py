"""Generate review contact sheets and segment the 11 primary products."""

from __future__ import annotations

import json
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps
from rembg import new_session, remove

from config import PRODUCTS, SOURCE_BY_PUBLIC, SOURCE_DIR, WORK_ROOT

FONT_PATH = r"C:\Windows\Fonts\segoeui.ttf"
os.environ.setdefault("PYTHONIOENCODING", "utf-8")


def font(size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(FONT_PATH, size)
    except OSError:
        return ImageFont.load_default()


def fit_thumbnail(source: Path, box: tuple[int, int]) -> Image.Image:
    image = Image.open(source).convert("RGB")
    image = ImageOps.contain(image, box, Image.Resampling.LANCZOS)
    return image


def make_source_sheet(output: Path) -> None:
    files = sorted(
        SOURCE_DIR.glob("*.jpeg"), key=lambda p: (p.stat().st_mtime, p.name)
    )
    cell_w, cell_h = 200, 480
    label_h = 34
    cols = 6
    rows = (len(files) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * cell_w, rows * (cell_h + label_h)), (250, 248, 241))
    draw = ImageDraw.Draw(sheet)
    for index, path in enumerate(files):
        thumb = fit_thumbnail(path, (cell_w - 12, cell_h - 12))
        x = (index % cols) * cell_w + (cell_w - thumb.width) // 2
        y = (index // cols) * (cell_h + label_h) + (cell_h - thumb.height) // 2
        sheet.paste(thumb, (x, y))
        draw.text(
            ((index % cols) * cell_w + 6, (index // cols) * (cell_h + label_h) + cell_h + 4),
            path.name.replace("WhatsApp Image 2026-12-11 at ", "IMG "),
            fill=(30, 40, 35),
            font=font(13),
        )
    output.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(output, quality=90)
    print(f"source sheet: {output} {sheet.size}")


def make_primary_sheet(output: Path) -> None:
    cell_w, cell_h = 280, 627
    label_h = 46
    cols = 4
    rows = (len(PRODUCTS) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * cell_w, rows * (cell_h + label_h)), (250, 248, 241))
    draw = ImageDraw.Draw(sheet)
    for index, product in enumerate(PRODUCTS):
        source = SOURCE_DIR / SOURCE_BY_PUBLIC[product["primary"]]
        thumb = fit_thumbnail(source, (cell_w - 14, cell_h - 14))
        x = (index % cols) * cell_w + (cell_w - thumb.width) // 2
        y = (index // cols) * (cell_h + label_h) + (cell_h - thumb.height) // 2
        sheet.paste(thumb, (x, y))
        draw.text(
            ((index % cols) * cell_w + 8, (index // cols) * (cell_h + label_h) + cell_h + 4),
            product["name"],
            fill=(30, 40, 35),
            font=font(15),
        )
    output.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(output, quality=90)
    print(f"primary sheet: {output} {sheet.size}")


def clean_alpha(alpha: Image.Image) -> Image.Image:
    """Keep the product body; remove specks, grass spikes and edge fringing."""
    import cv2
    import numpy as np
    from scipy import ndimage

    mask = np.array(alpha)
    binary = (mask > 40).astype(np.uint8)

    count, labels, stats, _ = cv2.connectedComponentsWithStats(binary, 8)
    if count > 1:
        largest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        binary = (labels == largest).astype(np.uint8)

    binary = ndimage.binary_fill_holes(binary).astype(np.uint8)

    ys, _ = np.where(binary)
    if len(ys):
        top, bottom = int(ys.min()), int(ys.max())
        height = bottom - top + 1
        band_top = bottom - max(10, int(height * 0.15))
        distance = cv2.distanceTransform(binary, cv2.DIST_L2, 5)
        band = np.zeros_like(binary, dtype=bool)
        band[band_top : bottom + 1] = True
        thin = band & (distance < 2.2)
        binary[thin] = 0

        # Grass in front of a pack often survives as a ragged skirt. The main
        # body is wide; trim rows below the last row with substantial coverage.
        row_coverage = binary.sum(axis=1)
        threshold = max(10, int(row_coverage.max() * 0.55))
        main_rows = np.where(row_coverage >= threshold)[0]
        if len(main_rows):
            binary[int(main_rows.max()) + 1 :] = 0

        count, labels, stats, _ = cv2.connectedComponentsWithStats(binary, 8)
        if count > 1:
            largest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
            binary = (labels == largest).astype(np.uint8)

    # Trim background-contaminated edge pixels, then feather. The binary mask
    # is authoritative so the product interior is fully opaque; using the
    # model's soft alpha directly can leave translucent patches on white packs.
    binary = cv2.erode(binary, np.ones((3, 3), np.uint8), iterations=1)
    soft = cv2.GaussianBlur(binary.astype(np.float32), (0, 0), 1.1)
    soft = np.clip(soft, 0.0, 1.0)
    return Image.fromarray((soft * 255).astype(np.uint8), "L")


def segment_primaries() -> None:
    cutout_dir = WORK_ROOT / "cutouts"
    cutout_dir.mkdir(parents=True, exist_ok=True)
    session = new_session("isnet-general-use")
    metadata = {}

    for index, product in enumerate(PRODUCTS, start=1):
        slug = product["slug"]
        source = SOURCE_DIR / SOURCE_BY_PUBLIC[product["primary"]]
        image = Image.open(source).convert("RGB")
        cutout = remove(image, session=session)
        alpha = clean_alpha(cutout.getchannel("A"))
        cutout.putalpha(alpha)
        output = cutout_dir / f"{slug}.png"
        cutout.save(output)
        bbox = alpha.getbbox()
        metadata[slug] = {
            "source": source.name,
            "source_size": list(image.size),
            "cutout_size": list(cutout.size),
            "bbox": list(bbox) if bbox else None,
        }
        print(f"[{index:02d}/{len(PRODUCTS)}] {slug}: bbox={bbox}")

    (WORK_ROOT / "cutouts.json").write_text(
        json.dumps(metadata, indent=2), encoding="utf-8"
    )

    cell_w, cell_h = 280, 627
    label_h = 40
    cols = 4
    rows = (len(PRODUCTS) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * cell_w, rows * (cell_h + label_h)), (250, 248, 241))
    draw = ImageDraw.Draw(sheet)
    for index, product in enumerate(PRODUCTS):
        cut = Image.open(cutout_dir / f"{product['slug']}.png")
        cut = ImageOps.contain(cut, (cell_w - 16, cell_h - 16), Image.Resampling.LANCZOS)
        tile = Image.new("RGBA", (cell_w, cell_h), (250, 248, 241, 255))
        tile.alpha_composite(cut, ((cell_w - cut.width) // 2, (cell_h - cut.height) // 2))
        sheet.paste(tile.convert("RGB"), ((index % cols) * cell_w, (index // cols) * (cell_h + label_h)))
        draw.text(
            ((index % cols) * cell_w + 8, (index // cols) * (cell_h + label_h) + cell_h + 4),
            product["name"],
            fill=(30, 40, 35),
            font=font(15),
        )
    sheet.save(WORK_ROOT / "cutout-sheet.jpg", quality=90)
    print(f"cutout sheet: {WORK_ROOT / 'cutout-sheet.jpg'}")


if __name__ == "__main__":
    WORK_ROOT.mkdir(parents=True, exist_ok=True)
    make_source_sheet(WORK_ROOT / "source-sheet.jpg")
    make_primary_sheet(WORK_ROOT / "primary-sheet.jpg")
    segment_primaries()
