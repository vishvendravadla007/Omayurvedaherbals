import type { Metadata } from "next";
import {
  BadgeIndianRupee,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { BotanicalBranch, LeafGlyph } from "@/components/brand/Botanical";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  buildWhatsAppMessage,
  getWhatsAppEnquiryLink,
  isWhatsAppConfigured,
} from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Omayurveda Herbals | Enquiries",
  },
  description:
    "Contact Omayurveda Herbals about products, prices and availability. Phone, email and WhatsApp details will be published once confirmed.",
};

const helpItems = [
  {
    icon: Package,
    title: "Product enquiries",
    body: "Questions about a product in the collection, its format or its presentation.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Price & availability",
    body: "Confirm the current price of any product and whether it is available.",
  },
  {
    icon: FileText,
    title: "Label details",
    body: "Pack sizes, directions and ingredient information are confirmed before publication.",
  },
  {
    icon: ShieldCheck,
    title: "Honest answers",
    body: "If a detail is not yet verified, the team will say so rather than guess.",
  },
] as const;

export default function ContactPage() {
  const whatsappConfigured = isWhatsAppConfigured();
  const whatsapp = getWhatsAppEnquiryLink({
    context: "your Ayurvedic and herbal products",
  });
  const preparedMessage = buildWhatsAppMessage({
    context: "your Ayurvedic and herbal products",
  });

  return (
    <>
      <section className="relative isolate overflow-hidden bg-cream pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-36 -top-28 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.2),transparent_68%)]" />
          <div className="absolute -left-24 bottom-[-10rem] h-[30rem] w-72 text-forest opacity-[0.06]">
            <BotanicalBranch className="h-full w-full" />
          </div>
          <div className="absolute -left-20 top-16 size-[28rem] rounded-full bg-sage-light/70 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
        </div>

        <div className="container-site relative">
          <div className="flex items-center gap-3 text-[0.5625rem] font-semibold uppercase tracking-[0.24em] text-forest/75">
            <span className="text-gold-dark">05</span>
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            <span>Contact Us</span>
          </div>

          <h1 className="mt-8 max-w-4xl text-display-sm text-forest-deep sm:text-display-md">
            Begin a{" "}
            <span className="font-accent-italic text-gold-dark">
              conversation.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
            Product questions, prices and availability — the Omayurveda Herbals
            team is here to help you find the right information.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <WhatsAppButton
              context="your Ayurvedic and herbal products"
              label="WhatsApp Enquiry"
              variant="forest"
              size="md"
            />
            <ButtonLink href="/products" variant="outline" size="md">
              Explore the collection
            </ButtonLink>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="contact-help-heading"
        className="bg-cream py-section"
      >
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div>
              <Reveal>
                <SectionLabel index="01">How we can help</SectionLabel>
                <h2
                  id="contact-help-heading"
                  className="mt-6 max-w-[14ch] text-display-xs text-forest-deep sm:text-display-sm"
                >
                  A clear answer,{" "}
                  <span className="font-accent-italic text-gold-dark">
                    every time.
                  </span>
                </h2>
                <p className="mt-5 max-w-sm text-[0.9375rem] leading-[1.9] text-ink/70">
                  Enquiries are handled by the Omayurveda Herbals team. Choose a
                  subject and the WhatsApp message will arrive prepared.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 rounded-[1.75rem] border border-gold/30 bg-gold/[0.07] p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-dark">
                      <LeafGlyph className="size-3.5" />
                    </span>
                    <div>
                      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-forest-deep">
                        Official details being confirmed
                      </p>
                      <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink/70">
                        The business phone number, email address and location
                        will be published here once confirmed. Until then,
                        WhatsApp and the collection pages are the best ways to
                        reach the team.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Stagger className="grid gap-4 sm:grid-cols-2">
              {helpItems.map((item) => {
                const Icon = item.icon;

                return (
                  <StaggerItem key={item.title} className="h-full">
                    <article className="group flex h-full flex-col rounded-[1.5rem] border border-forest/10 bg-cream-light p-6 transition-all duration-500 ease-silk hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_22px_50px_-38px_rgba(4,31,25,0.55)]">
                      <span className="flex size-10 items-center justify-center rounded-full border border-forest/10 bg-cream text-gold-dark transition-colors duration-500 group-hover:border-gold/50">
                        <Icon
                          className="size-[1.05rem]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </span>
                      <h3 className="mt-5 font-display text-xl leading-tight text-forest-deep">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[0.8125rem] leading-[1.8] text-ink/70">
                        {item.body}
                      </p>
                    </article>
                  </StaggerItem>
                );
              })}

              <StaggerItem className="sm:col-span-2">
                <article className="relative isolate overflow-hidden rounded-[1.5rem] border border-forest/10 bg-[linear-gradient(135deg,#f6faf1_0%,#e6f0de_100%)] p-6 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.24),transparent_70%)]"
                  />
                  <div className="relative flex flex-wrap items-center justify-between gap-5">
                    <div className="flex items-start gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-white text-forest">
                        <MessageCircle
                          className="size-[1.1rem]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                          The direct line
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl leading-tight text-forest-deep">
                          WhatsApp the team
                        </h3>
                        <p className="mt-2 max-w-sm text-[0.8125rem] leading-[1.8] text-ink/70">
                          {whatsappConfigured
                            ? "Your message opens with a prepared introduction — just add your question."
                            : "The WhatsApp number is being confirmed. Enquiries currently open this page."}
                        </p>
                      </div>
                    </div>
                    <WhatsAppButton
                      context="your Ayurvedic and herbal products"
                      variant="forest"
                      size="md"
                    />
                  </div>

                  <div className="relative mt-6 rounded-xl border border-forest/10 bg-white/80 px-4 py-3.5">
                    <p className="text-[0.4375rem] font-semibold uppercase tracking-[0.2em] text-forest/60">
                      Prepared message
                    </p>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-forest-deep/80">
                      “{preparedMessage}”
                    </p>
                  </div>
                </article>
              </StaggerItem>
            </Stagger>
          </div>

          <Reveal delay={0.05}>
            <div className="mt-14 flex flex-col gap-5 border-t border-forest/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-[0.6875rem] leading-relaxed text-ink/70">
                Every product page includes its own prepared WhatsApp message, so
                enquiries start with the right context.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/products" variant="forest" size="md">
                  Browse products
                </ButtonLink>
                <a
                  href={whatsapp.href}
                  target={whatsapp.external ? "_blank" : undefined}
                  rel={whatsapp.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-forest-deep/85 transition-colors hover:text-gold-dark"
                >
                  <span className="h-px w-5 bg-gold" aria-hidden="true" />
                  {whatsappConfigured ? "Open WhatsApp" : "WhatsApp details"}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="contact-form-heading"
        className="relative overflow-hidden bg-cream-deep py-section"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-40 top-0 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.16),transparent_68%)]" />
          <div className="absolute -left-32 bottom-0 size-[30rem] rounded-full bg-sage-light/80 blur-3xl" />
        </div>

        <div className="container-site relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionLabel index="02">Write to us</SectionLabel>
            <h2
              id="contact-form-heading"
              className="mt-6 max-w-[13ch] text-display-xs text-forest-deep sm:text-display-sm"
            >
              A question,{" "}
              <span className="font-accent-italic text-gold-dark">composed.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-[1.9] text-ink/70">
              Share a few details and the enquiry is prepared for you. There is
              no account to create and no form data stored on this website.
            </p>

            <ul className="mt-8 border-y border-forest/10">
              {[
                { icon: Phone, label: "Business phone", value: "Being confirmed" },
                { icon: Mail, label: "Email", value: "Being confirmed" },
                { icon: MapPin, label: "Location", value: "Being confirmed" },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <li
                    key={row.label}
                    className="flex items-center gap-4 border-b border-forest/10 py-4 last:border-b-0"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-white text-forest/75">
                      <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-forest/60">
                        {row.label}
                      </span>
                      <span className="text-[0.8125rem] text-ink/70">{row.value}</span>
                    </span>
                  </li>
                );
              })}
              <li className="flex items-center gap-4 py-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-white text-forest/75">
                  <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-forest/60">
                    WhatsApp
                  </span>
                  <a
                    href={whatsapp.href}
                    target={whatsapp.external ? "_blank" : undefined}
                    rel={whatsapp.external ? "noopener noreferrer" : undefined}
                    className="text-[0.8125rem] text-forest underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-dark"
                  >
                    {whatsappConfigured
                      ? "Open the prepared enquiry"
                      : "Prepare a WhatsApp enquiry"}
                  </a>
                </span>
              </li>
            </ul>

            <p className="mt-5 flex items-start gap-2 text-[0.625rem] leading-relaxed text-ink/60">
              <LeafGlyph className="mt-0.5 size-3.5 shrink-0 text-gold-dark/70" />
              Official phone, email and address details will be published once
              confirmed. No business details are invented on this site.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:pt-2">
            <div className="rounded-[2rem] border border-forest/10 bg-white p-6 shadow-[0_30px_80px_-58px_rgba(36,92,56,0.45)] sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
