import type { Metadata } from "next";

import { GalleryMasonry } from "@/components/gallery/GalleryMasonry";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { catalogueContent } from "@/content/catalogue";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "The Omayurveda Herbals gallery — eleven product studies photographed in their original front-of-pack packaging.",
};

export default function GalleryPage() {
  const { studies } = catalogueContent;

  return (
    <>
      <section className="border-b border-forest/10 bg-cream-deep py-12 sm:py-16">
        <div className="container-site">
          <SectionLabel>Gallery</SectionLabel>
          <h1 className="mt-3 max-w-2xl text-display-md text-forest-deep">
            The collection,{" "}
            <span className="font-accent-italic text-forest">up close.</span>
          </h1>
          <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            Eleven products, each photographed in its original front-of-pack
            packaging. Select any item to view its details and pricing.
          </p>
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="bg-cream py-section">
        <div className="container-site">
          <h2 id="gallery-heading" className="sr-only">
            Product gallery
          </h2>
          <GalleryMasonry studies={studies} />

          <div className="mt-10 flex flex-col gap-4 border-t border-forest/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <ButtonLink href="/products" variant="forest" size="md" showArrow>
              View All Products
            </ButtonLink>
            <p className="max-w-md text-xs leading-relaxed text-ink-muted">
              Prices are shown as supplied. Contact the team for current
              ingredient, direction, and pack-size details.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
