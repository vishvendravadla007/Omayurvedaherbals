import {
  catalogueContent,
  legacyProductImagePaths,
  type CatalogueImage,
  type CatalogueProduct,
} from "@/content/catalogue";

export type CuratedProductMedia = {
  image: CatalogueImage;
  images: CatalogueImage[];
  cardImage?: string;
};

const curatedProductsBySlug = new Map<string, CatalogueProduct>(
  catalogueContent.products.map((product) => [product.slug, product]),
);

const legacyImageToSlug = new Map<string, string>(
  Object.entries(legacyProductImagePaths).map(([slug, path]) => [path, slug]),
);

export function isLocalProductImage(src: string): boolean {
  return src.startsWith("/images/products/");
}

/**
 * Resolve the curated enhanced media for a catalogue product while the stored
 * image URLs are still local catalogue paths (either the legacy flat cut-outs
 * or the new per-product folders).
 *
 * Admin-managed external images (for example Cloudinary uploads) are never
 * overridden, so CMS edits keep taking precedence.
 */
export function resolveCuratedProductMedia(
  slug: string,
  primaryImageUrl: string | null | undefined,
  storedImages: CatalogueImage[],
): CuratedProductMedia | null {
  const product = curatedProductsBySlug.get(slug);
  if (!product?.images?.length) return null;

  const usesLocalCataloguePaths =
    storedImages.length > 0
      ? storedImages.every((image) => isLocalProductImage(image.src))
      : !primaryImageUrl || isLocalProductImage(primaryImageUrl);

  if (!usesLocalCataloguePaths) return null;

  return {
    image: product.image,
    images: product.images,
    cardImage: product.cardImage,
  };
}

/**
 * Map a stored local category image (for example the legacy flat cut-out) to
 * the enhanced packshot. External or custom URLs are returned untouched.
 */
export function resolveCuratedCategoryImage(
  imageUrl: string | null | undefined,
  fallback: string,
): string {
  if (!imageUrl) return fallback;

  const legacySlug = legacyImageToSlug.get(imageUrl);
  if (legacySlug) {
    return curatedProductsBySlug.get(legacySlug)?.image.src ?? imageUrl;
  }

  return imageUrl;
}
