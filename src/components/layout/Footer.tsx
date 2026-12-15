import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { footerNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import type { StorefrontBusinessSettings } from "@/lib/data/storefront";
import { getWhatsAppEnquiryLink } from "@/lib/whatsapp";

const year = new Date().getFullYear();

export function Footer({
  settings,
}: {
  settings?: StorefrontBusinessSettings;
}) {
  const businessName = settings?.businessName ?? siteConfig.name;
  const logoUrl = settings?.logoUrl ?? siteConfig.brand.logo.src;
  const phoneDisplay = settings?.phoneDisplay ?? siteConfig.contact.phone.display;
  const phoneHref = settings?.phoneHref ?? siteConfig.contact.phone.href;
  const email = settings?.email ?? siteConfig.contact.email.display;
  const emailHref = settings?.emailHref ?? siteConfig.contact.email.href;
  const addressLines =
    settings?.addressLines ?? siteConfig.contact.address.lines;
  const mapsUrl = settings?.mapsUrl ?? siteConfig.contact.address.mapsUrl;
  const socialLinks = settings?.socialLinks ?? siteConfig.social;

  const whatsapp = getWhatsAppEnquiryLink({
    context: "your Ayurvedic and herbal products",
    whatsappNumber: settings?.whatsappNumber,
    businessName,
  });

  return (
    <footer
      data-site-footer
      className="border-t border-forest/15 bg-cream-deep text-ink"
    >
      <div className="container-site">
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_1.1fr] lg:gap-12">
          <div className="space-y-3.5">
            <Logo tone="dark" size="md" src={logoUrl} alt={businessName} />
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
              {siteConfig.tagline}. Presented in original packaging with clear
              pricing and direct WhatsApp ordering.
            </p>
            {socialLinks.length > 0 ? (
              <div className="flex flex-wrap gap-3 pt-1">
                {socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-forest-deep"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            ) : null}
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
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors hover:text-forest"
                >
                  {addressLines.map((line, index) => (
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
                  href={phoneHref}
                  className="transition-colors hover:text-forest"
                >
                  {phoneDisplay}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail
                  className="size-4 shrink-0 text-forest"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <a
                  href={emailHref}
                  className="transition-colors hover:text-forest"
                >
                  {email}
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
            © {year} {businessName}. All rights reserved.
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
