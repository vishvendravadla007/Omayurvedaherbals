import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { catalogueContent, type CatalogueStudy } from "@/content/catalogue";

const { detail } = catalogueContent;

type ProductPagerProps = {
  previous: CatalogueStudy;
  next: CatalogueStudy;
};

export function ProductPager({ previous, next }: ProductPagerProps) {
  return (
    <nav aria-label="Catalogue navigation" className="bg-cream">
      <div className="container-site grid border-b border-forest/10 sm:grid-cols-[1fr_auto_1fr]">
        <Link
          href={`/products/${previous.slug}`}
          className="group flex items-center gap-4 border-b border-forest/10 py-6 sm:border-b-0 sm:border-r sm:pr-6"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest/70 transition-colors duration-300 group-hover:border-gold group-hover:text-gold-dark">
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-500 ease-silk group-hover:-translate-x-0.5"
              strokeWidth={1.5}
            />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
              {detail.pager.previous}
            </span>
            <span className="mt-1 block font-display text-lg leading-tight text-forest-deep transition-colors duration-300 group-hover:text-gold-dark">
              {previous.name}
            </span>
          </span>
        </Link>

        <Link
          href="/products#catalogue-heading"
          className="hidden items-center px-8 text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-ink/65 transition-colors duration-300 hover:text-forest sm:flex"
        >
          {detail.pager.all}
        </Link>

        <Link
          href={`/products/${next.slug}`}
          className="group flex items-center justify-end gap-4 py-6 text-right sm:pl-6"
        >
          <span className="min-w-0">
            <span className="block text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
              {detail.pager.next}
            </span>
            <span className="mt-1 block font-display text-lg leading-tight text-forest-deep transition-colors duration-300 group-hover:text-gold-dark">
              {next.name}
            </span>
          </span>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest/70 transition-colors duration-300 group-hover:border-gold group-hover:text-gold-dark">
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-500 ease-silk group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </span>
        </Link>
      </div>
    </nav>
  );
}
