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
  image: CatalogueImage;
  images?: CatalogueImage[];
};

export const catalogueContent = {
  hero: {
    eyebrow: "Product Catalogue",
    title: "Ayurvedic & Herbal Formulations",
    description:
      "Browse all eleven OM AYURVEDA HERBALS products across capsules, tablets, oils and roll-ons, syrups, and herbal blends. Select any product to view details or order directly on WhatsApp.",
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
      imageSrc: "/images/products/ashwagandha-capsules.webp",
    },
    {
      id: "tablets",
      name: "Tablets",
      description: "Traditional Ayurvedic tablet preparations.",
      imageSrc: "/images/products/yograj-guggul.webp",
    },
    {
      id: "oils",
      name: "Oils & Roll-Ons",
      description: "Topical external-use oil and roll-on packs.",
      imageSrc: "/images/products/ortho-gen-relax-oil.webp",
    },
    {
      id: "syrups",
      name: "Syrups",
      description: "Liquid herbal formulations in bottles and cartons.",
      imageSrc: "/images/products/b-safe-syrup.webp",
    },
    {
      id: "powders",
      name: "Powders & Blends",
      description: "Powdered and herbal tea blends in tubs.",
      imageSrc: "/images/products/slim-tea.webp",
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
        src: "/images/products/ashwagandha-capsules.webp",
        alt: "OM AYURVEDA HERBALS Ashwagandha Capsules bottle",
      },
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
        src: "/images/products/yograj-guggul.webp",
        alt: "OM AYURVEDA HERBALS Yograj Guggul bottle",
      },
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
        src: "/images/products/herbal-nutrient-capsule.webp",
        alt: "OM AYURVEDA HERBALS Herbal Nutrient Capsule bottle",
      },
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
        src: "/images/products/lip-o-gen-capsule.webp",
        alt: "OM AYURVEDA HERBALS Lip-O-Gen Capsule bottle",
      },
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
        src: "/images/products/ortho-gen-relax-oil.webp",
        alt: "OM AYURVEDA HERBALS Ortho Gen Relax Pain Relief Oil bottle",
      },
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
        src: "/images/products/moringa-capsules.webp",
        alt: "OM AYURVEDA HERBALS Moringa Capsules bottle",
      },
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
        src: "/images/products/ayur-nutri-more-energy-booster.webp",
        alt: "OM AYURVEDA HERBALS Ayur Nutri More Energy Booster Powder tub",
      },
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
        src: "/images/products/livi-kare-syrup.webp",
        alt: "OM AYURVEDA HERBALS Livi Kare Syrup bottle",
      },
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
        src: "/images/products/b-safe-syrup.webp",
        alt: "OM AYURVEDA HERBALS B-Safe Syrup carton",
      },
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
        src: "/images/products/slim-tea.webp",
        alt: "Slim Tea herbal blend tub marketed by OM AYURVEDA HERBALS",
      },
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
        src: "/images/products/ortho-gen-roll-on.webp",
        alt: "OM AYURVEDA HERBALS Ortho Gen Deep Pain Relief 9 ml Roll-On",
      },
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
