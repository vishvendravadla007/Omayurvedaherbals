import type { Category, CategorySlug } from "@/types/catalogue";

/**
 * Phase 2 static collections. Keep this shape when categories move to
 * Supabase so the category grid and catalogue filters continue to work.
 */
export const categories: Category[] = [
  {
    slug: "capsules-granules",
    name: "Capsules & Granules",
    shortName: "Capsules",
    description:
      "Capsule packs and a granule formulation, including 60-capsule products and Yograj Guggul.",
    image: "/images/products/ashwagandha-front.jpg",
    imageAlt: "Ashwagandha Capsules pack from OM Ayurveda Herbals",
  },
  {
    slug: "oils-roll-ons",
    name: "Oils & Roll-Ons",
    shortName: "Oils",
    description:
      "A 100 ml botanical massage oil and a compact 9 ml roll-on, both for external application.",
    image: "/images/products/ortho-gen-relax-oil-front.jpg",
    imageAlt: "Ortho Gen Relax Pain Relief Oil bottle from OM Ayurveda Herbals",
  },
  {
    slug: "syrups",
    name: "Syrups",
    shortName: "Syrups",
    description:
      "Two 200 ml herbal syrups, each presented with its printed ingredient panel.",
    image: "/images/products/livi-kare-front.jpg",
    imageAlt: "Livi Kare Syrup bottle from OM Ayurveda Herbals",
  },
  {
    slug: "powders-teas",
    name: "Powders & Teas",
    shortName: "Powders & Teas",
    description:
      "A 200 g energy booster powder and a 200 g herbal tea blend from the range.",
    image: "/images/products/slim-tea-front.jpg",
    imageAlt: "Slim Tea tub from OM Ayurveda Herbals",
  },
];

export function getCategory(slug: CategorySlug): Category {
  return categories.find((category) => category.slug === slug) ?? categories[0];
}

export function isCategorySlug(value: string | undefined): value is CategorySlug {
  return categories.some((category) => category.slug === value);
}
