"""Product and source mapping for the OM AYURVEDA image pipeline.

The source photographs are read-only. Every derivative is written to the
temporary work directory or to public/images/products/<slug>/.
"""

from __future__ import annotations

from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
SOURCE_DIR = REPO_ROOT / "docs" / "source-assets" / "whatsapp"
PUBLIC_PRODUCTS = REPO_ROOT / "public" / "images" / "products"
WORK_ROOT = Path(
    r"C:\Users\vishv\AppData\Local\Temp\opencode\om-ayurveda-images"
)
REPORTS_DIR = REPO_ROOT / "reports"

# slug, display name, primary image, gallery images (role, filename)
PRODUCTS = [
    {
        "slug": "ashwagandha",
        "name": "Ashwagandha Capsules",
        "kind": "bottle",
        "primary": "ashwagandha-front.jpg",
        "gallery": [
            ("front", "ashwagandha-front.jpg"),
            ("front-sealed", "ashwagandha-front-sealed.jpg"),
            ("pack-facts", "ashwagandha-pack-facts.jpg"),
            ("benefits", "ashwagandha-benefits.jpg"),
        ],
    },
    {
        "slug": "yograj-guggul",
        "name": "Yograj Guggul",
        "kind": "bottle",
        "primary": "yograj-guggul-front.jpg",
        "gallery": [
            ("front", "yograj-guggul-front.jpg"),
            ("pack-facts", "yograj-guggul-pack-facts.jpg"),
            ("benefits", "yograj-guggul-benefits.jpg"),
        ],
    },
    {
        "slug": "herbal-nutrient",
        "name": "Herbal Nutrient Capsule",
        "kind": "bottle",
        "primary": "herbal-nutrient-front.jpg",
        "gallery": [
            ("front", "herbal-nutrient-front.jpg"),
            ("front-alt", "herbal-nutrient-front-alt.jpg"),
            ("pack-facts", "herbal-nutrient-pack-facts.jpg"),
            ("ingredients", "herbal-nutrient-ingredients.jpg"),
        ],
    },
    {
        "slug": "lip-o-gen",
        "name": "Lip-O-Gen Capsule",
        "kind": "bottle",
        "primary": "lip-o-gen-front.jpg",
        "gallery": [
            ("front", "lip-o-gen-front.jpg"),
            ("pack-facts", "lip-o-gen-pack-facts.jpg"),
            ("ingredients", "lip-o-gen-ingredients.jpg"),
        ],
    },
    {
        "slug": "ortho-gen-oil",
        "name": "Ortho Gen Relax Pain Relief Oil",
        "kind": "bottle",
        "primary": "ortho-gen-relax-oil-front.jpg",
        "gallery": [
            ("front", "ortho-gen-relax-oil-front.jpg"),
            ("ingredients", "ortho-gen-relax-oil-ingredients.jpg"),
            ("pack-facts", "ortho-gen-relax-oil-pack-facts.jpg"),
        ],
    },
    {
        "slug": "moringa",
        "name": "Moringa Capsules",
        "kind": "bottle",
        "primary": "moringa-front.jpg",
        "gallery": [
            ("front", "moringa-front.jpg"),
            ("pack-facts", "moringa-pack-facts.jpg"),
            ("benefits", "moringa-benefits.jpg"),
        ],
    },
    {
        "slug": "livi-kare",
        "name": "Livi Kare Syrup",
        "kind": "bottle",
        "primary": "livi-kare-front.jpg",
        "gallery": [
            ("front", "livi-kare-front.jpg"),
            ("pack-facts", "livi-kare-pack-facts.jpg"),
            ("ingredients", "livi-kare-ingredients.jpg"),
        ],
    },
    {
        "slug": "ayur-nutri-more",
        "name": "Ayur Nutri MORE Energy Booster Powder",
        "kind": "tub",
        "primary": "nutri-more-front.jpg",
        "gallery": [
            ("front", "nutri-more-front.jpg"),
            ("pack-facts", "nutri-more-pack-facts.jpg"),
            ("supplement-facts", "nutri-more-supplement-facts.jpg"),
        ],
    },
    {
        "slug": "ortho-gen-roll-on",
        "name": "Ortho Gen Deep Pain Relief Roll-On",
        "kind": "rollon",
        "primary": "ortho-gen-roll-on-front.jpg",
        "gallery": [
            ("front", "ortho-gen-roll-on-front.jpg"),
            ("pack-facts", "ortho-gen-roll-on-pack-facts.jpg"),
        ],
    },
    {
        "slug": "b-safe",
        "name": "B-Safe Syrup",
        "kind": "box",
        "primary": "b-safe-front.jpg",
        "gallery": [
            ("front", "b-safe-front.jpg"),
            ("front-alt", "b-safe-front-alt.jpg"),
            ("pack-facts", "b-safe-pack-facts.jpg"),
            ("pack-facts-alt", "b-safe-pack-facts-alt.jpg"),
            ("ingredients", "b-safe-ingredients.jpg"),
        ],
    },
    {
        "slug": "slim-tea",
        "name": "Slim Tea",
        "kind": "tub",
        "primary": "slim-tea-front.jpg",
        "gallery": [
            ("front", "slim-tea-front.jpg"),
            ("composition", "slim-tea-composition.jpg"),
            ("pack-facts", "slim-tea-pack-facts.jpg"),
        ],
    },
]

PRODUCT_BY_SLUG = {product["slug"]: product for product in PRODUCTS}

# Descriptive public filename -> original WhatsApp filename.
SOURCE_BY_PUBLIC = {
    "ashwagandha-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.30 AM.jpeg",
    "ashwagandha-front-sealed.jpg": "WhatsApp Image 2026-12-11 at 8.43.32 AM.jpeg",
    "ashwagandha-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.30 AM (1).jpeg",
    "ashwagandha-benefits.jpg": "WhatsApp Image 2026-12-11 at 8.43.30 AM (2).jpeg",
    "yograj-guggul-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.31 AM.jpeg",
    "yograj-guggul-benefits.jpg": "WhatsApp Image 2026-12-11 at 8.43.34 AM.jpeg",
    "yograj-guggul-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.35 AM.jpeg",
    "herbal-nutrient-front-alt.jpg": "WhatsApp Image 2026-12-11 at 8.43.32 AM (1).jpeg",
    "herbal-nutrient-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.33 AM.jpeg",
    "herbal-nutrient-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.35 AM (1).jpeg",
    "herbal-nutrient-ingredients.jpg": "WhatsApp Image 2026-12-11 at 8.43.36 AM.jpeg",
    "lip-o-gen-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.36 AM (1).jpeg",
    "lip-o-gen-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.37 AM.jpeg",
    "lip-o-gen-ingredients.jpg": "WhatsApp Image 2026-12-11 at 8.43.40 AM.jpeg",
    "ortho-gen-relax-oil-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.39 AM.jpeg",
    "ortho-gen-relax-oil-ingredients.jpg": "WhatsApp Image 2026-12-11 at 8.43.37 AM (1).jpeg",
    "ortho-gen-relax-oil-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.37 AM (2).jpeg",
    "moringa-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.40 AM (1).jpeg",
    "moringa-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.40 AM (2).jpeg",
    "moringa-benefits.jpg": "WhatsApp Image 2026-12-11 at 8.43.41 AM.jpeg",
    "livi-kare-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.42 AM.jpeg",
    "livi-kare-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.44 AM.jpeg",
    "livi-kare-ingredients.jpg": "WhatsApp Image 2026-12-11 at 8.43.43 AM.jpeg",
    "nutri-more-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.42 AM (2).jpeg",
    "nutri-more-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.42 AM (1).jpeg",
    "nutri-more-supplement-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.44 AM (1).jpeg",
    "ortho-gen-roll-on-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.45 AM.jpeg",
    "ortho-gen-roll-on-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.45 AM (1).jpeg",
    "b-safe-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.47 AM.jpeg",
    "b-safe-front-alt.jpg": "WhatsApp Image 2026-12-11 at 8.43.45 AM (2).jpeg",
    "b-safe-pack-facts-alt.jpg": "WhatsApp Image 2026-12-11 at 8.43.45 AM (3).jpeg",
    "b-safe-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.46 AM.jpeg",
    "b-safe-ingredients.jpg": "WhatsApp Image 2026-12-11 at 8.43.46 AM (3).jpeg",
    "slim-tea-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.47 AM (1).jpeg",
    "slim-tea-composition.jpg": "WhatsApp Image 2026-12-11 at 8.43.46 AM (1).jpeg",
    "slim-tea-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.46 AM (2).jpeg",
}

# Output canvas for every in-site crop.
SITE_CROP_SIZE = (1600, 2000)  # 4:5
CARD_SIZE = (800, 1000)
STUDIO_SIZE = (2000, 2500)
CLOSEUP_SIZE = (1600, 2000)
FULL_ORIGINAL_WIDTH = 2000
SECONDARY_WIDTH = 1200

# Palette from the brand brief.
IVORY = (250, 248, 241)
CREAM = (241, 237, 225)
GREEN = (53, 91, 67)
SAGE = (145, 165, 138)
GOLD = (183, 154, 98)
