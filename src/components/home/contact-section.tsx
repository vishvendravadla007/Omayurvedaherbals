import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { fullAddress, mapsUrl, siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function ContactSection() {
  const enquiryHref = whatsappUrl(siteConfig.contact.defaultMessage);

  return (
    <section className="border-t border-line/60 bg-sage-light/45">
      <div className="container grid gap-10 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:py-24">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            Contact
          </p>
          <h2 className="mt-4 max-w-md font-display text-[2.15rem] font-medium leading-[1.08] tracking-[-0.025em] text-forest-deep sm:text-[2.7rem]">
            Questions before you choose?
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
            Ask about pack sizes, prices or the details printed on a label.
            Enquiries are handled directly by OM AYURVEDA HERBALS.
          </p>

          <div className="mt-7">
            <ButtonLink
              href={enquiryHref}
              external
              size="lg"
              ariaLabel="Enquire on WhatsApp"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Enquire on WhatsApp
            </ButtonLink>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a
              href={`tel:${siteConfig.contact.phoneHref}`}
              className="group rounded-2xl border border-line/70 bg-cream/70 p-4 transition-colors hover:border-forest/30 hover:bg-ivory"
            >
              <span className="flex items-center justify-between text-gold-ink">
                <Phone size={16} aria-hidden="true" />
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
              <span className="mt-3 block text-[9.5px] font-bold uppercase tracking-[0.14em] text-muted">
                Call
              </span>
              <span className="mt-1 block text-[13px] font-semibold text-forest-deep">
                {siteConfig.contact.phoneDisplay}
              </span>
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="group rounded-2xl border border-line/70 bg-cream/70 p-4 transition-colors hover:border-forest/30 hover:bg-ivory"
            >
              <span className="flex items-center justify-between text-gold-ink">
                <Mail size={16} aria-hidden="true" />
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
              <span className="mt-3 block text-[9.5px] font-bold uppercase tracking-[0.14em] text-muted">
                Email
              </span>
              <span className="mt-1 block break-all text-[13px] font-semibold text-forest-deep">
                {siteConfig.contact.email}
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="h-full rounded-3xl border border-line/70 bg-ivory p-6 sm:p-8">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-gold-ink">
              Visit or write
            </p>
            <h3 className="mt-3 font-display text-[1.8rem] font-medium leading-tight text-forest-deep">
              OM Ayurveda Herbals
            </h3>

            <div className="mt-5 flex gap-3 border-t border-line/70 pt-5">
              <MapPin
                size={17}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-gold-ink"
              />
              <address className="not-italic text-[13.5px] leading-relaxed text-muted">
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.city}, {siteConfig.address.state} —{" "}
                {siteConfig.address.postalCode}
                <br />
                {siteConfig.address.country}
              </address>
            </div>

            <div className="mt-5 border-t border-line/70 pt-5 text-[12px] leading-relaxed text-muted">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                Manufacturer
              </p>
              <p className="mt-2 text-forest-soft">
                {siteConfig.manufacturer.name}
              </p>
              <p className="mt-0.5">{siteConfig.manufacturer.address}</p>
              <p className="mt-1">
                Mfg. Lic. {siteConfig.manufacturer.licence}
              </p>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[12.5px] font-bold text-forest transition-colors hover:text-gold-ink"
            >
              Open the address in Maps
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <p className="mt-5 border-t border-line/70 pt-5 text-[10.5px] leading-relaxed text-muted">
              For a product-specific question, include the product name in your
              message so the team can respond accurately.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="container pb-16">
        <p className="text-[11px] leading-relaxed text-muted">
          Full address: {fullAddress}. This website does not process payments
          or store enquiry details.
        </p>
      </div>
    </section>
  );
}
