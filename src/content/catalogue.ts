/**
 * Catalogue content.
 *
 * Product names, front-of-pack photography and prices are supplied by
 * Omayurveda Herbals. Packaging is shown exactly as received. Ingredients,
 * directions, pack sizes and availability remain unconfirmed until the house
 * approves each value. Back-of-pack contact details and MRP are deliberately
 * not published.
 */

export type CatalogueTone = "sage" | "forest" | "parchment";

export type CatalogueCategory = {
  id: string;
  name: string;
  note: string;
};

export type CatalogueImage = {
  src: string;
  alt: string;
};

export type CatalogueStudy = {
  id: string;
  /** Address of the product page. Stable even if the display name changes. */
  slug: string;
  reference: string;
  name: string;
  categoryId: string;
  tone: CatalogueTone;
  /** Physical format read from the supplied pack. */
  format: string;
  /** Outer packaging read from the supplied pack. */
  pack: string;
  /** Supplied selling price in Indian rupees. Pack size, taxes and shipping are not confirmed. */
  price: number;
  summary: string;
  /** Verified ingredients list (populated only when verified). */
  ingredients?: string[];
  /** Verified usage instructions (populated only when verified). */
  usageInstructions?: string;
  /** Search title without the site suffix; the root template appends the brand. */
  seoTitle?: string;
  /** Search description written from the supplied product facts. */
  seoDescription?: string;
  image: CatalogueImage;
  /** Optional multi-image gallery; falls back to [image] when omitted. */
  images?: CatalogueImage[];
};

export const catalogueContent = {
  hero: {
    chapter: "03",
    eyebrow: "Our Products",
    titleBefore: "Ayurvedic &",
    titleAccent: "herbal products",
    titleAfter: ".",
    description:
      "Explore eleven Omayurveda Herbals products across five formats — capsules, tablets, oils and roll-ons, syrups, and powders and blends. Prices are listed in INR, with front-of-pack photography for every product.",
    status: "11 products · 5 formats · Prices in INR",
    glanceLabel: "At a glance",
    stats: [
      { value: "11", label: "Products" },
      { value: "05", label: "Formats" },
      { value: "11", label: "Prices in INR" },
    ],
  },

  browser: {
    eyebrow: "The catalogue",
    titleBefore: "Explore the",
    titleAccent: "collection",
    titleAfter: ".",
    body: "Search by product, category or reference, or filter by format. Every product is shown in its original packaging, with its price.",
    note: "Product information is being finalised. For current ingredients, directions or pack details, please contact the team.",
    searchLabel: "Search the collection",
    searchPlaceholder: "Search products, categories …",
    filterLabel: "Filter by category",
    allLabel: "All products",
    clearLabel: "Clear search",
    emptyTitle: "No products match that search.",
    emptyBody:
      "Try a different word or category — or return to the full collection.",
    resetLabel: "Reset the catalogue",
    statusNote: "11 products · 5 formats · Prices in INR",
    cardBadge: "Front of pack",
    cardViewLabel: "View product",
    cardAction: "Enquire",
  },

  categories: [
    {
      id: "capsules",
      name: "Capsules",
      note: "Four capsule products in individual bottles.",
    },
    {
      id: "tablets",
      name: "Tablets",
      note: "A guggul tablet preparation.",
    },
    {
      id: "oils",
      name: "Oils & roll-ons",
      note: "External-use oil and roll-on formats.",
    },
    {
      id: "syrups",
      name: "Syrups",
      note: "Liquid preparations in bottles and cartons.",
    },
    {
      id: "powders",
      name: "Powders & blends",
      note: "Powdered blends in individual tubs.",
    },
  ] as CatalogueCategory[],

  studies: [
    {
      id: "ashwagandha-capsules",
      slug: "ashwagandha-capsules",
      reference: "01",
      name: "Ashwagandha Capsules",
      categoryId: "capsules",
      tone: "sage",
      format: "Capsule",
      pack: "Bottle",
      price: 399,
      summary:
        "Ashwagandha in capsule form, presented in a cream-and-green bottle.",
      seoDescription:
        "Ashwagandha Capsules from Omayurveda Herbals, listed at ₹399. View the front-of-pack photograph and product details. Contact the team for label information.",
      image: {
        src: "/images/products/ashwagandha-capsules.webp",
        alt: "Front of the Ashwagandha Capsules bottle, with a cream label and green bands.",
      },
    },
    {
      id: "yograj-guggul",
      slug: "yograj-guggul",
      reference: "02",
      name: "Yograj Guggul",
      categoryId: "tablets",
      tone: "parchment",
      format: "Tablet",
      pack: "Bottle",
      price: 999,
      summary: "A guggul tablet preparation in a white-and-indigo bottle.",
      seoTitle: "Yograj Guggul Tablets",
      seoDescription:
        "Yograj Guggul tablets from Omayurveda Herbals, ₹999. View the product and its packaging, and contact the team for current label information.",
      image: {
        src: "/images/products/yograj-guggul.webp",
        alt: "Front of the Yograj Guggul bottle, with a white label and indigo bands.",
      },
    },
    {
      id: "herbal-nutrient-capsule",
      slug: "herbal-nutrient-capsule",
      reference: "03",
      name: "Herbal Nutrient Capsule",
      categoryId: "capsules",
      tone: "sage",
      format: "Capsule",
      pack: "Bottle",
      price: 700,
      summary:
        "A capsule preparation in a green-and-coral bottle, part of the herbal range.",
      seoDescription:
        "Herbal Nutrient Capsule from Omayurveda Herbals, ₹700. View the packaging and product details; contact the team for current label information.",
      image: {
        src: "/images/products/herbal-nutrient-capsule.webp",
        alt: "Front of the Herbal Nutrient Capsule bottle, with a green and coral label.",
      },
    },
    {
      id: "lip-o-gen-capsule",
      slug: "lip-o-gen-capsule",
      reference: "04",
      name: "Lip-O-Gen Capsule",
      categoryId: "capsules",
      tone: "forest",
      format: "Capsule",
      pack: "Bottle",
      price: 999,
      summary: "A capsule preparation in a distinctive lime-green bottle.",
      seoDescription:
        "Lip-O-Gen Capsule from Omayurveda Herbals, ₹999. View the product and its packaging, and contact the team for current label information.",
      image: {
        src: "/images/products/lip-o-gen-capsule.webp",
        alt: "Front of the Lip-O-Gen Capsule bottle, with a lime-green label.",
      },
    },
    {
      id: "ortho-gen-relax-oil",
      slug: "ortho-gen-relax-oil",
      reference: "05",
      name: "Ortho Gen Relax Oil",
      categoryId: "oils",
      tone: "parchment",
      format: "External oil",
      pack: "Bottle",
      price: 300,
      summary:
        "An external-use oil in an amber bottle, part of the Ortho Gen range.",
      seoDescription:
        "Ortho Gen Relax Oil from Omayurveda Herbals, ₹300. An external-use oil shown in its original packaging. Contact the team for label details.",
      image: {
        src: "/images/products/ortho-gen-relax-oil.webp",
        alt: "Front of the Ortho Gen Relax Oil bottle, with a white and green label.",
      },
    },
    {
      id: "moringa-capsules",
      slug: "moringa-capsules",
      reference: "06",
      name: "Moringa Capsules",
      categoryId: "capsules",
      tone: "parchment",
      format: "Capsule",
      pack: "Bottle",
      price: 999,
      summary: "Moringa in capsule form, presented in a gold-banded bottle.",
      seoDescription:
        "Moringa Capsules from Omayurveda Herbals, ₹999. View the product and front-of-pack photography. Contact the team for current label information.",
      image: {
        src: "/images/products/moringa-capsules.webp",
        alt: "Front of the Moringa Capsules bottle, with a cream label and gold bands.",
      },
    },
    {
      id: "ayur-nutri-more-energy-booster",
      slug: "ayur-nutri-more-energy-booster",
      reference: "07",
      name: "Ayur Nutri More Energy Booster Powder",
      categoryId: "powders",
      tone: "parchment",
      format: "Powder",
      pack: "Tub",
      price: 999,
      summary:
        "A powdered preparation in a black tub, part of the Ayur Nutri More range.",
      seoDescription:
        "Ayur Nutri More Energy Booster Powder from Omayurveda Herbals, ₹999. View the product and packaging; contact the team for label details.",
      image: {
        src: "/images/products/ayur-nutri-more-energy-booster.webp",
        alt: "Front of the Ayur Nutri More Energy Booster Powder tub, with a black label.",
      },
    },
    {
      id: "livi-kare-syrup",
      slug: "livi-kare-syrup",
      reference: "08",
      name: "Livi Kare Syrup",
      categoryId: "syrups",
      tone: "sage",
      format: "Syrup",
      pack: "Bottle",
      price: 400,
      summary: "A syrup in a dark-glass bottle with a purple-and-lime label.",
      seoDescription:
        "Livi Kare Syrup from Omayurveda Herbals, ₹400. View the bottle and front-of-pack photography. Contact the team for current label information.",
      image: {
        src: "/images/products/livi-kare-syrup.webp",
        alt: "Front of the Livi Kare Syrup bottle, with a purple and lime label.",
      },
    },
    {
      id: "b-safe-syrup",
      slug: "b-safe-syrup",
      reference: "09",
      name: "B-Safe Syrup",
      categoryId: "syrups",
      tone: "forest",
      format: "Syrup",
      pack: "Carton",
      price: 500,
      summary: "A syrup in a green carton with a red-and-green pack design.",
      seoDescription:
        "B-Safe Syrup from Omayurveda Herbals, ₹500. View the carton and front-of-pack photography. Contact the team for current label information.",
      image: {
        src: "/images/products/b-safe-syrup.webp",
        alt: "Front of the B-Safe Syrup carton, with a red and green pack design.",
      },
    },
    {
      id: "slim-tea",
      slug: "slim-tea",
      reference: "10",
      name: "Slim Tea",
      categoryId: "powders",
      tone: "forest",
      format: "Herbal blend",
      pack: "Tub",
      price: 1500,
      summary:
        "A herbal blend in a green tub, part of the powders and blends range.",
      seoDescription:
        "Slim Tea from Omayurveda Herbals, listed at ₹1,500. View the herbal blend and its packaging; contact the team for current label information.",
      image: {
        src: "/images/products/slim-tea.webp",
        alt: "Front of the Slim Tea tub, with a green label and botanical illustrations.",
      },
    },
    {
      id: "ortho-gen-roll-on",
      slug: "ortho-gen-roll-on",
      reference: "11",
      name: "Ortho Gen Roll-On",
      categoryId: "oils",
      tone: "sage",
      format: "Roll-on",
      pack: "9 ml roll-on",
      price: 125,
      summary: "A 9 ml external-use roll-on in an amber pack.",
      seoDescription:
        "Ortho Gen Roll-On from Omayurveda Herbals, ₹125. A 9 ml external-use roll-on shown in its original packaging. Contact the team for label details.",
      image: {
        src: "/images/products/ortho-gen-roll-on.webp",
        alt: "Front of the Ortho Gen Roll-On, with an amber label.",
      },
    },
  ] as CatalogueStudy[],

  detail: {
    breadcrumb: "Our Products",
    badge: "Ayurvedic range",
    statusNote:
      "Prices and front-of-pack photography are shown as supplied. Contact the team for current ingredient, direction and pack details.",

    packshot: {
      label: "Product presentation",
      title: "The original pack",
      badge: "Front of pack",
      caption: "Shown in its original Omayurveda Herbals packaging.",
      note: "Product photography · Omayurveda Herbals",
      imageNote: "Front-of-pack photograph",
    },

    about: {
      eyebrow: "The record",
      titleBefore: "A closer look.",
      titleAccent: "The product, as presented",
      titleAfter: ".",
      lead:
        "The front of the pack, its colours and its product name — presented exactly as supplied.",
      paragraphs: [
        "This photograph shows the product as it arrives. No label, colour or product detail has been recreated.",
        "Full ingredient, direction and pack-size information is being finalised. For the latest details, speak with the Omayurveda Herbals team before use.",
      ],
      quote: "Presented honestly, from the pack outward.",
      quoteNote: "Omayurveda Herbals · Product presentation",
    },

    register: {
      eyebrow: "Product register",
      titleBefore: "What we know.",
      titleAccent: "What we are confirming",
      titleAfter: ".",
      body: "Every field is either provided by Omayurveda Herbals or still being confirmed. Nothing is estimated.",
      statusSupplied: "Provided",
      statusPending: "Confirming",
      rows: [
        {
          label: "Product name",
          value: "From the pack",
          status: "supplied",
        },
        {
          label: "Ingredients",
          value: "Being confirmed",
          status: "pending",
        },
        {
          label: "Directions for use",
          value: "Being confirmed",
          status: "pending",
        },
        {
          label: "Price",
          value: "As supplied",
          status: "supplied",
        },
        {
          label: "Pack size",
          value: "Being confirmed",
          status: "pending",
        },
        {
          label: "Format & pack",
          value: "From the pack",
          status: "supplied",
        },
        {
          label: "Availability",
          value: "Being confirmed",
          status: "pending",
        },
      ],
      footnote:
        "Prices are shown as supplied. Pack sizes, taxes, shipping and availability will be confirmed by the team. Please check the current label before use.",
    },

    enquiry: {
      eyebrow: "Product enquiries",
      titleBefore: "Ask us about",
      titleAccent: "this product",
      titleAfter: ".",
      body: "Have a question about this product? Our team can help with price, availability and current label information.",
      whatsappLabel: "WhatsApp Enquiry",
    },

    related: {
      eyebrow: "In the collection",
      titleBefore: "Continue",
      titleAccent: "through the collection",
      titleAfter: ".",
      body: "Explore more of the collection, arranged by format.",
    },

    pager: {
      previous: "Previous product",
      next: "Next product",
      all: "All products",
    },
  },

  cta: {
    eyebrow: "Product enquiries",
    titleBefore: "Looking for a",
    titleAccent: "particular product",
    titleAfter: "?",
    body: "Our team can help with prices, availability and current label details.",
    primary: { label: "Contact Us", href: "/contact" },
    whatsapp: {
      label: "WhatsApp Enquiry",
      context: "the Omayurveda Herbals collection",
    },
  },
} as const;

/** Display name for a category id, with a safe placeholder fallback. */
export function getCategoryName(categoryId: string): string {
  return (
    catalogueContent.categories.find(
      (category) => category.id === categoryId,
    )?.name ?? "Uncategorised"
  );
}

/** Supplied selling price, formatted for display (e.g. ₹1,500). */
export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

export function getStudyBySlug(slug: string): CatalogueStudy | undefined {
  return catalogueContent.studies.find((study) => study.slug === slug);
}

export function getStudyImages(study: CatalogueStudy): CatalogueImage[] {
  return study.images && study.images.length > 0 ? study.images : [study.image];
}

/** Same-category products first, then the rest of the collection. */
export function getRelatedStudies(
  study: CatalogueStudy,
  limit = 3,
): CatalogueStudy[] {
  const sameCategory = catalogueContent.studies.filter(
    (candidate) =>
      candidate.id !== study.id && candidate.categoryId === study.categoryId,
  );
  const others = catalogueContent.studies.filter(
    (candidate) =>
      candidate.id !== study.id && candidate.categoryId !== study.categoryId,
  );

  return [...sameCategory, ...others].slice(0, limit);
}

export function getAdjacentStudies(study: CatalogueStudy): {
  previous: CatalogueStudy;
  next: CatalogueStudy;
} {
  const index = catalogueContent.studies.findIndex(
    (candidate) => candidate.id === study.id,
  );
  const length = catalogueContent.studies.length;

  return {
    previous: catalogueContent.studies[(index - 1 + length) % length],
    next: catalogueContent.studies[(index + 1) % length],
  };
}
