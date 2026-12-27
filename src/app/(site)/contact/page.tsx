import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import {
  getStorefrontBusinessSettings,
  getStorefrontCatalogue,
} from "@/lib/data/storefront";

export const metadata: Metadata = {
  title: {
    absolute: "Contact OM AYURVEDA HERBALS | Nizamabad, Telangana",
  },
  description:
    "Contact OM AYURVEDA HERBALS at +91 98488 78029 or omayurvedah@gmail.com. Visit Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana - 503002, or send an enquiry online.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: "en",
    url: "/contact",
    siteName: siteConfig.name,
    title: "Contact OM AYURVEDA HERBALS | Nizamabad, Telangana",
    description:
      "Contact OM AYURVEDA HERBALS at +91 98488 78029 or omayurvedah@gmail.com. Visit Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana - 503002, or send an enquiry online.",
    images: [
      {
        url: "/images/og/omayurveda-og.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact OM AYURVEDA HERBALS | Nizamabad, Telangana",
    description:
      "Contact OM AYURVEDA HERBALS at +91 98488 78029 or omayurvedah@gmail.com. Visit Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana - 503002, or send an enquiry online.",
    images: ["/images/og/omayurveda-og.png"],
  },
};

export default async function ContactPage() {
  const [settings, catalogue] = await Promise.all([
    getStorefrontBusinessSettings(),
    getStorefrontCatalogue(),
  ]);

  return (
    <>
      <section className="border-b border-forest/10 bg-cream-deep py-10 sm:py-12">
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            Contact Us
          </p>
          <h1 className="mt-1.5 max-w-2xl text-display-md text-forest-deep">
            Get in Touch with {settings.businessName}
          </h1>
          <p className="mt-2.5 max-w-xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            Reach us directly by phone, email, or the enquiry form below for
            product orders, pricing, and packaging details.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="contact-form-heading"
        className="bg-cream py-section"
      >
        <div className="container-site grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
          <div className="space-y-5">
            <div className="rounded-lg border border-forest/12 bg-white p-6">
              <h2
                id="contact-form-heading"
                className="font-display text-2xl text-forest-deep"
              >
                {settings.businessName}
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Call, email, or visit our office for product enquiries.
              </p>

              <ul className="mt-5 divide-y divide-forest/10 border-t border-forest/10">
                <li className="flex items-start gap-3 py-3.5">
                  <Phone
                    className="mt-0.5 size-4 shrink-0 text-forest"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Phone
                    </p>
                    <a
                      href={settings.phoneHref}
                      className="mt-0.5 block text-sm font-medium text-forest-deep hover:text-forest hover:underline"
                    >
                      {settings.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3 py-3.5">
                  <Mail
                    className="mt-0.5 size-4 shrink-0 text-forest"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Email
                    </p>
                    <a
                      href={settings.emailHref}
                      className="mt-0.5 block text-sm font-medium text-forest-deep hover:text-forest hover:underline"
                    >
                      {settings.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3 py-3.5">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-forest"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Business Address
                    </p>
                    <address className="mt-0.5 not-italic text-sm leading-relaxed text-ink">
                      {settings.addressLines.map((line, index) => (
                        <span key={index} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={settings.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-forest-deep"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-5 border-t border-forest/10 pt-5">
                <ButtonLink
                  href={settings.phoneHref}
                  variant="forest"
                  size="lg"
                  className="w-full"
                  icon={<Phone className="size-4" aria-hidden="true" />}
                >
                  Call {settings.phoneDisplay}
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-forest/12 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl text-forest-deep">
              Send an Enquiry
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Fill in your details below and our team will respond by phone or
              email.
            </p>
            <div className="mt-6">
              <ContactForm
                products={catalogue.products}
                phoneDisplay={settings.phoneDisplay}
                emailDisplay={settings.email}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
