import Image from "next/image";
import Link from "next/link";

import {
  catalogueContent,
  type CatalogueCategory,
  type CatalogueProduct,
} from "@/content/catalogue";
import { homeContent } from "@/content/home";

export function CategoryStrip({
  categories = catalogueContent.categories,
  products = catalogueContent.products,
}: {
  categories?: CatalogueCategory[];
  products?: CatalogueProduct[];
}) {
  const counts = products.reduce<Record<string, number>>((acc, product) => {
    acc[product.categoryId] = (acc[product.categoryId] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <section
      aria-labelledby="categories-heading"
      className="bg-cream-deep py-10 sm:py-12"
    >
      <div className="container-site">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
              {homeContent.categories.eyebrow}
            </p>
            <h2
              id="categories-heading"
              className="mt-1 text-display-xs text-forest-deep"
            >
              {homeContent.categories.title}
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-forest underline decoration-gold underline-offset-4 hover:text-forest-deep"
          >
            See all {products.length} products
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {categories.map((category) => {
            const count = counts[category.id] ?? 0;
            return (
              <Link
                key={category.id}
                href={`/products?category=${category.id}`}
                className="group flex items-center gap-3 rounded-lg border border-forest/12 bg-white p-3 transition-colors hover:border-forest/35"
              >
                <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-sage-light p-1 sm:size-14 sm:p-1.5">
                  <Image
                    src={category.imageSrc}
                    alt={category.name}
                    fill
                    loading="eager"
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-medium leading-snug text-forest-deep group-hover:text-forest sm:text-[0.9375rem]">
                    {category.name}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {count} {count === 1 ? "product" : "products"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
