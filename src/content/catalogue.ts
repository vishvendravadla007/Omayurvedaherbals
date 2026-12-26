/**
 * Product catalogue data for OM AYURVEDA HERBALS.
 *
 * Product names, front-of-pack photographs, formats, and prices are sourced
 * from the supplied catalogue. No unverified ingredients, dosages, or medical
 * claims are invented.
 */

export type CatalogueCategory = {
  id: string;
  name: string;
  description: string;
  imageSrc: string;
};

export type CatalogueImage = {
  src: string;
  alt: string;
  /**
   * `cover` marks full-bleed 4:5 photographs (enhanced originals, studio
   * packshots, label close-ups and gallery panels). When omitted, the image
   * is treated as a transparent cut-out and fitted with `object-contain`.
   */
  fit?: "cover" | "contain";
};

export type CatalogueProduct = {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  categoryName?: string;
  format: string;
  pack: string;
  /** Supplied regular selling price in Indian rupees. */
  price: number;
  /** Validated active promotional or discounted price (strictly < price). */
  promotionalPrice?: number;
  offerBadge?: string;
  availability?: "in_stock" | "out_of_stock" | "preorder";
  isFeatured?: boolean;
  summary: string;
  description?: string;
  ingredients?: string[];
  usageInstructions?: string;
  manufacturerInformation?: string;
  seoTitle?: string;
  seoDescription?: string;
  /** Primary card/hero image (transparent cut-out on the redesigned storefront). */
  image: CatalogueImage;
  /** Product-detail gallery; refreshed studio first, enhanced original second, label detail third. */
  images?: CatalogueImage[];
  /** 4:5 800×1000 card variant used for social/Open Graph previews. */
  cardImage?: string;
};

/** Full-bleed 4:5 photograph shown with `object-cover` in the PDP gallery. */
function productPhoto(src: string, alt: string): CatalogueImage {
  return { src, alt, fit: "cover" };
}

/**
 * Flat cut-out paths used by the catalogue before the enhanced per-product
 * folders were introduced. Existing Supabase rows may still store these as
 * `primary_image_url`; the storefront resolves them to the curated enhanced
 * media instead of serving the unenhanced files.
 */
export const legacyProductImagePaths: Record<string, string> = {
  "ashwagandha-capsules": "/images/products/ashwagandha-capsules.webp",
  "yograj-guggul": "/images/products/yograj-guggul.webp",
  "herbal-nutrient-capsule": "/images/products/herbal-nutrient-capsule.webp",
  "lip-o-gen-capsule": "/images/products/lip-o-gen-capsule.webp",
  "ortho-gen-relax-oil": "/images/products/ortho-gen-relax-oil.webp",
  "moringa-capsules": "/images/products/moringa-capsules.webp",
  "ayur-nutri-more-energy-booster":
    "/images/products/ayur-nutri-more-energy-booster.webp",
  "livi-kare-syrup": "/images/products/livi-kare-syrup.webp",
  "b-safe-syrup": "/images/products/b-safe-syrup.webp",
  "slim-tea": "/images/products/slim-tea.webp",
  "ortho-gen-roll-on": "/images/products/ortho-gen-roll-on.webp",
};

export const catalogueContent = {
  hero: {
    eyebrow: "Product Catalogue",
    title: "Ayurvedic & Herbal Formulations",
    description:
      "Browse all eighteen OM AYURVEDA HERBALS products across capsules, tablets, oils and roll-ons, syrups, and herbal powders & blends. Select any product to view details or order directly on WhatsApp.",
  },

  browser: {
    searchLabel: "Search products",
    searchPlaceholder: "Search by product name, category, or format...",
    filterLabel: "Filter by category",
    allLabel: "All Products",
    clearLabel: "Clear search",
    emptyTitle: "No matching products found",
    emptyBody: "Try another keyword or clear your filter to see all products.",
    resetLabel: "Show All Products",
    cardViewLabel: "View Details",
    cardOrderLabel: "Order on WhatsApp",
  },

  categories: [
    {
      id: "capsules",
      name: "Capsules",
      description: "Botanical capsule formulations in sealed bottles.",
      imageSrc: "/images/products/ashwagandha/packshot.webp",
    },
    {
      id: "tablets",
      name: "Tablets",
      description: "Traditional Ayurvedic tablet preparations.",
      imageSrc: "/images/products/yograj-guggul/packshot.webp",
    },
    {
      id: "oils",
      name: "Oils & Roll-Ons",
      description: "Topical external-use oil and roll-on packs.",
      imageSrc: "/images/products/ortho-gen-oil/packshot.webp",
    },
    {
      id: "syrups",
      name: "Syrups",
      description: "Liquid herbal formulations in bottles and cartons.",
      imageSrc: "/images/products/b-safe/packshot.webp",
    },
    {
      id: "powders",
      name: "Powders & Blends",
      description: "Powdered and herbal tea blends in tubs.",
      imageSrc: "/images/products/slim-tea/packshot.webp",
    },
  ] as CatalogueCategory[],

  products: [
    {
      id: "ashwagandha-capsules",
      slug: "ashwagandha-capsules",
      name: "Ashwagandha Capsules",
      categoryId: "capsules",
      format: "Capsules",
      pack: "Bottle",
      price: 399,
      summary:
        "Ashwagandha capsules presented in a sealed bottle with original OM AYURVEDA HERBALS labelling.",
      seoDescription:
        "Ashwagandha Capsules from OM AYURVEDA HERBALS (₹399). View product details and order directly on WhatsApp.",
      image: {
        src: "/images/products/ashwagandha/packshot.webp",
        alt: "OM AYURVEDA HERBALS Ashwagandha Capsules bottle",
      },
      cardImage: "/images/products/ashwagandha/card.webp",
      images: [
        productPhoto(
          "/images/products/ashwagandha/studio.webp",
          "Studio product photograph of Ashwagandha Capsules on a white background",
        ),
        productPhoto(
          "/images/products/ashwagandha/original-enhanced-4x5.webp",
          "Ashwagandha Capsules pack, front view with the brand logo and root illustration",
        ),
        productPhoto(
          "/images/products/ashwagandha/closeup.webp",
          "Close-up of the Ashwagandha Capsules front label",
        ),
        productPhoto(
          "/images/products/ashwagandha/gallery-front-sealed.webp",
          "Sealed Ashwagandha Capsules pack photographed on a grass surface",
        ),
        productPhoto(
          "/images/products/ashwagandha/gallery-pack-facts.webp",
          "Ashwagandha Capsules back label showing pack quantity and statutory details",
        ),
        productPhoto(
          "/images/products/ashwagandha/gallery-benefits.webp",
          "Ashwagandha Capsules printed information panel",
        ),
      ],
    },
    {
      id: "yograj-guggul",
      slug: "yograj-guggul",
      name: "Yograj Guggul",
      categoryId: "tablets",
      format: "Tablets / Granules",
      pack: "Bottle",
      price: 999,
      summary:
        "Yograj Guggul vata balancing formula in a sealed bottle for traditional daily support.",
      seoTitle: "Yograj Guggul",
      seoDescription:
        "Yograj Guggul from OM AYURVEDA HERBALS (₹999). View product packaging and order via WhatsApp.",
      image: {
        src: "/images/products/yograj-guggul/packshot.webp",
        alt: "OM AYURVEDA HERBALS Yograj Guggul bottle",
      },
      cardImage: "/images/products/yograj-guggul/card.webp",
      images: [
        productPhoto(
          "/images/products/yograj-guggul/studio.webp",
          "Studio product photograph of Yograj Guggul on a white background",
        ),
        productPhoto(
          "/images/products/yograj-guggul/original-enhanced-4x5.webp",
          "Yograj Guggul pack, front view with the OM Ayurveda Herbals logo",
        ),
        productPhoto(
          "/images/products/yograj-guggul/closeup.webp",
          "Close-up of the Yograj Guggul front label",
        ),
        productPhoto(
          "/images/products/yograj-guggul/gallery-pack-facts.webp",
          "Yograj Guggul back label showing net quantity and statutory details",
        ),
        productPhoto(
          "/images/products/yograj-guggul/gallery-benefits.webp",
          "Yograj Guggul printed formulation information panel",
        ),
      ],
    },
    {
      id: "herbal-nutrient-capsule",
      slug: "herbal-nutrient-capsule",
      name: "Herbal Nutrient Capsule",
      categoryId: "capsules",
      format: "Capsules",
      pack: "Bottle",
      price: 700,
      summary:
        "Herbal Nutrient Capsule formulation packaged in a sealed bottle.",
      seoDescription:
        "Herbal Nutrient Capsule from OM AYURVEDA HERBALS (₹700). View pack details and enquire on WhatsApp.",
      image: {
        src: "/images/products/herbal-nutrient/packshot.webp",
        alt: "OM AYURVEDA HERBALS Herbal Nutrient Capsule bottle",
      },
      cardImage: "/images/products/herbal-nutrient/card.webp",
      images: [
        productPhoto(
          "/images/products/herbal-nutrient/studio.webp",
          "Studio product photograph of Herbal Nutrient Capsule on a white background",
        ),
        productPhoto(
          "/images/products/herbal-nutrient/original-enhanced-4x5.webp",
          "Herbal Nutrient Capsule pack, front view",
        ),
        productPhoto(
          "/images/products/herbal-nutrient/closeup.webp",
          "Close-up of the Herbal Nutrient Capsule front label",
        ),
        productPhoto(
          "/images/products/herbal-nutrient/gallery-front-alt.webp",
          "Herbal Nutrient Capsule pack at a three-quarter angle",
        ),
        productPhoto(
          "/images/products/herbal-nutrient/gallery-pack-facts.webp",
          "Herbal Nutrient Capsule back label showing net quantity and statutory details",
        ),
        productPhoto(
          "/images/products/herbal-nutrient/gallery-ingredients.webp",
          "Herbal Nutrient Capsule printed ingredient panel",
        ),
      ],
    },
    {
      id: "lip-o-gen-capsule",
      slug: "lip-o-gen-capsule",
      name: "Lip-O-Gen Capsule",
      categoryId: "capsules",
      format: "Capsules",
      pack: "Bottle",
      price: 999,
      summary:
        "Lip-O-Gen Capsule preparation in a sealed green-labelled bottle.",
      seoDescription:
        "Lip-O-Gen Capsule from OM AYURVEDA HERBALS (₹999). View pack details and order on WhatsApp.",
      image: {
        src: "/images/products/lip-o-gen/packshot.webp",
        alt: "OM AYURVEDA HERBALS Lip-O-Gen Capsule bottle",
      },
      cardImage: "/images/products/lip-o-gen/card.webp",
      images: [
        productPhoto(
          "/images/products/lip-o-gen/studio.webp",
          "Studio product photograph of Lip-O-Gen Capsule on a white background",
        ),
        productPhoto(
          "/images/products/lip-o-gen/original-enhanced-4x5.webp",
          "Lip-O-Gen Capsule pack, front view with heart illustration",
        ),
        productPhoto(
          "/images/products/lip-o-gen/closeup.webp",
          "Close-up of the Lip-O-Gen Capsule front label",
        ),
        productPhoto(
          "/images/products/lip-o-gen/gallery-pack-facts.webp",
          "Lip-O-Gen Capsule back label showing net quantity and statutory details",
        ),
        productPhoto(
          "/images/products/lip-o-gen/gallery-ingredients.webp",
          "Lip-O-Gen Capsule printed ingredient and suggested-use panel",
        ),
      ],
    },
    {
      id: "ortho-gen-relax-oil",
      slug: "ortho-gen-relax-oil",
      name: "Ortho Gen Relax Oil",
      categoryId: "oils",
      format: "External Oil",
      pack: "100 ml Bottle",
      price: 300,
      summary:
        "External-use herbal oil in a 100 ml bottle from the Ortho Gen range.",
      seoDescription:
        "Ortho Gen Relax Oil from OM AYURVEDA HERBALS (₹300). External-use oil available to order via WhatsApp.",
      image: {
        src: "/images/products/ortho-gen-oil/packshot.webp",
        alt: "OM AYURVEDA HERBALS Ortho Gen Relax Pain Relief Oil bottle",
      },
      cardImage: "/images/products/ortho-gen-oil/card.webp",
      images: [
        productPhoto(
          "/images/products/ortho-gen-oil/studio.webp",
          "Studio product photograph of Ortho Gen Relax Pain Relief Oil on a white background",
        ),
        productPhoto(
          "/images/products/ortho-gen-oil/original-enhanced-4x5.webp",
          "Ortho Gen Relax Pain Relief Oil bottle, front three-quarter view",
        ),
        productPhoto(
          "/images/products/ortho-gen-oil/closeup.webp",
          "Close-up of the Ortho Gen Relax Pain Relief Oil label",
        ),
        productPhoto(
          "/images/products/ortho-gen-oil/gallery-pack-facts.webp",
          "Ortho Gen Relax Pain Relief Oil back label showing net quantity and statutory details",
        ),
        productPhoto(
          "/images/products/ortho-gen-oil/gallery-ingredients.webp",
          "Ortho Gen Relax Pain Relief Oil printed ingredient and direction panel",
        ),
      ],
    },
    {
      id: "moringa-capsules",
      slug: "moringa-capsules",
      name: "Moringa Capsules",
      categoryId: "capsules",
      format: "Capsules",
      pack: "Bottle",
      price: 999,
      summary:
        "Moringa capsules presented in a sealed gold-banded OM AYURVEDA HERBALS bottle.",
      seoDescription:
        "Moringa Capsules from OM AYURVEDA HERBALS (₹999). View packaging and order directly on WhatsApp.",
      image: {
        src: "/images/products/moringa/packshot.webp",
        alt: "OM AYURVEDA HERBALS Moringa Capsules bottle",
      },
      cardImage: "/images/products/moringa/card.webp",
      images: [
        productPhoto(
          "/images/products/moringa/studio.webp",
          "Studio product photograph of Moringa Capsules on a white background",
        ),
        productPhoto(
          "/images/products/moringa/original-enhanced-4x5.webp",
          "Moringa Capsules pack, front view with gold band label",
        ),
        productPhoto(
          "/images/products/moringa/closeup.webp",
          "Close-up of the Moringa Capsules front label",
        ),
        productPhoto(
          "/images/products/moringa/gallery-pack-facts.webp",
          "Moringa Capsules back label showing net quantity and statutory details",
        ),
        productPhoto(
          "/images/products/moringa/gallery-benefits.webp",
          "Moringa Capsules printed information panel",
        ),
      ],
    },
    {
      id: "ayur-nutri-more-energy-booster",
      slug: "ayur-nutri-more-energy-booster",
      name: "Ayur Nutri More Energy Booster Powder",
      categoryId: "powders",
      format: "Powder",
      pack: "Tub",
      price: 999,
      summary:
        "Herbal energy booster powder preparation supplied in a sealed tub.",
      seoDescription:
        "Ayur Nutri More Energy Booster Powder from OM AYURVEDA HERBALS (₹999). View pack and order via WhatsApp.",
      image: {
        src: "/images/products/ayur-nutri-more/packshot.webp",
        alt: "OM AYURVEDA HERBALS Ayur Nutri More Energy Booster Powder tub",
      },
      cardImage: "/images/products/ayur-nutri-more/card.webp",
      images: [
        productPhoto(
          "/images/products/ayur-nutri-more/studio.webp",
          "Studio product photograph of Ayur Nutri MORE Energy Booster Powder on a white background",
        ),
        productPhoto(
          "/images/products/ayur-nutri-more/original-enhanced-4x5.webp",
          "Ayur Nutri MORE Energy Booster Powder tub, front view",
        ),
        productPhoto(
          "/images/products/ayur-nutri-more/closeup.webp",
          "Close-up of the Ayur Nutri MORE Energy Booster Powder label",
        ),
        productPhoto(
          "/images/products/ayur-nutri-more/gallery-pack-facts.webp",
          "Ayur Nutri MORE Energy Booster Powder back label showing net quantity and statutory details",
        ),
        productPhoto(
          "/images/products/ayur-nutri-more/gallery-supplement-facts.webp",
          "Ayur Nutri MORE Energy Booster Powder printed supplement facts panel",
        ),
      ],
    },
    {
      id: "livi-kare-syrup",
      slug: "livi-kare-syrup",
      name: "Livi Kare Syrup",
      categoryId: "syrups",
      format: "Syrup",
      pack: "Bottle",
      price: 400,
      summary:
        "Liquid herbal syrup presented in a dark amber bottle.",
      seoDescription:
        "Livi Kare Syrup from OM AYURVEDA HERBALS (₹400). View pack details and enquire on WhatsApp.",
      image: {
        src: "/images/products/livi-kare/packshot.webp",
        alt: "OM AYURVEDA HERBALS Livi Kare Syrup bottle",
      },
      cardImage: "/images/products/livi-kare/card.webp",
      images: [
        productPhoto(
          "/images/products/livi-kare/studio.webp",
          "Studio product photograph of Livi Kare Syrup on a white background",
        ),
        productPhoto(
          "/images/products/livi-kare/original-enhanced-4x5.webp",
          "Livi Kare Syrup bottle, front view",
        ),
        productPhoto(
          "/images/products/livi-kare/closeup.webp",
          "Close-up of the Livi Kare Syrup label",
        ),
        productPhoto(
          "/images/products/livi-kare/gallery-pack-facts.webp",
          "Livi Kare Syrup back label showing net quantity and statutory details",
        ),
        productPhoto(
          "/images/products/livi-kare/gallery-ingredients.webp",
          "Livi Kare Syrup printed ingredient panel",
        ),
      ],
    },
    {
      id: "b-safe-syrup",
      slug: "b-safe-syrup",
      name: "B-Safe Syrup",
      categoryId: "syrups",
      format: "Syrup",
      pack: "Carton",
      price: 500,
      summary:
        "Liquid herbal syrup supplied in its original green-and-red retail carton.",
      seoDescription:
        "B-Safe Syrup from OM AYURVEDA HERBALS (₹500). View retail carton and order via WhatsApp.",
      image: {
        src: "/images/products/b-safe/packshot.webp",
        alt: "OM AYURVEDA HERBALS B-Safe Syrup carton",
      },
      cardImage: "/images/products/b-safe/card.webp",
      images: [
        productPhoto(
          "/images/products/b-safe/studio.webp",
          "Studio product photograph of B-Safe Syrup on a white background",
        ),
        productPhoto(
          "/images/products/b-safe/original-enhanced-4x5.webp",
          "B-Safe Syrup carton, front view",
        ),
        productPhoto(
          "/images/products/b-safe/closeup.webp",
          "Close-up of the B-Safe Syrup carton front",
        ),
        productPhoto(
          "/images/products/b-safe/gallery-front-alt.webp",
          "B-Safe Syrup carton at a slight angle on a grass surface",
        ),
        productPhoto(
          "/images/products/b-safe/gallery-pack-facts.webp",
          "B-Safe Syrup back label showing net quantity and statutory details",
        ),
        productPhoto(
          "/images/products/b-safe/gallery-pack-facts-alt.webp",
          "B-Safe Syrup back label photographed from a second angle",
        ),
        productPhoto(
          "/images/products/b-safe/gallery-ingredients.webp",
          "B-Safe Syrup printed ingredient panel",
        ),
      ],
    },
    {
      id: "slim-tea",
      slug: "slim-tea",
      name: "Slim Tea",
      categoryId: "powders",
      format: "Herbal Blend",
      pack: "Tub",
      price: 1500,
      summary:
        "A blend of herbs packaged in a sealed green tub, marketed by OM AYURVEDA HERBALS.",
      seoDescription:
        "Slim Tea herbal blend from OM AYURVEDA HERBALS (₹1,500). View pack details and order on WhatsApp.",
      image: {
        src: "/images/products/slim-tea/packshot.webp",
        alt: "Slim Tea herbal blend tub marketed by OM AYURVEDA HERBALS",
      },
      cardImage: "/images/products/slim-tea/card.webp",
      images: [
        productPhoto(
          "/images/products/slim-tea/studio.webp",
          "Studio product photograph of Slim Tea on a white background",
        ),
        productPhoto(
          "/images/products/slim-tea/original-enhanced-4x5.webp",
          "Slim Tea tub with green label and the words A Blend of Herbs",
        ),
        productPhoto(
          "/images/products/slim-tea/closeup.webp",
          "Close-up of the Slim Tea front label",
        ),
        productPhoto(
          "/images/products/slim-tea/gallery-composition.webp",
          "Slim Tea printed composition panel",
        ),
        productPhoto(
          "/images/products/slim-tea/gallery-pack-facts.webp",
          "Slim Tea back label showing net quantity and statutory details",
        ),
      ],
    },
    {
      id: "ortho-gen-roll-on",
      slug: "ortho-gen-roll-on",
      name: "Ortho Gen Roll-On",
      categoryId: "oils",
      format: "Roll-On",
      pack: "9 ml Roll-On",
      price: 125,
      summary:
        "Compact 9 ml external-use deep pain relief roll-on pack.",
      seoDescription:
        "Ortho Gen Roll-On (9 ml) from OM AYURVEDA HERBALS (₹125). Compact external-use roll-on available via WhatsApp.",
      image: {
        src: "/images/products/ortho-gen-roll-on/packshot.webp",
        alt: "OM AYURVEDA HERBALS Ortho Gen Deep Pain Relief 9 ml Roll-On",
      },
      cardImage: "/images/products/ortho-gen-roll-on/card.webp",
      images: [
        productPhoto(
          "/images/products/ortho-gen-roll-on/studio.webp",
          "Studio product photograph of Ortho Gen Deep Pain Relief Roll-On on a white background",
        ),
        productPhoto(
          "/images/products/ortho-gen-roll-on/original-enhanced-4x5.webp",
          "Ortho Gen Deep Pain Relief Roll-On, front view",
        ),
        productPhoto(
          "/images/products/ortho-gen-roll-on/closeup.webp",
          "Close-up of the Ortho Gen Deep Pain Relief Roll-On label",
        ),
        productPhoto(
          "/images/products/ortho-gen-roll-on/gallery-pack-facts.webp",
          "Ortho Gen Deep Pain Relief Roll-On back label showing net quantity and statutory details",
        ),
      ],
    },
    {
      id: "nirgundi-powder",
      slug: "nirgundi-powder",
      name: "Nirgundi Powder",
      categoryId: "powders",
      format: "Herbal Powder",
      pack: "100 g Jar",
      price: 999,
      summary:
        "Pure Nirgundi (Vitex Negundo) leaf powder supplied in a sealed 100 g jar.",
      seoTitle: "Nirgundi Powder",
      seoDescription:
        "Nirgundi Powder (Vitex Negundo Leaf Powder, 100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order directly on WhatsApp.",
      image: {
        src: "/images/products/nirgundi-powder/packshot.webp",
        alt: "OM AYURVEDA HERBALS Nirgundi Powder 100 g jar",
      },
      cardImage: "/images/products/nirgundi-powder/card.webp",
      images: [
        productPhoto(
          "/images/products/nirgundi-powder/studio.webp",
          "Studio product photograph of Nirgundi Powder 100 g jar on a white background",
        ),
        productPhoto(
          "/images/products/nirgundi-powder/original-enhanced-4x5.webp",
          "Nirgundi Powder 100 g jar with fresh Vitex negundo leaves and blossoms",
        ),
      ],
    },
    {
      id: "long-pepper-powder",
      slug: "long-pepper-powder",
      name: "Long Pepper Powder",
      categoryId: "powders",
      format: "Herbal Powder",
      pack: "100 g Jar",
      price: 999,
      summary:
        "Traditional long pepper herbal dietary powder supplied in a sealed 100 g jar.",
      seoTitle: "Long Pepper Powder",
      seoDescription:
        "Long Pepper Powder (100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order directly on WhatsApp.",
      image: {
        src: "/images/products/long-pepper-powder/packshot.webp",
        alt: "OM AYURVEDA HERBALS Long Pepper Powder 100 g jar",
      },
      cardImage: "/images/products/long-pepper-powder/card.webp",
      images: [
        productPhoto(
          "/images/products/long-pepper-powder/studio.webp",
          "Studio product photograph of Long Pepper Powder 100 g jar on a white background",
        ),
        productPhoto(
          "/images/products/long-pepper-powder/original-enhanced-4x5.webp",
          "Long Pepper Powder 100 g jar with dried long pepper fruit",
        ),
      ],
    },
    {
      id: "triphala-powder",
      slug: "triphala-powder",
      name: "Triphala Powder",
      categoryId: "powders",
      format: "Herbal Powder",
      pack: "100 g Jar",
      price: 999,
      summary:
        "Triphala herbal dietary powder blend (Amalaki, Haritaki, Bibhitaki) supplied in a sealed 100 g jar.",
      seoTitle: "Triphala Powder",
      seoDescription:
        "Triphala Powder (Amalaki, Haritaki, Bibhitaki, 100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order directly on WhatsApp.",
      image: {
        src: "/images/products/triphala-powder/packshot.webp",
        alt: "OM AYURVEDA HERBALS Triphala Powder 100 g jar",
      },
      cardImage: "/images/products/triphala-powder/card.webp",
      images: [
        productPhoto(
          "/images/products/triphala-powder/studio.webp",
          "Studio product photograph of Triphala Powder 100 g jar on a white background",
        ),
        productPhoto(
          "/images/products/triphala-powder/original-enhanced-4x5.webp",
          "Triphala Powder 100 g jar with Amalaki, Haritaki, and Bibhitaki fruit",
        ),
      ],
    },
    {
      id: "mahabira-ginjalu",
      slug: "mahabira-ginjalu",
      name: "Mahabira Ginjalu",
      categoryId: "powders",
      format: "Herbal Powder",
      pack: "100 g Jar",
      price: 999,
      summary:
        "Mahabira Ginjalu traditional Ayurvedic herbal preparation supplied in a sealed 100 g jar.",
      seoTitle: "Mahabira Ginjalu",
      seoDescription:
        "Mahabira Ginjalu (100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order directly on WhatsApp.",
      image: {
        src: "/images/products/mahabira-ginjalu/packshot.webp",
        alt: "OM AYURVEDA HERBALS Mahabira Ginjalu 100 g jar",
      },
      cardImage: "/images/products/mahabira-ginjalu/card.webp",
      images: [
        productPhoto(
          "/images/products/mahabira-ginjalu/studio.webp",
          "Studio product photograph of Mahabira Ginjalu 100 g jar on a white background",
        ),
        productPhoto(
          "/images/products/mahabira-ginjalu/original-enhanced-4x5.webp",
          "Mahabira Ginjalu 100 g jar presented on a natural stone surface",
        ),
      ],
    },
    {
      id: "punarnava-powder",
      slug: "punarnava-powder",
      name: "Punarnava Powder",
      categoryId: "powders",
      format: "Herbal Powder",
      pack: "100 g Jar",
      price: 999,
      summary:
        "Pure Punarnava (Boerhavia Diffusa) herbal dietary powder supplied in a sealed 100 g jar.",
      seoTitle: "Punarnava Powder",
      seoDescription:
        "Punarnava Powder (Boerhavia Diffusa, 100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order directly on WhatsApp.",
      image: {
        src: "/images/products/punarnava-powder/packshot.webp",
        alt: "OM AYURVEDA HERBALS Punarnava Powder 100 g jar",
      },
      cardImage: "/images/products/punarnava-powder/card.webp",
      images: [
        productPhoto(
          "/images/products/punarnava-powder/studio.webp",
          "Studio product photograph of Punarnava Powder 100 g jar on a white background",
        ),
        productPhoto(
          "/images/products/punarnava-powder/original-enhanced-4x5.webp",
          "Punarnava Powder 100 g jar with Boerhavia diffusa botanicals",
        ),
      ],
    },
    {
      id: "shankhapushpi-powder",
      slug: "shankhapushpi-powder",
      name: "Shankhapushpi Powder",
      categoryId: "powders",
      format: "Herbal Powder",
      pack: "100 g Jar",
      price: 999,
      summary:
        "Pure Shankhapushpi (Convolvulus Pluricaulis) herbal dietary powder supplied in a sealed 100 g jar.",
      seoTitle: "Shankhapushpi Powder",
      seoDescription:
        "Shankhapushpi Powder (Convolvulus Pluricaulis, 100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order directly on WhatsApp.",
      image: {
        src: "/images/products/shankhapushpi-powder/packshot.webp",
        alt: "OM AYURVEDA HERBALS Shankhapushpi Powder 100 g jar",
      },
      cardImage: "/images/products/shankhapushpi-powder/card.webp",
      images: [
        productPhoto(
          "/images/products/shankhapushpi-powder/studio.webp",
          "Studio product photograph of Shankhapushpi Powder 100 g jar on a white background",
        ),
        productPhoto(
          "/images/products/shankhapushpi-powder/original-enhanced-4x5.webp",
          "Shankhapushpi Powder 100 g jar surrounded by blue blossoms",
        ),
      ],
    },
    {
      id: "arjuna-powder",
      slug: "arjuna-powder",
      name: "Arjuna Powder",
      categoryId: "powders",
      format: "Herbal Powder",
      pack: "100 g Jar",
      price: 999,
      summary:
        "Pure Arjuna bark (Terminalia Arjuna) herbal dietary powder supplied in a sealed 100 g jar.",
      seoTitle: "Arjuna Powder",
      seoDescription:
        "Arjuna Powder (Terminalia Arjuna Bark Powder, 100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order directly on WhatsApp.",
      image: {
        src: "/images/products/arjuna-powder/packshot.webp",
        alt: "OM AYURVEDA HERBALS Arjuna Powder 100 g jar",
      },
      cardImage: "/images/products/arjuna-powder/card.webp",
      images: [
        productPhoto(
          "/images/products/arjuna-powder/studio.webp",
          "Studio product photograph of Arjuna Powder 100 g jar on a white background",
        ),
        productPhoto(
          "/images/products/arjuna-powder/original-enhanced-4x5.webp",
          "Arjuna Powder 100 g jar with Terminalia arjuna bark and foliage",
        ),
      ],
    },
  ] as CatalogueProduct[],

  detail: {
    breadcrumb: "Products",
    whatsappLabel: "Order on WhatsApp",
    relatedTitle: "Related Products",
    relatedBody: "Explore more formulations from our collection.",
    pager: {
      previous: "Previous",
      next: "Next",
      all: "All Products",
    },
  },
} as const;

export function getCategoryName(
  categoryId: string,
  categories: CatalogueCategory[] = catalogueContent.categories,
): string {
  return (
    categories.find((category) => category.id === categoryId)?.name ??
    "Ayurvedic Range"
  );
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

export function getProductBySlug(
  slug: string,
  products: CatalogueProduct[] = catalogueContent.products,
): CatalogueProduct | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductImages(product: CatalogueProduct): CatalogueImage[] {
  return product.images && product.images.length > 0
    ? product.images
    : [product.image];
}

export function getRelatedProducts(
  product: CatalogueProduct,
  limit = 3,
  products: CatalogueProduct[] = catalogueContent.products,
): CatalogueProduct[] {
  const sameCategory = products.filter(
    (candidate) =>
      candidate.id !== product.id && candidate.categoryId === product.categoryId,
  );
  const others = products.filter(
    (candidate) =>
      candidate.id !== product.id && candidate.categoryId !== product.categoryId,
  );

  return [...sameCategory, ...others].slice(0, limit);
}

export function getAdjacentProducts(
  product: CatalogueProduct,
  products: CatalogueProduct[] = catalogueContent.products,
): {
  previous: CatalogueProduct;
  next: CatalogueProduct;
} {
  const index = products.findIndex((candidate) => candidate.id === product.id);
  const length = products.length;

  return {
    previous: products[(index - 1 + length) % length],
    next: products[(index + 1) % length],
  };
}
