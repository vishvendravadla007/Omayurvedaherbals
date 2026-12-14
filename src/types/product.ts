/**
 * Domain types for the product catalogue and future Supabase schema.
 * Phase 1 defines the contract only — no fictional medicines are added.
 */

export type ProductSize = {
  label: string;
  sku?: string;
};

export type ProductImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type ProductCategory = {
  id: string;
  name: string;
  slug: string;
  description?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  packaging: string;
  sizes: ProductSize[];
  directions: string;
  images: ProductImage[];
  modelUrl?: string;
  published: boolean;
  featured: boolean;
  /**
   * True while content is demonstration-only. UI will badge these products
   * clearly rather than presenting them as real medicines.
   */
  placeholder: boolean;
};
