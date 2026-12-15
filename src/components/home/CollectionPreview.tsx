import Link from "next/link";

import { CatalogueCard } from "@/components/catalogue/CatalogueCard";
import {
  catalogueContent,
  getProductBySlug,
  type CatalogueCategory,
  type CatalogueProduct,
} from "@/content/catalogue";
import { homeContent } from "@/content/home";
import type { HomepageCmsContent } from "@/lib/data/admin";
import type { StorefrontBusinessSettings } from "@/lib/data/storefront";

export function CollectionPreview({
  products = catalogueContent.products,
  categories = catalogueContent.categories,
  homepage,
  settings,
}: {
  products?: CatalogueProduct[];
  categories?: CatalogueCategory[];
  homepage?: HomepageCmsContent;
  settings?: StorefrontBusinessSettings;
}) {
  const { collection } = homeContent;

  const pinnedIds = homepage?.featuredProductIds ?? [];
  let featured: CatalogueProduct[] = [];

  if (pinnedIds.length > 0) {
    featured = pinnedIds
      .map((id) => products.find((p) => p.id === id))
      .filter((product): product is CatalogueProduct => Boolean(product));
  }

  if (featured.length === 0) {
    featured = products.filter((p) => p.isFeatured);
  }

  if (featured.length === 0) {
    featured = collection.featuredSlugs
      .map((slug) => getProductBySlug(slug, products))
      .filter((product): product is CatalogueProduct => Boolean(product));
  }

  if (featured.length === 0) {
    featured = products.slice(0, 4);
  }

  return (
    <section
      aria-labelledby="collection-heading"
      className="border-y border-forest/10 bg-cream-light py-section"
    >
      <div className="container-site">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
              {collection.eyebrow}
            </p>
            <h2
              id="collection-heading"
              className="mt-1.5 text-display-sm text-forest-deep"
            >
              {collection.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
              {collection.body}
            </p>
          </div>

          <Link
            href={collection.cta.href}
            className="inline-flex w-fit items-center rounded-md border border-forest/30 bg-white px-4 py-2 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-cream-deep"
          >
            {collection.cta.label}
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.slice(0, 8).map((product, index) => (
            <CatalogueCard
              key={product.id}
              product={product}
              categories={categories}
              whatsappNumber={settings?.whatsappNumber}
              businessName={settings?.businessName}
              priority={index < 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
