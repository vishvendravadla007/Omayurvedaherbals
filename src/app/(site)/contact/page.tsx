import type { Metadata } from "next";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/ContactForm";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";
import {
  buildWhatsAppMessage,
  isWhatsAppConfigured,
} from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Omayurveda Herbals | Enquiries",
  },
  description:
    "Contact Omayurveda Herbals about products, prices and availability. Phone, email and WhatsApp details will be published once confirmed.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const whatsappConfigured = isWhatsAppConfigured();
  const preparedMessage = buildWhatsAppMessage({
    context: "your Ayurvedic and herbal products",
  });

  const infoRows = [
    {
      icon: Phone,
      label: "Phone",
      value: siteConfig.contact.phone.value || siteConfig.contact.phone.display,
      href: siteConfig.contact.phone.value
        ? `tel:${siteConfig.contact.phone.value.replace(/\s/g, "")}`
        : undefined,
    },
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.contact.email.value || siteConfig.contact.email.display,
      href: siteConfig.contact.email.value
        ? `mailto:${siteConfig.contact.email.value}`
        : undefined,
    },
    {
      icon: MapPin,
      label: "Address",
      value:
        siteConfig.contact.address.value || siteConfig.contact.address.display,
      href: siteConfig.contact.address.mapsUrl || undefined,
    },
    {
      icon: Clock3,
      label: "Hours",
      value: siteConfig.contact.hours.value || siteConfig.contact.hours.display,
      href: undefined,
    },
  ];

  return (
    <>
      <section className="border-b border-forest/10 bg-cream-deep py-12 sm:py-16">
        <div className="container-site">
          <SectionLabel>Contact Us</SectionLabel>
          <h1 className="mt-3 max-w-2xl text-display-md text-forest-deep">
            Begin a{" "}
            <span className="font-accent-italic text-forest">
              conversation.
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            Have a question about our products, prices, or availability? Prepare
            an enquiry below or reach us directly on WhatsApp.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="contact-form-heading"
        className="bg-cream py-section"
      >
        <div className="container-site grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
          <div className="space-y-6">
            <div>
              <h2
                id="contact-form-heading"
                className="text-display-xs text-forest-deep"
              >
                Direct Enquiries
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {whatsappConfigured
                  ? "Use WhatsApp for product questions and availability checks, or prepare a message using the form."
                  : "Official phone, email, and address details are being confirmed. Meanwhile, prepare your enquiry with the form."}
              </p>
            </div>

            <div className="rounded-2xl border border-forest/12 bg-white p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                  <MessageCircle className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-label text-gold-dark">
                    WhatsApp
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    “{preparedMessage}”
                  </p>
                  <div className="mt-4">
                    <WhatsAppButton
                      context="your Ayurvedic and herbal products"
                      variant="forest"
                      size="md"
                    />
                  </div>
                </div>
              </div>
            </div>

            <ul className="divide-y divide-forest/12 rounded-2xl border border-forest/12 bg-white px-6">
              {infoRows.map((row) => {
                const Icon = row.icon;
                return (
                  <li key={row.label} className="flex items-start gap-3.5 py-4">
                    <Icon
                      className="mt-0.5 size-4 shrink-0 text-forest"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-label text-ink-muted">
                        {row.label}
                      </p>
                      {row.href ? (
                        <a
                          href={row.href}
                          target={
                            row.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            row.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="mt-0.5 block text-sm font-medium text-forest-deep underline decoration-gold/50 underline-offset-4 hover:text-forest"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm text-ink">{row.value}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-forest/12 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl text-forest-deep">
              Send an enquiry
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Fill in your details below to compose a clear product enquiry.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
