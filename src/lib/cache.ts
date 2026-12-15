import { revalidatePath, revalidateTag } from "next/cache";

export const CACHE_TAGS = {
  catalogue: "catalogue",
  offers: "offers",
  content: "content",
  settings: "settings",
} as const;

export type StorefrontCacheTag =
  (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];

/**
 * Invalidates Next.js data cache tags and customer storefront paths immediately
 * after an administrator updates CMS content, products, offers, or settings.
 */
export function revalidateStorefront(tags: StorefrontCacheTag[]) {
  for (const tag of tags) {
    revalidateTag(tag, "max");
  }

  revalidatePath("/", "layout");
  revalidatePath("/products");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/sitemap.xml");
}
