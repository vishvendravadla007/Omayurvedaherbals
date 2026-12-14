import Link from "next/link";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";

export function AboutQuality() {
  return (
    <section aria-labelledby="quality-heading" className="bg-cream py-section">
      <div className="container-site">
        <div className="grid gap-8 rounded-xl border border-forest/12 bg-white p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
              Visit or Contact Us
            </p>
            <h2
              id="quality-heading"
              className="mt-1.5 text-display-xs text-forest-deep"
            >
              Reach OM AYURVEDA HERBALS Directly
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              For product orders, pack specifications, or bulk enquiries, reach
              our team in Nizamabad directly via WhatsApp, phone, or email.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton
                label="Order on WhatsApp"
                context="your Ayurvedic and herbal products"
                variant="forest"
                size="md"
              />
              <Link
                href="/products"
                className="inline-flex min-h-10 items-center justify-center rounded-md border border-forest/30 bg-white px-5 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-cream-deep"
              >
                Browse Products
              </Link>
            </div>
          </div>

          <div className="space-y-2.5 rounded-lg border border-forest/10 bg-cream p-5 text-sm text-ink">
            <p className="font-display text-base font-medium text-forest-deep">
              {siteConfig.name}
            </p>
            <p className="text-ink-muted">{siteConfig.contact.address.display}</p>
            <p>
              Phone:{" "}
              <a
                href={siteConfig.contact.phone.href}
                className="font-medium text-forest hover:underline"
              >
                {siteConfig.contact.phone.display}
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href={siteConfig.contact.email.href}
                className="font-medium text-forest hover:underline"
              >
                {siteConfig.contact.email.display}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
