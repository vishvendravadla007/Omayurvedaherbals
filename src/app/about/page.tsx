import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  MessageCircle,
  Package,
  ShieldCheck,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { fullAddress, mapsUrl, siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about OM AYURVEDA HERBALS, a Nizamabad-based Ayurvedic range manufactured by Ayur Gen Herbals in Hyderabad under Mfg. Lic. T-1962/AYUR.",
  alternates: {
    canonical: "/about",
  },
};

const focusAreas = [
  {
    icon: FileText,
    title: "The printed pack",
    copy: "Net quantity, MRP, ingredient panels and suggested use are transcribed from the label and shown alongside the pack photographs.",
  },
  {
    icon: Package,
    title: "A clear format range",
    copy: "Capsules, granules, oils, roll-ons, syrups, powders and a herbal tea — 11 products across four collections.",
  },
  {
    icon: MessageCircle,
    title: "A direct enquiry",
    copy: "There is no account or checkout here. Product questions are taken directly on WhatsApp, phone or email.",
  },
];

const steps = [
  {
    number: "01",
    title: "Browse the collection",
    copy: "Use the catalogue filters or search to find a format and product that interests you.",
  },
  {
    number: "02",
    title: "Review the pack",
    copy: "Open the product page to read the printed ingredients, pack size, MRP and manufacturer details.",
  },
  {
    number: "03",
    title: "Send an enquiry",
    copy: "Use the WhatsApp button to start a conversation with the product name already included.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Ayurveda, presented with clarity."
        description="OM AYURVEDA HERBALS is a Nizamabad-based Ayurvedic range. Our approach is simple: show the pack, state what is printed on it, and make it easy to ask a question."
      />

      <section className="bg-cream">
        <div className="container grid items-center gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-24">
          <Reveal className="relative mx-auto w-full max-w-[420px] lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 hidden h-full w-full rounded-[2.5rem] border border-gold/30 sm:block"
            />
            <figure className="relative overflow-hidden rounded-[2.5rem] border border-line/70 bg-ivory p-2.5 shadow-soft">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sage-light">
                <Image
                  src="/images/products/moringa/original-enhanced-4x5.webp"
                  alt="Moringa Capsules pack from OM Ayurveda Herbals, with its gold label"
                  fill
                  quality={85}
                  sizes="(min-width: 1024px) 420px, 88vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="px-3 py-3 text-[11px] text-muted">
                Moringa Capsules · 60 capsules · MRP ₹999
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              The brand
            </p>
            <h2 className="mt-4 max-w-lg font-display text-[2.1rem] font-medium leading-[1.1] tracking-[-0.025em] text-forest-deep sm:text-[2.7rem]">
              A range from Kanteshwar, Nizamabad
            </h2>
            <div className="mt-5 max-w-xl space-y-4 text-[14.5px] leading-relaxed text-muted">
              <p>
                OM AYURVEDA HERBALS brings together eleven products in formats
                intended for everyday use: capsules, granules, external oils and
                a roll-on, syrups, a powder and a herbal tea.
              </p>
              <p>
                The packs are manufactured by Ayur Gen Herbals in Prasanth
                Nagar, Kukatpally, Hyderabad, under Mfg. Lic. T-1962/AYUR. The
                business address is {fullAddress}.
              </p>
              <p>
                We do not publish therapeutic claims that are not part of the
                printed pack, and where a printed panel has not yet been
                photographed clearly, the product page marks it for
                administrator completion instead of filling the gap.
              </p>
            </div>

            <blockquote className="mt-7 border-l-2 border-gold/60 pl-5">
              <p className="font-display text-[1.25rem] leading-relaxed text-forest-soft">
                “Where a product description could go beyond what is printed,
                we stop at the label.”
              </p>
            </blockquote>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/products">
                Explore the range
                <ArrowRight size={15} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact the team
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line/60 bg-ivory">
        <div className="container py-20 lg:py-24">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              What we focus on
            </p>
            <h2 className="mt-4 max-w-xl font-display text-[2.05rem] font-medium leading-[1.12] tracking-[-0.02em] text-forest-deep sm:text-[2.5rem]">
              Information you can check against the pack
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.title} delay={index * 0.05}>
                  <div className="border-t border-forest/20 pt-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-light text-forest">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-[1.35rem] text-forest-deep">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      {area.copy}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-sage-light/45">
        <div className="container grid gap-10 py-20 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-24">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              How to enquire
            </p>
            <h2 className="mt-4 max-w-md font-display text-[2.05rem] font-medium leading-[1.1] tracking-[-0.02em] text-forest-deep sm:text-[2.5rem]">
              Three steps, no account needed
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-forest-soft">
              The website is a catalogue and an enquiry point. It does not
              process orders or payments.
            </p>
          </Reveal>

          <div className="space-y-0">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.05}>
                <div className="grid grid-cols-[48px_1fr] gap-4 border-t border-forest/15 py-5 last:border-b">
                  <span className="font-display text-[1.4rem] leading-none text-gold-ink">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.3rem] text-forest-deep">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-forest-soft">
                      {step.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="container py-20 lg:py-24">
          <Reveal>
            <div className="grid gap-8 rounded-3xl border border-line/70 bg-ivory p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-line" aria-hidden="true" />
                  Manufacturing & address
                </p>
                <h2 className="mt-4 font-display text-[1.9rem] font-medium leading-tight text-forest-deep sm:text-[2.2rem]">
                  The details behind the pack
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                      Manufacturer
                    </p>
                    <p className="mt-2 text-[13px] font-semibold text-forest-soft">
                      {siteConfig.manufacturer.name}
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted">
                      {siteConfig.manufacturer.address}
                    </p>
                    <p className="mt-1 text-[12px] text-muted">
                      Mfg. Lic. {siteConfig.manufacturer.licence}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                      Business address
                    </p>
                    <p className="mt-2 text-[12px] leading-relaxed text-muted">
                      {siteConfig.address.line1}
                      <br />
                      {siteConfig.address.city}, {siteConfig.address.state} —{" "}
                      {siteConfig.address.postalCode}
                      <br />
                      {siteConfig.address.country}
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck size={14} aria-hidden="true" className="text-gold-ink" />
                    Licensed manufacturing partner
                  </span>
                  <Link
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink"
                  >
                    View the business address in Maps
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl bg-sage-light/60 p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                  A question about a product?
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-forest-soft">
                  Send an enquiry with the product name and pack size so the
                  team can reply accurately.
                </p>
                <ButtonLink
                  href={whatsappUrl(siteConfig.contact.defaultMessage)}
                  external
                  className="mt-5 w-full"
                  ariaLabel="Enquire on WhatsApp"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  Enquire on WhatsApp
                </ButtonLink>
                <p className="mt-3 text-center text-[10.5px] text-muted">
                  Or call {siteConfig.contact.phoneDisplay}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
