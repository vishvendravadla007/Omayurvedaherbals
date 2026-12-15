import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { homeContent } from "@/content/home";
import type { StorefrontBusinessSettings } from "@/lib/data/storefront";

export function ContactCtaSection({
  settings,
}: {
  settings?: StorefrontBusinessSettings;
}) {
  const { cta } = homeContent;
  const businessName = settings?.businessName ?? siteConfig.name;
  const address = settings?.address ?? siteConfig.contact.address.display;
  const phoneDisplay = settings?.phoneDisplay ?? siteConfig.contact.phone.display;
  const phoneHref = settings?.phoneHref ?? siteConfig.contact.phone.href;
  const email = settings?.email ?? siteConfig.contact.email.display;
  const emailHref = settings?.emailHref ?? siteConfig.contact.email.href;

  return (
    <section
      aria-labelledby="home-cta-heading"
      className="bg-cream py-section"
    >
      <div className="container-site">
        <div className="rounded-xl border border-forest/15 bg-white p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                {cta.eyebrow}
              </p>
              <h2
                id="home-cta-heading"
                className="mt-1.5 text-display-sm text-forest-deep"
              >
                {cta.title}
              </h2>
              <p className="mt-2.5 max-w-xl text-[0.9375rem] leading-relaxed text-ink-muted">
                {cta.body}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <WhatsAppButton
                  label="Order on WhatsApp"
                  context="your Ayurvedic and herbal products"
                  whatsappNumber={settings?.whatsappNumber}
                  businessName={businessName}
                  variant="forest"
                  size="lg"
                />
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-forest/30 bg-white px-6 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-cream-deep"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="space-y-3.5 rounded-lg border border-forest/10 bg-cream p-5 text-sm">
              <p className="font-display text-base font-medium text-forest-deep">
                {businessName}
              </p>
              <p className="flex items-start gap-2.5 text-ink-muted">
                <MapPin className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                <span>{address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-forest" aria-hidden="true" />
                <a
                  href={phoneHref}
                  className="font-medium text-forest-deep hover:text-forest"
                >
                  {phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-forest" aria-hidden="true" />
                <a
                  href={emailHref}
                  className="font-medium text-forest-deep hover:text-forest"
                >
                  {email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
