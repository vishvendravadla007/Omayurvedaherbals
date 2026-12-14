import Image from "next/image";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { formatPrice, getStudyBySlug } from "@/content/catalogue";
import { homeContent } from "@/content/home";
import { getWhatsAppEnquiryLink } from "@/lib/whatsapp";

export function HomeHero() {
  const { hero } = homeContent;
  const featured = getStudyBySlug("ashwagandha-capsules");
  const whatsapp = getWhatsAppEnquiryLink({
    context: "your Ayurvedic and herbal products",
  });

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-cream py-12 sm:py-16 lg:py-20"
    >
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="max-w-xl">
          <SectionLabel>{hero.eyebrow}</SectionLabel>

          <h1
            id="hero-heading"
            className="mt-4 text-display-md text-forest-deep"
          >
            {hero.headline.lead}{" "}
            <span className="block font-accent-italic text-forest">
              {hero.headline.accent}
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
            {hero.subheading}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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
              variant="outline"
              size="lg"
              icon={<WhatsAppIcon className="size-4" />}
            >
              WhatsApp Enquiry
            </ButtonLink>
          </div>
        </div>

        {featured ? (
          <div className="mx-auto w-full max-w-md lg:mr-0">
            <div className="overflow-hidden rounded-2xl border border-forest/12 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(53,91,67,0.3)] sm:p-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-sage-light p-6">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 420px, 90vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-forest/10 pt-3.5">
                <div>
                  <p className="text-xs font-medium text-gold-dark">
                    Featured Product
                  </p>
                  <p className="mt-0.5 font-display text-lg text-forest-deep">
                    {featured.name}
                  </p>
                </div>
                <p className="font-display text-lg font-medium text-forest">
                  {formatPrice(featured.price)}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
