import type { Metadata } from "next";

import { GalleryMasonry } from "@/components/gallery/GalleryMasonry";
import { ButtonLink } from "@/components/ui/Button";
import { getStorefrontCatalogue } from "@/lib/data/storefront";

export const metadata: Metadata = {
  title: "Product Gallery",
  description:
    "View original front-of-pack product photographs for OM AYURVEDA HERBALS formulations.",
};

export default async function GalleryPage() {
  const { products } = await getStorefrontCatalogue();

  return (
    <>
      <section className="border-b border-forest/10 bg-cream-deep py-10 sm:py-12">
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            Product Gallery
          </p>
          <h1 className="mt-1.5 max-w-2xl text-display-md text-forest-deep">
            Our Packaging Gallery
          </h1>
          <p className="mt-2.5 max-w-xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            All eleven OM AYURVEDA HERBALS products photographed in their
            original packaging. Select any item to view details or order on
            WhatsApp.
          </p>
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="bg-cream py-section">
        <div className="container-site">
          <h2 id="gallery-heading" className="sr-only">
            Product gallery
          </h2>
          <GalleryMasonry products={products} />

          <div className="mt-8 border-t border-forest/10 pt-6">
            <ButtonLink href="/products" variant="forest" size="md" showArrow>
              Browse Full Catalogue
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
