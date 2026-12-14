import type { Metadata } from "next";
import { Suspense } from "react";

import { CatalogueBrowser } from "@/components/catalogue/CatalogueBrowser";
import { catalogueContent } from "@/content/catalogue";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse all eleven OM AYURVEDA HERBALS products across capsules, tablets, oils and roll-ons, syrups, and powders and blends. Order directly on WhatsApp.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  const { hero } = catalogueContent;

  return (
    <>
      <section
        aria-labelledby="products-heading"
        className="border-b border-forest/10 bg-cream-deep py-10 sm:py-12"
      >
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            {hero.eyebrow}
          </p>
          <h1
            id="products-heading"
            className="mt-1.5 max-w-2xl text-display-md text-forest-deep"
          >
            {hero.title}
          </h1>
          <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            {hero.description}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="catalogue-heading"
        className="bg-cream py-section"
      >
        <div className="container-site">
          <h2 id="catalogue-heading" className="sr-only">
            Product catalogue
          </h2>
          <Suspense
            fallback={
              <div className="rounded-lg border border-forest/12 bg-white p-8 text-sm text-ink-muted">
                Loading products…
              </div>
            }
          >
            <CatalogueBrowser />
          </Suspense>
        </div>
      </section>
    </>
  );
}
