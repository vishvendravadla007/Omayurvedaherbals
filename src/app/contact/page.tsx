import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/contact/enquiry-form";
import { PageHero } from "@/components/ui/page-hero";
import { fullAddress, mapsUrl, siteConfig } from "@/config/site";
import { products } from "@/data/products";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact OM AYURVEDA HERBALS in Nizamabad by WhatsApp, phone or email for product and pack enquiries.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to OM AYURVEDA HERBALS"
        description="Ask about a product, a pack size or the details printed on a label. WhatsApp is the quickest route; phone and email are also available."
      />

      <section className="bg-cream">
        <div className="container grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Direct channels
            </p>
            <h2 className="mt-4 max-w-md font-display text-[2rem] font-medium leading-[1.12] tracking-[-0.02em] text-forest-deep">
              A direct line to the business
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
              Enquiries are handled by the business directly. There is no
              account, cart or payment step on this website.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={whatsappUrl(siteConfig.contact.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-line/70 bg-ivory p-4 transition-colors hover:border-forest/30 sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                  <MessageCircle size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                    WhatsApp
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-forest-deep">
                    {siteConfig.contact.whatsappDisplay}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] text-muted">
                    Send a product enquiry with the pack name included.
                  </span>
                </span>
              </a>

              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="group flex items-start gap-4 rounded-2xl border border-line/70 bg-ivory p-4 transition-colors hover:border-forest/30 sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                    Phone
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-forest-deep">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] text-muted">
                    Call the business directly.
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group flex items-start gap-4 rounded-2xl border border-line/70 bg-ivory p-4 transition-colors hover:border-forest/30 sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-sm font-semibold text-forest-deep">
                    {siteConfig.contact.email}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] text-muted">
                    Write with your product question.
                  </span>
                </span>
              </a>
            </div>

            <div className="mt-8 rounded-2xl border border-line/70 bg-cream-deep/40 p-5">
              <p className="flex items-center gap-2 text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                <MapPin size={13} aria-hidden="true" />
                Address
              </p>
              <address className="mt-2 not-italic text-[13px] leading-relaxed text-muted">
                {fullAddress}
              </address>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-[12px] font-bold text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          <div>
            <div className="rounded-3xl border border-line/70 bg-ivory p-6 sm:p-8">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                Send an enquiry
              </p>
              <h2 className="mt-2 font-display text-[1.8rem] font-medium leading-tight text-forest-deep">
                Prepare a WhatsApp message
              </h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                Add your details and choose a product if relevant. The button
                opens WhatsApp with the message filled in — you can review it
                before sending.
              </p>
              <div className="mt-6">
                <EnquiryForm products={products} />
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-line/70 bg-cream-deep/40 p-5 text-[11px] leading-relaxed text-muted">
              <p className="font-semibold text-forest-soft">Manufacturer</p>
              <p className="mt-1">
                {siteConfig.manufacturer.name}, {siteConfig.manufacturer.address}.
                Mfg. Lic. {siteConfig.manufacturer.licence}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
