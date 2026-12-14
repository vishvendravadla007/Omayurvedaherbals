import { ArrowUp, Clock3, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { footerNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import {
  getWhatsAppEnquiryLink,
  isWhatsAppConfigured,
} from "@/lib/whatsapp";

const year = new Date().getFullYear();

const contactRows = [
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.contact.phone.value,
    href: siteConfig.contact.phone.value
      ? `tel:${siteConfig.contact.phone.value.replace(/\s/g, "")}`
      : undefined,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.contact.email.value,
    href: siteConfig.contact.email.value
      ? `mailto:${siteConfig.contact.email.value}`
      : undefined,
  },
  {
    icon: MapPin,
    label: "Address",
    value: siteConfig.contact.address.value,
    href: siteConfig.contact.address.mapsUrl || undefined,
  },
  {
    icon: Clock3,
    label: "Hours",
    value: siteConfig.contact.hours.value,
    href: undefined,
  },
].filter((row) => Boolean(row.value));

export function Footer() {
  const whatsapp = getWhatsAppEnquiryLink({
    context: "your Ayurvedic and herbal products",
  });
  const whatsappConfigured = isWhatsAppConfigured();

  return (
    <footer
      data-site-footer
      className="border-t border-forest/15 bg-cream-deep text-ink"
    >
      <div className="container-site">
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_1fr] lg:gap-12 lg:py-14">
          <div className="space-y-4">
            <Logo tone="dark" size="md" />
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
              {siteConfig.tagline} Ayurvedic and herbal products presented in
              their original packaging with transparent pricing.
            </p>

            {siteConfig.social.length > 0 ? (
              <div className="flex flex-wrap items-center gap-4 pt-1">
                {siteConfig.social.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold uppercase tracking-label text-forest underline decoration-gold/60 underline-offset-4 transition-colors hover:text-forest-deep"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-8">
            <nav aria-label="Footer navigation">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-label text-gold-dark">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5">
                {footerNavigation.explore.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink/80 transition-colors hover:text-forest"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Policies">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-label text-gold-dark">
                Information
              </h2>
              <ul className="mt-4 space-y-2.5">
                {footerNavigation.policies.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink/80 transition-colors hover:text-forest"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-label text-gold-dark">
              Contact &amp; Enquiries
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ink/80">
              {contactRows.map((row) => {
                const Icon = row.icon;
                return (
                  <li key={row.label} className="flex items-start gap-2.5">
                    <Icon
                      className="mt-1 size-4 shrink-0 text-forest"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="sr-only">{row.label}: </span>
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.href.startsWith("http") ? "_blank" : undefined}
                          rel={
                            row.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="transition-colors hover:text-forest"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <span>{row.value}</span>
                      )}
                    </div>
                  </li>
                );
              })}

              {contactRows.length === 0 ? (
                <li className="text-sm leading-relaxed text-ink-muted">
                  Official phone, email, and address details are being confirmed.
                </li>
              ) : null}

              <li className="pt-1">
                <a
                  href={whatsapp.href}
                  target={whatsapp.external ? "_blank" : undefined}
                  rel={whatsapp.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 font-medium text-forest underline decoration-gold/60 underline-offset-4 transition-colors hover:text-forest-deep"
                >
                  <WhatsAppIcon className="size-4 shrink-0" />
                  <span>
                    {whatsappConfigured
                      ? "Enquire on WhatsApp"
                      : "Prepare a WhatsApp enquiry"}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-forest/15 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-forest transition-colors hover:text-forest-deep"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
