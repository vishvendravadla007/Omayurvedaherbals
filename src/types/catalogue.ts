export type CategorySlug =
  | "capsules-granules"
  | "oils-roll-ons"
  | "syrups"
  | "powders-teas";

export type CategoryFilter = CategorySlug | "all";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

export interface Ingredient {
  name: string;
  amount?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  priceConfirmed: boolean;
  packSize: string;
  form: string;
  tagline: string;
  shortDescription: string;
  description: string[];
  ingredients: Ingredient[];
  ingredientsPending?: boolean;
  ingredientsNote?: string;
  dosage: string | null;
  dosagePending?: boolean;
  dosageNote?: string;
  images: ProductImage[];
  cardImage?: string;
  featured: boolean;
}
