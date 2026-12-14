import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button";
import { categories } from "@/data/categories";
import { fullAddress, mapsUrl, siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const enquiryHref = whatsappUrl(siteConfig.contact.defaultMessage);

  return (
    <footer className="border-t border-line/70 bg-cream-deep/70">
      <div className="container pt-14 pb-24 lg:pt-16 lg:pb-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1.15fr] lg:gap-12">
          <div>
            <span className="inline-flex rounded-2xl bg-white p-3 ring-1 ring-line/70">
              <Image
                src="/images/brand/logo.png"
                alt="OM Ayurveda Herbals logo"
                width={180}
                height={200}
                className="h-auto w-[150px]"
              />
            </span>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              A Nizamabad-based Ayurvedic range of capsules, granules, oils,
              roll-ons, syrups, powders and herbal tea. Pack information is
              presented as printed on each label.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span
                role="img"
                aria-label="Instagram (link to be added)"
                title="Instagram profile link to be added"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 text-forest-soft"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.2"
                    cy="6.8"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </span>
              <span
                role="img"
                aria-label="Facebook (link to be added)"
                title="Facebook profile link to be added"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 text-forest-soft"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-7h2.4l.4-2.8h-2.8V9.4c0-.8.2-1.4 1.4-1.4h1.5V5.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.7v2.1H8v2.8h2.5v7h3z" />
                </svg>
              </span>
              <span className="ml-1 text-[10px] uppercase tracking-[0.14em] text-muted">
                Profiles coming soon
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-label text-gold-ink">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-forest-soft transition-colors hover:text-forest-deep"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-label text-gold-ink">
              Collections
            </h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products?category=${category.slug}`}
                    className="text-sm text-forest-soft transition-colors hover:text-forest-deep"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-label text-gold-ink">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 transition-colors hover:text-forest-deep"
                >
                  <MapPin
                    size={15}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-gold-ink"
                  />
                  <span>{fullAddress}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-forest-deep"
                >
                  <Phone
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-gold-ink"
                  />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2.5 break-all transition-colors hover:text-forest-deep"
                >
                  <Mail
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-gold-ink"
                  />
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
            <ButtonLink
              href={enquiryHref}
              external
              variant="secondary"
              size="sm"
              className="mt-5"
              ariaLabel="Enquire on WhatsApp"
            >
              <MessageCircle size={14} aria-hidden="true" />
              Enquire on WhatsApp
            </ButtonLink>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-line/70 bg-cream/60 px-4 py-3 text-[11.5px] leading-relaxed text-muted">
          Product information on this website is transcribed from packaging
          and is provided for general information only. It is not a substitute
          for advice from a qualified medical practitioner. Claims, prices and
          pack details should be confirmed before purchase.
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-line/70 pt-6 text-[11.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {siteConfig.policies.map((policy) => (
              <li key={policy.href}>
                <Link
                  href={policy.href}
                  className="transition-colors hover:text-forest-deep"
                >
                  {policy.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="transition-colors hover:text-forest-deep"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
