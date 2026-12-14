import type { Metadata } from "next";
import { Suspense } from "react";

import { CatalogueBrowser } from "@/components/catalogue/CatalogueBrowser";
import { ChapterCta } from "@/components/ui/ChapterCta";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { catalogueContent } from "@/content/catalogue";

export const metadata: Metadata = {
  title: "Ayurvedic & Herbal Products",
  description:
    "Browse eleven Omayurveda Herbals products across five formats: capsules, tablets, oils and roll-ons, syrups, and powders and blends. Prices in INR.",
};

export default function ProductsPage() {
  const { hero, cta } = catalogueContent;

  return (
    <>
      <section
        aria-labelledby="products-heading"
        className="border-b border-forest/10 bg-cream-deep py-12 sm:py-16"
      >
        <div className="container-site">
          <SectionLabel>{hero.eyebrow}</SectionLabel>
          <h1
            id="products-heading"
            className="mt-3 max-w-2xl text-display-md text-forest-deep"
          >
            {hero.titleBefore} {hero.titleAccent}
          </h1>
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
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
              <div className="rounded-2xl border border-forest/12 bg-white p-8 text-sm text-ink-muted">
                Loading products…
              </div>
            }
          >
            <CatalogueBrowser />
          </Suspense>
        </div>
      </section>

      <ChapterCta
        id="products-cta-heading"
        eyebrow={cta.eyebrow}
        title={
          <>
            {cta.titleBefore}{" "}
            <span className="font-accent-italic text-forest">
              {cta.titleAccent}
            </span>
            {cta.titleAfter}
          </>
        }
        body={cta.body}
        primary={cta.primary}
        whatsapp={cta.whatsapp}
      />
    </>
  );
}
