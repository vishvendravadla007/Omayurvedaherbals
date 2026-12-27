import type { Metadata } from "next";
import { Suspense } from "react";

import { CatalogueBrowser } from "@/components/catalogue/CatalogueBrowser";
import { OffersBanner } from "@/components/home/OffersBanner";
import { siteConfig } from "@/config/site";
import { catalogueContent } from "@/content/catalogue";
import {
  getStorefrontCatalogue,
} from "@/lib/data/storefront";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse OM AYURVEDA HERBALS products across capsules, tablets, oils and roll-ons, syrups, and powders and blends. Add products to your cart to submit an order request.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    type: "website",
    locale: "en",
    url: "/products",
    siteName: siteConfig.name,
    title: `Products | ${siteConfig.name}`,
    description:
      "Browse OM AYURVEDA HERBALS products across capsules, tablets, oils and roll-ons, syrups, and powders and blends. Add products to your cart to submit an order request.",
    images: [
      {
        url: "/images/og/omayurveda-og.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Products | ${siteConfig.name}`,
    description:
      "Browse OM AYURVEDA HERBALS products across capsules, tablets, oils and roll-ons, syrups, and powders and blends. Add products to your cart to submit an order request.",
    images: ["/images/og/omayurveda-og.png"],
  },
};

export default async function ProductsPage() {
  const { hero } = catalogueContent;
  const catalogue = await getStorefrontCatalogue();

  return (
    <>
      <OffersBanner offers={catalogue.activeOffers} />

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
            <CatalogueBrowser
              categories={catalogue.categories}
              products={catalogue.products}
            />
          </Suspense>
        </div>
      </section>
    </>
  );
}
