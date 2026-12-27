import type { Metadata } from "next";

import { GalleryMasonry } from "@/components/gallery/GalleryMasonry";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { getStorefrontCatalogue } from "@/lib/data/storefront";

export const metadata: Metadata = {
  title: "Product Gallery",
  description:
    "View front-of-pack product photos of OM AYURVEDA HERBALS capsules, tablets, oils, syrups, and herbal powders in their original retail packaging.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    type: "website",
    locale: "en",
    url: "/gallery",
    siteName: siteConfig.name,
    title: `Product Gallery | ${siteConfig.name}`,
    description:
      "View front-of-pack product photos of OM AYURVEDA HERBALS capsules, tablets, oils, syrups, and herbal powders in their original retail packaging.",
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
    title: `Product Gallery | ${siteConfig.name}`,
    description:
      "View front-of-pack product photos of OM AYURVEDA HERBALS capsules, tablets, oils, syrups, and herbal powders in their original retail packaging.",
    images: ["/images/og/omayurveda-og.png"],
  },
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
            All {products.length} OM AYURVEDA HERBALS products in their
            packaging. Select any item to view details or add it to your cart.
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
