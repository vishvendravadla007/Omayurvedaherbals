import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { homeContent } from "@/content/home";

export function ContactCtaSection() {
  const { cta } = homeContent;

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
                {siteConfig.name}
              </p>
              <p className="flex items-start gap-2.5 text-ink-muted">
                <MapPin className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                <span>{siteConfig.contact.address.display}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-forest" aria-hidden="true" />
                <a
                  href={siteConfig.contact.phone.href}
                  className="font-medium text-forest-deep hover:text-forest"
                >
                  {siteConfig.contact.phone.display}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-forest" aria-hidden="true" />
                <a
                  href={siteConfig.contact.email.href}
                  className="font-medium text-forest-deep hover:text-forest"
                >
                  {siteConfig.contact.email.display}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
