"""Build packshot, studio and card variants from the 2026-12-17 studio renders.

This refreshes the three lead visuals for each product while leaving the
enhanced originals (`original-enhanced*.webp`), label close-ups and secondary
gallery photographs untouched.

Sources are the user-supplied square studio renders. Exact PNG backups live
outside the repository in `product-image-backups/2026-12-17/new-product-photos/`;
lossless-dimension WebP reference copies (quality 95) are committed under
`assets/product-photography/source-2026-12-17/` and used by default.

Usage (from `website/`):
    python scripts/image-enhancement/refresh_studio.py
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SOURCE_DIR = (
    REPO_ROOT / "assets" / "product-photography" / "source-2026-12-17"
)
PUBLIC_PRODUCTS = REPO_ROOT / "public" / "images" / "products"

PACKSHOT_HEIGHT = 1568
PACKSHOT_MARGIN = 0.03
ALPHA_THRESHOLD = 8  # clears stray alpha=1..7 haze so trimming uses the pack edge
STUDIO_RATIO = (4, 5)
CARD_SIZE = (800, 1000)

# folder slug -> source filename stems tried in order
PRODUCTS = [
    "ashwagandha",
    "yograj-guggul",
    "herbal-nutrient",
    "lip-o-gen",
    "ortho-gen-oil",
    "moringa",
    "livi-kare",
    "ayur-nutri-more",
    "ortho-gen-roll-on",
    "b-safe",
    "slim-tea",
]

EXTENSIONS = (".webp", ".png")


def find_source(source_dir: Path, slug: str) -> Path:
    for extension in EXTENSIONS:
        candidate = source_dir / f"{slug}{extension}"
        if candidate.exists():
            return candidate
    raise FileNotFoundError(f"No source render for {slug} in {source_dir}")


def build_variants(slug: str, source: Path, session) -> tuple[Image.Image, Image.Image, Image.Image]:
    image = Image.open(source).convert("RGBA")

    # Transparent packshot: remove background, trim to visible alpha, pad 3%.
    cutout = remove(image, session=session)
    alpha = cutout.getchannel("A").point(
        lambda value: 0 if value < ALPHA_THRESHOLD else value
    )
    cutout.putalpha(alpha)
    bbox = alpha.getbbox()
    if bbox is None:
        raise ValueError(f"Empty cutout for {slug}")
    cutout = cutout.crop(bbox)
    target_width = max(
        1, int(round(cutout.width * PACKSHOT_HEIGHT / cutout.height))
    )
    cutout = cutout.resize(
        (target_width, PACKSHOT_HEIGHT), Image.Resampling.LANCZOS
    )
    pad = int(round(PACKSHOT_HEIGHT * PACKSHOT_MARGIN))
    canvas = Image.new(
        "RGBA",
        (cutout.width + pad * 2, cutout.height + pad * 2),
        (0, 0, 0, 0),
    )
    canvas.paste(cutout, (pad, pad), cutout)

    # 4:5 studio crop: centre crop the square render.
    ratio_w, ratio_h = STUDIO_RATIO
    crop_width = int(round(image.height * ratio_w / ratio_h))
    left = (image.width - crop_width) // 2
    studio = image.crop((left, 0, left + crop_width, image.height))

    # 800x1000 card / Open Graph variant of the same render.
    card = studio.resize(CARD_SIZE, Image.Resampling.LANCZOS)
    return canvas, studio, card


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--source-dir",
        type=Path,
        default=DEFAULT_SOURCE_DIR,
        help="Directory with <slug>.webp or <slug>.png studio renders.",
    )
    parser.add_argument(
        "--only",
        nargs="*",
        help="Optional subset of folder slugs to rebuild.",
    )
    args = parser.parse_args()

    slugs = args.only or PRODUCTS
    unknown = sorted(set(slugs) - set(PRODUCTS))
    if unknown:
        raise SystemExit(f"Unknown slug(s): {', '.join(unknown)}")

    session = new_session("isnet-general-use")
    for slug in slugs:
        source = find_source(args.source_dir, slug)
        packshot, studio, card = build_variants(slug, source, session)
        out_dir = PUBLIC_PRODUCTS / slug
        if not out_dir.is_dir():
            raise FileNotFoundError(f"Missing product folder: {out_dir}")
        packshot.save(out_dir / "packshot.webp", "WEBP", quality=92, method=6)
        studio.save(out_dir / "studio.webp", "WEBP", quality=90, method=6)
        card.save(out_dir / "card.webp", "WEBP", quality=90, method=6)
        print(
            f"{slug}: packshot {packshot.size}, studio {studio.size}, card {card.size}"
        )


if __name__ == "__main__":
    main()
