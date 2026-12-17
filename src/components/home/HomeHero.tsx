import Image from "next/image";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ButtonLink } from "@/components/ui/Button";
import { getProductBySlug, type CatalogueProduct } from "@/content/catalogue";
import { homeContent } from "@/content/home";
import type { HomepageCmsContent } from "@/lib/data/admin";
import type { StorefrontBusinessSettings } from "@/lib/data/storefront";
import { getWhatsAppEnquiryLink } from "@/lib/whatsapp";

/**
 * Seed/default hero image values mean "use the three-pack arch collage".
 * The legacy flat path is kept so existing Supabase content keeps rendering
 * the collage until it is edited in the admin portal.
 */
const DEFAULT_HERO_IMAGE_URLS = new Set([
  "/images/products/ashwagandha-capsules.webp",
  "/images/products/ashwagandha/packshot.webp",
]);

/**
 * Commercial storefront hero: left value proposition + direct WhatsApp trigger,
 * right botanical green arch framing real OM AYURVEDA HERBALS packshots.
 */
export function HomeHero({
  homepage,
  products,
  settings,
}: {
  homepage?: HomepageCmsContent;
  products?: CatalogueProduct[];
  settings?: StorefrontBusinessSettings;
}) {
  const { hero } = homeContent;
  const centerProduct = getProductBySlug("ashwagandha-capsules", products);
  const leftProduct = getProductBySlug("ortho-gen-relax-oil", products);
  const rightProduct = getProductBySlug("b-safe-syrup", products);

  const eyebrow = homepage?.eyebrow || hero.eyebrow;
  const headline = homepage?.headline || hero.headline;
  const subheading = homepage?.supportingDescription || hero.subheading;
  const customHeroImage =
    homepage?.heroImageUrl &&
    !DEFAULT_HERO_IMAGE_URLS.has(homepage.heroImageUrl)
      ? { src: homepage.heroImageUrl, alt: homepage.heroImageAlt || headline }
      : null;

  const whatsapp = getWhatsAppEnquiryLink({
    context: "your Ayurvedic and herbal products",
    whatsappNumber: settings?.whatsappNumber,
    businessName: settings?.businessName,
  });

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-forest/10 bg-cream py-10 sm:py-14 lg:py-16"
    >
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest">
            {eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 text-display-md text-forest-deep"
          >
            {headline}
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
            {subheading}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink
              href={hero.primaryCta.href}
              variant="forest"
              size="lg"
              showArrow
            >
              {hero.primaryCta.label}
            </ButtonLink>

            <ButtonLink
              href={whatsapp.href}
              external={whatsapp.external}
              variant="whatsapp"
              size="lg"
              icon={<WhatsAppIcon className="size-4" />}
            >
              {hero.secondaryCtaLabel}
            </ButtonLink>
          </div>
        </div>

        <div className="mx-auto w-full max-w-lg lg:mr-0">
          <div className="relative overflow-hidden rounded-xl border border-forest/12 bg-white px-3 pb-0 pt-6 sm:px-8 sm:pt-10">
            <div
              aria-hidden="true"
              className="mx-auto h-48 w-full max-w-md rounded-t-full bg-forest sm:h-72"
            />

            {customHeroImage ? (
              <div className="relative z-10 -mt-44 flex items-end justify-center pb-5 sm:-mt-64 sm:pb-8">
                <div className="relative h-48 w-52 sm:h-64 sm:w-72">
                  <Image
                    src={customHeroImage.src}
                    alt={customHeroImage.alt}
                    fill
                    priority
                    sizes="320px"
                    className="object-contain object-bottom drop-shadow-lg"
                  />
                </div>
              </div>
            ) : (
              <div className="relative z-10 -mt-40 flex items-end justify-center gap-1.5 pb-5 sm:-mt-64 sm:gap-4 sm:pb-8">
                {leftProduct ? (
                  <div className="relative h-32 w-20 shrink-0 sm:h-48 sm:w-28">
                    <Image
                      src={leftProduct.image.src}
                      alt={leftProduct.image.alt}
                      fill
                      priority
                      sizes="120px"
                      className="object-contain object-bottom drop-shadow-md"
                    />
                  </div>
                ) : null}

                {centerProduct ? (
                  <div className="relative h-44 w-28 shrink-0 sm:h-64 sm:w-40">
                    <Image
                      src={centerProduct.image.src}
                      alt={centerProduct.image.alt}
                      fill
                      priority
                      sizes="180px"
                      className="object-contain object-bottom drop-shadow-lg"
                    />
                  </div>
                ) : null}

                {rightProduct ? (
                  <div className="relative h-36 w-20 shrink-0 sm:h-52 sm:w-28">
                    <Image
                      src={rightProduct.image.src}
                      alt={rightProduct.image.alt}
                      fill
                      priority
                      sizes="120px"
                      className="object-contain object-bottom drop-shadow-md"
                    />
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
