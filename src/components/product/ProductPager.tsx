import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { catalogueContent, type CatalogueProduct } from "@/content/catalogue";

const { detail } = catalogueContent;

type ProductPagerProps = {
  previous: CatalogueProduct;
  next: CatalogueProduct;
};

export function ProductPager({ previous, next }: ProductPagerProps) {
  return (
    <nav
      aria-label="Product navigation"
      className="border-b border-forest/10 bg-cream"
    >
      <div className="container-site grid sm:grid-cols-[1fr_auto_1fr]">
        <Link
          href={`/products/${previous.slug}`}
          className="group flex items-center gap-3 border-b border-forest/10 py-4 sm:border-b-0 sm:border-r sm:pr-6"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-forest/20 text-forest transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
            <ArrowLeft className="size-4" aria-hidden="true" strokeWidth={1.75} />
          </span>
          <span className="min-w-0">
            <span className="block text-xs text-ink-muted">
              {detail.pager.previous}
            </span>
            <span className="mt-0.5 block truncate font-display text-base text-forest-deep group-hover:text-forest">
              {previous.name}
            </span>
          </span>
        </Link>

        <Link
          href="/products"
          className="hidden items-center px-6 text-xs font-semibold uppercase tracking-wider text-forest transition-colors hover:text-forest-deep sm:flex"
        >
          {detail.pager.all}
        </Link>

        <Link
          href={`/products/${next.slug}`}
          className="group flex items-center justify-end gap-3 py-4 text-right sm:pl-6"
        >
          <span className="min-w-0">
            <span className="block text-xs text-ink-muted">
              {detail.pager.next}
            </span>
            <span className="mt-0.5 block truncate font-display text-base text-forest-deep group-hover:text-forest">
              {next.name}
            </span>
          </span>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-forest/20 text-forest transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
            <ArrowRight className="size-4" aria-hidden="true" strokeWidth={1.75} />
          </span>
        </Link>
      </div>
    </nav>
  );
}
