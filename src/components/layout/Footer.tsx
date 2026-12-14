import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { footerNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getWhatsAppEnquiryLink } from "@/lib/whatsapp";

const year = new Date().getFullYear();

export function Footer() {
  const whatsapp = getWhatsAppEnquiryLink({
    context: "your Ayurvedic and herbal products",
  });

  return (
    <footer
      data-site-footer
      className="border-t border-forest/15 bg-cream-deep text-ink"
    >
      <div className="container-site">
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_1.1fr] lg:gap-12">
          <div className="space-y-3.5">
            <Logo tone="dark" size="md" />
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
              {siteConfig.tagline}. Presented in original packaging with clear
              pricing and direct WhatsApp ordering.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <nav aria-label="Footer navigation">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-forest">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5">
                {footerNavigation.explore.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink/85 transition-colors hover:text-forest"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Policies">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-forest">
                Policies
              </h2>
              <ul className="mt-4 space-y-2.5">
                {footerNavigation.policies.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink/85 transition-colors hover:text-forest"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-forest">
              Contact Us
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ink/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-forest"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors hover:text-forest"
                >
                  {siteConfig.contact.address.lines.map((line, index) => (
                    <span key={index} className="block">
                      {line}
                    </span>
                  ))}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone
                  className="size-4 shrink-0 text-forest"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.phone.href}
                  className="transition-colors hover:text-forest"
                >
                  {siteConfig.contact.phone.display}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail
                  className="size-4 shrink-0 text-forest"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.email.href}
                  className="transition-colors hover:text-forest"
                >
                  {siteConfig.contact.email.display}
                </a>
              </li>

              <li className="pt-1">
                <a
                  href={whatsapp.href}
                  target={whatsapp.external ? "_blank" : undefined}
                  rel={whatsapp.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 font-medium text-forest underline decoration-gold underline-offset-4 transition-colors hover:text-forest-deep"
                >
                  <WhatsAppIcon className="size-4 shrink-0" />
                  <span>Order or Enquire on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-forest/15 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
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
