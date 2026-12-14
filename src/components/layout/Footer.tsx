import {
  ArrowUp,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";

import { BotanicalBranch, LeafGlyph } from "@/components/brand/Botanical";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { footerNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import {
  getWhatsAppEnquiryLink,
  isWhatsAppConfigured,
} from "@/lib/whatsapp";

const year = new Date().getFullYear();

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M13.6 21v-7.1h2.4l.36-2.8H13.6V9.3c0-.81.22-1.36 1.39-1.36h1.48V5.43a19.9 19.9 0 0 0-2.16-.11c-2.14 0-3.6 1.3-3.6 3.7v2.08H8.3v2.8h2.41V21h2.89Z" />
    </svg>
  );
}

const contactRows = [
  {
    icon: Phone,
    label: "Telephone",
    value: siteConfig.contact.phone.display,
    href: siteConfig.contact.phone.value
      ? `tel:${siteConfig.contact.phone.value.replace(/\s/g, "")}`
      : undefined,
    configured: Boolean(siteConfig.contact.phone.value),
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.contact.email.display,
    href: siteConfig.contact.email.value
      ? `mailto:${siteConfig.contact.email.value}`
      : undefined,
    configured: Boolean(siteConfig.contact.email.value),
  },
  {
    icon: MapPin,
    label: "Address",
    value: siteConfig.contact.address.display,
    href: siteConfig.contact.address.mapsUrl || undefined,
    configured: Boolean(siteConfig.contact.address.value),
  },
  {
    icon: Clock3,
    label: "Hours",
    value: siteConfig.contact.hours.display,
    href: undefined,
    configured: Boolean(siteConfig.contact.hours.value),
  },
];

export function Footer() {
  const whatsapp = getWhatsAppEnquiryLink({
    context: "your Ayurvedic and herbal products",
  });
  const whatsappConfigured = isWhatsAppConfigured();

  return (
    <footer
      data-site-footer
      className="relative overflow-hidden bg-forest-deep text-cream"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 top-0 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.14),transparent_68%)]" />
        <div className="absolute -right-12 top-12 h-[34rem] w-64 text-cream opacity-[0.06]">
          <BotanicalBranch className="h-full w-full" />
        </div>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </div>

      <div className="container-site relative">
        <div className="grid gap-10 border-b border-cream/10 py-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16 lg:py-20">
          <div>
            <SectionLabel tone="light">Begin a conversation</SectionLabel>
            <h2 className="mt-6 max-w-2xl text-display-xs text-cream sm:text-display-sm">
              Nature’s Wisdom.
              <br />
              <span className="font-accent-italic text-gold-light">
                Your Everyday Wellness.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/70">
              Questions about the collection? Speak with the Omayurveda Herbals
              team about products, prices and availability.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <WhatsAppButton
              label="WhatsApp Enquiry"
              variant="gold"
              size="lg"
              context="your Ayurvedic and herbal products"
            />
            <ButtonLink
              href="/contact"
              variant="outlineLight"
              size="lg"
            >
              Contact Us
            </ButtonLink>
          </div>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr] lg:gap-16">
          <div>
            <Logo tone="light" size="lg" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/70">
              Ayurvedic and herbal products for everyday wellness, presented
              with clarity and care. Explore the Omayurveda Herbals collection.
            </p>
            <p className="mt-6 text-[0.5625rem] font-semibold uppercase tracking-[0.24em] text-gold-light/80">
              Ayurvedic &amp; Herbal Wellness
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {[InstagramGlyph, FacebookGlyph].map((Icon, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-full border border-cream/20 text-cream/65"
                >
                  <Icon className="size-3.5" />
                </span>
              ))}
              <span className="text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-cream/65">
                Social profiles being confirmed
              </span>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="eyebrow text-cream/55">Explore</h3>
            <ul className="mt-5 space-y-3">
              {footerNavigation.explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[0.8125rem] text-cream/70 transition-colors duration-300 hover:text-gold-light"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-gold transition-all duration-500 ease-silk group-hover:w-3"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow text-cream/55">Enquiries</h3>
            <ul className="mt-5 space-y-4">
              {contactRows.filter((row) => row.configured).map((row) => {
                const Icon = row.icon;
                const content = (
                  <span className="flex items-start gap-3">
                    <Icon
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0 text-gold/90"
                      strokeWidth={1.4}
                    />
                    <span>
                      <span className="block text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-cream/60">
                        {row.label}
                      </span>
                      <span
                        className={
                          row.href
                            ? "text-[0.8125rem] text-cream/80"
                            : "text-[0.8125rem] text-cream/65"
                        }
                      >
                        {row.value}
                      </span>
                    </span>
                  </span>
                );

                return (
                  <li key={row.label}>
                    {row.href ? (
                      <a
                        href={row.href}
                        className="transition-colors duration-300 hover:text-gold-light"
                        target={
                          row.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          row.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </li>
                );
              })}
              {contactRows.every((row) => !row.configured) ? (
                <li>
                  <Link
                    href="/contact"
                    className="flex items-start gap-3 text-[0.8125rem] text-cream/75 transition-colors duration-300 hover:text-gold-light"
                  >
                    <LeafGlyph className="mt-0.5 size-3.5 shrink-0 text-gold/90" />
                    <span>
                      <span className="block text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-cream/60">
                        Phone, email &amp; address
                      </span>
                      <span>Official details being confirmed</span>
                    </span>
                  </Link>
                </li>
              ) : null}
              <li>
                {whatsappConfigured ? (
                  <a
                    href={whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-[0.8125rem] text-cream/75 transition-colors duration-300 hover:text-gold-light"
                  >
                    <WhatsAppIcon className="mt-0.5 size-3.5 shrink-0 text-gold/90" />
                    <span>
                      <span className="block text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-cream/60">
                        WhatsApp
                      </span>
                      <span>Enquire on WhatsApp</span>
                    </span>
                  </a>
                ) : (
                  <span className="flex items-start gap-3 text-cream/60">
                    <WhatsAppIcon className="mt-0.5 size-3.5 shrink-0 text-gold/90" />
                    <span>
                      <span className="block text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-cream/60">
                        WhatsApp
                      </span>
                      <span className="text-[0.8125rem]">
                        Number being confirmed
                      </span>
                    </span>
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="select-none overflow-hidden border-t border-cream/10 pt-5"
        >
          <p className="font-display text-[clamp(3.2rem,11vw,10rem)] leading-[0.78] tracking-[-0.055em] text-cream/15">
            OMAYURVEDA
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-cream/10 py-7 text-[0.625rem] text-cream/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="max-w-sm leading-relaxed md:text-center">
            Contact details will be published once confirmed.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy"
              className="text-cream/65 transition-colors duration-300 hover:text-gold-light"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-cream/65 transition-colors duration-300 hover:text-gold-light"
            >
              Terms
            </Link>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 text-cream/60 transition-colors duration-300 hover:text-gold-light"
            >
              Back to top
              <ArrowUp
                aria-hidden="true"
                className="size-3 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
