import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, ImageIcon } from "lucide-react";

import { BotanicalBranch, LeafGlyph } from "@/components/brand/Botanical";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { catalogueContent } from "@/content/catalogue";
import { siteConfig } from "@/config/site";

const productExample = catalogueContent.studies[0];

export const metadata: Metadata = {
  title: "Brand System",
  description:
    "Internal design system reference for the Omayurveda Herbals Living Herbarium website.",
  robots: {
    index: false,
    follow: false,
  },
};

const palette = [
  {
    name: "Forest Deep",
    token: "forest.deep",
    hex: "#245C38",
    usage: "Botanical green — headings, buttons and the footer",
    swatch: "bg-forest-deep",
    text: "text-cream",
  },
  {
    name: "Fresh Green",
    token: "forest.DEFAULT",
    hex: "#438B55",
    usage: "Living green — buttons, icons and quiet highlights",
    swatch: "bg-forest",
    text: "text-cream",
  },
  {
    name: "Cream",
    token: "cream.DEFAULT",
    hex: "#FFFCF5",
    usage: "Warm ivory canvas — the primary page background",
    swatch: "bg-cream",
    text: "text-forest-deep",
  },
  {
    name: "Sage",
    token: "sage.DEFAULT",
    hex: "#DDE9D5",
    usage: "Soft botanical surface behind product photography",
    swatch: "bg-sage",
    text: "text-forest-deep",
  },
  {
    name: "Marigold Gold",
    token: "gold.DEFAULT",
    hex: "#E5B84B",
    usage: "Price badges and small editorial accents",
    swatch: "bg-gold",
    text: "text-forest-deep",
  },
  {
    name: "Peach",
    token: "peach",
    hex: "#F8E4D8",
    usage: "Warm secondary surface for quieter sections",
    swatch: "bg-peach",
    text: "text-forest-deep",
  },
  {
    name: "Ink",
    token: "ink",
    hex: "#303B31",
    usage: "Editorial body copy on ivory and white",
    swatch: "bg-ink",
    text: "text-cream",
  },
  {
    name: "Signal Red",
    token: "signal.red",
    hex: "#C93636",
    usage: "Alerts only — capped at 1% of any screen",
    swatch: "bg-[#C93636]",
    text: "text-cream",
  },
];

const typeScale = [
  {
    name: "Display XL",
    sample: "Ayurveda",
    className: "text-display-xl text-forest-deep",
    meta: "clamp(4.5rem → 12rem) · 0.85",
  },
  {
    name: "Display LG",
    sample: "Herbal wisdom",
    className: "text-display-lg text-forest-deep",
    meta: "clamp(3.75rem → 8.75rem) · 0.90",
  },
  {
    name: "Display MD",
    sample: "A considered world",
    className: "text-display-md text-forest-deep",
    meta: "clamp(3.25rem → 6rem) · 0.95",
  },
  {
    name: "Display SM",
    sample: "Rooted in nature",
    className: "text-display-sm text-forest-deep",
    meta: "clamp(2.75rem → 4.5rem) · 0.98",
  },
];

export default function DesignSystemPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream pb-20 pt-36 sm:pb-24 sm:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -right-40 -top-32 size-[42rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.2),transparent_66%)]" />
          <div className="absolute -left-20 bottom-0 h-[30rem] w-72 text-forest opacity-[0.06]">
            <BotanicalBranch className="h-full w-full" />
          </div>
          <div className="absolute -left-24 top-24 size-[26rem] rounded-full bg-sage-light/70 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
        </div>

        <div className="container-site relative">
          <div className="flex flex-wrap items-center gap-3 text-[0.5625rem] font-semibold uppercase tracking-[0.24em] text-forest/75">
            <span className="text-gold-dark">Foundation 01</span>
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            <span>Botanical Daybreak</span>
          </div>

          <h1 className="mt-7 max-w-4xl text-display-sm text-forest-deep sm:text-display-md">
            The Omayurveda{" "}
            <span className="font-accent-italic text-gold-dark">visual language.</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-[1.85] text-ink/70 sm:text-[0.9375rem]">
            A living reference for the typography, colour, components and motion
            principles behind the Botanical Daybreak website. It is internal, not
            indexed, and will evolve as real brand assets arrive.
          </p>

          <div className="mt-9 flex flex-wrap gap-2">
            {["Colour", "Typography", "Components", "Motion", "Accessibility"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-forest/15 bg-white px-4 py-2 text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-forest/75"
                >
                  {item}
                </span>
              ),
            )}
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-forest/10 bg-forest/10 sm:grid-cols-3">
            {[
              ["Phase", "01 — Foundations"],
              ["Framework", "Next.js 15 · TypeScript"],
              ["Status", "Logo + photography supplied · models pending"],
            ].map(([label, value]) => (
              <div key={label} className="bg-white/90 p-5 backdrop-blur">
                <p className="text-[0.5rem] font-semibold uppercase tracking-[0.24em] text-forest/65">
                  {label}
                </p>
                <p className="mt-2 font-display text-lg text-forest-deep">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-deep py-section">
        <div className="container-site space-y-20 sm:space-y-28">
          <div>
            <Reveal>
              <SectionLabel index="01">Logo integration</SectionLabel>
              <div className="mt-5 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <h2 className="text-display-xs text-forest-deep sm:text-display-sm">
                  Your logo,{" "}
                  <span className="font-accent-italic text-gold-dark">untouched.</span>
                </h2>
                <p className="max-w-lg text-sm leading-[1.85] text-ink/70">
                  The supplied original artwork is now live in the navigation,
                  footer and this design reference, in its true red and green.
                  The transparent crop keeps its edges clean; a cream plaque
                  carries the full-colour mark over dark photography.
                </p>
              </div>
            </Reveal>

            <div className="mt-9 grid gap-4 md:grid-cols-2">
              <Reveal>
                <div className="flex min-h-[13rem] items-center justify-center rounded-2xl border border-forest/10 bg-forest-deep p-10">
                  <Logo tone="light" size="lg" linked={false} />
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="flex min-h-[13rem] items-center justify-center rounded-2xl border border-forest/10 bg-cream-deep p-10">
                  <Logo tone="dark" size="lg" linked={false} />
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="mt-4 rounded-2xl border border-gold/30 bg-gold/[0.07] p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-dark">
                      <LeafGlyph className="size-3.5" />
                    </span>
                    <div>
                      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-forest">
                        Original logo supplied
                      </p>
                      <p className="mt-1 text-[0.8125rem] leading-relaxed text-ink/70">
                        The untouched source file and the transparent web crop
                        live in{" "}
                        <code className="rounded bg-forest/5 px-1.5 py-0.5 font-mono text-[0.6875rem] text-forest">
                          /public/images/logo/
                        </code>{" "}
                        and are wired through{" "}
                        <code className="rounded bg-forest/5 px-1.5 py-0.5 font-mono text-[0.6875rem] text-forest">
                          src/config/site.ts
                        </code>
                        .
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-gold/40 px-4 py-2 text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Live on site
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <SectionLabel index="02">Colour</SectionLabel>
              <div className="mt-5 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <h2 className="text-display-xs text-forest-deep sm:text-display-sm">
                  Botanical green,{" "}
                  <span className="font-accent-italic text-gold-dark">warm light.</span>
                </h2>
                <p className="max-w-lg text-sm leading-[1.85] text-ink/70">
                  A bright ivory canvas keeps the site airy, fresh green carries
                  the botanical voice, and soft sage holds the product
                  photography. Marigold gold appears only as a price badge and
                  small editorial accent; peach and white add warmth. Every
                  colour token is available in{" "}
                  <code className="rounded bg-forest/5 px-1.5 py-0.5 font-mono text-[0.75em] text-forest">
                    tailwind.config.ts
                  </code>
                  .
                </p>
              </div>
            </Reveal>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {palette.map((colour, index) => (
                <Reveal key={colour.token} delay={index * 0.04}>
                  <div className="group overflow-hidden rounded-2xl border border-forest/10 bg-cream-light">
                    <div
                      className={`relative flex h-32 items-end p-5 ${colour.swatch}`}
                    >
                      <span
                        className={`font-display text-xl ${colour.text}`}
                      >
                        {colour.name}
                      </span>
                      <span
                        className={`absolute right-4 top-4 font-mono text-[0.5625rem] tracking-[0.06em] ${colour.text} opacity-90`}
                      >
                        {colour.hex}
                      </span>
                    </div>
                    <div className="space-y-1.5 p-4">
                      <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-gold-dark">
                        {colour.token}
                      </p>
                      <p className="text-[0.6875rem] leading-relaxed text-ink/70">
                        {colour.usage}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="mt-4 flex items-center gap-2 text-[0.625rem] text-ink/70">
                <Check className="size-3 text-gold-dark" aria-hidden="true" />
                Text combinations are checked for contrast before launch.
                Gold is not used for long-form body copy.
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <SectionLabel index="03">Typography</SectionLabel>
              <div className="mt-5 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <h2 className="text-display-xs text-forest-deep sm:text-display-sm">
                  Editorial serif.{" "}
                  <span className="font-accent-italic text-gold-dark">Clear sans.</span>
                </h2>
                <p className="max-w-lg text-sm leading-[1.85] text-ink/70">
                  Playfair Display gives headings their editorial poise; Inter
                  keeps navigation, forms and small print quiet and legible.
                  Cormorant Garamond italic marks moments of accent through the
                  <code className="rounded bg-forest/5 px-1.5 py-0.5 font-mono text-[0.7em] text-forest">
                    {" "}
                    font-accent-italic
                  </code>{" "}
                  utility. A tight, fluid scale prevents the layout from feeling
                  like a template.
                </p>
              </div>
            </Reveal>

            <div className="mt-9 overflow-hidden rounded-2xl border border-forest/10 bg-cream-light">
              <div className="grid gap-6 border-b border-forest/10 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="eyebrow text-ink/70">Playfair Display</p>
                  <p className="mt-5 font-display text-[clamp(2.5rem,6vw,5rem)] font-light leading-[0.92] tracking-[-0.03em] text-forest-deep">
                    Discover the wisdom
                    <br />
                    of <span className="font-accent-italic text-gold-dark">Ayurveda.</span>
                  </p>
                </div>
                <div className="flex gap-6 text-[0.625rem] text-ink/70">
                  <div>
                    <p className="font-semibold uppercase tracking-[0.18em] text-ink/70">
                      Display
                    </p>
                    <p className="mt-2">Light 300</p>
                    <p>Regular 400</p>
                    <p>Italic</p>
                  </div>
                  <div>
                    <p className="font-semibold uppercase tracking-[0.18em] text-ink/70">
                      Voice
                    </p>
                    <p className="mt-2">Poised</p>
                    <p>Warm</p>
                    <p>Enduring</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-2">
                <div>
                  <p className="eyebrow text-ink/70">Inter</p>
                  <p className="mt-4 max-w-md text-[0.9375rem] leading-[1.9] text-ink/70">
                    A considered approach to everyday wellbeing, shaped by the
                    quiet intelligence of nature. Body copy stays restrained so
                    the botanical imagery and the product itself can lead.
                  </p>
                  <p className="mt-5 text-[0.5625rem] font-semibold uppercase tracking-[0.24em] text-forest-deep">
                    Eyebrow / Label — 10px · 0.28em tracking
                  </p>
                </div>
                <div className="flex flex-col items-start gap-4 border-t border-forest/10 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <div className="flex items-baseline gap-3">
                    <span className="w-14 shrink-0 font-mono text-[0.5625rem] text-ink/70">
                      XL
                    </span>
                    <span className="font-display text-5xl text-forest-deep">
                      Aa
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="w-14 shrink-0 font-mono text-[0.5625rem] text-ink/70">
                      Display
                    </span>
                    <span className="font-display text-3xl text-forest-deep">
                      Quiet luxury
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="w-14 shrink-0 font-mono text-[0.5625rem] text-ink/70">
                      Body
                    </span>
                    <span className="text-sm text-ink/70">
                      Wellness is a return to rhythm.
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="w-14 shrink-0 font-mono text-[0.5625rem] text-ink/70">
                      Micro
                    </span>
                    <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.24em] text-forest-deep">
                      Botanical wisdom
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {typeScale.map((type) => (
                <div
                  key={type.name}
                  className="rounded-xl border border-forest/10 bg-cream-light p-4"
                >
                  <p className="text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-ink/70">
                    {type.name}
                  </p>
                  <p className="mt-2 truncate font-display text-xl text-forest-deep">
                    {type.sample}
                  </p>
                  <p className="mt-1 font-mono text-[0.5rem] text-ink/70">
                    {type.meta}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <SectionLabel index="04">Components</SectionLabel>
              <div className="mt-5 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <h2 className="text-display-xs text-forest-deep sm:text-display-sm">
                  Quietly{" "}
                  <span className="font-accent-italic text-gold-dark">interactive.</span>
                </h2>
                <p className="max-w-lg text-sm leading-[1.85] text-ink/70">
                  Pills with generous breathing room, hairline borders, and
                  considered hover states. WhatsApp actions always carry a
                  prefilled product-aware message when the number is configured.
                </p>
              </div>
            </Reveal>

            <div className="mt-9 grid gap-4 lg:grid-cols-2">
              <Reveal>
                <div className="rounded-2xl bg-forest-deep p-7 sm:p-9">
                  <p className="eyebrow text-cream/75">On forest</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <ButtonLink href="/products" variant="gold" size="md">
                      Explore Products
                    </ButtonLink>
                    <ButtonLink
                      href="/contact"
                      variant="outlineLight"
                      size="md"
                    >
                      Contact Us
                    </ButtonLink>
                    <WhatsAppButton variant="whatsapp" size="md" />
                  </div>
                  <div className="mt-8 space-y-4 border-t border-cream/10 pt-6">
                    <div className="flex items-center justify-between gap-4 rounded-xl border border-cream/10 bg-cream/[0.04] px-4 py-3 text-[0.75rem] text-cream/75">
                      <span>Product search</span>
                      <span className="font-mono text-[0.625rem]">⌘ K</span>
                    </div>
                    <div className="flex gap-2">
                      {["All", "Category one", "Category two"].map(
                        (filter, index) => (
                          <span
                            key={filter}
                            className={
                              index === 0
                                ? "rounded-full bg-cream px-3.5 py-2 text-[0.5625rem] font-semibold uppercase tracking-[0.16em] text-forest-deep"
                                : "rounded-full border border-cream/15 px-3.5 py-2 text-[0.5625rem] font-semibold uppercase tracking-[0.16em] text-cream/75"
                            }
                          >
                            {filter}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-2xl border border-forest/10 bg-cream-light p-7 sm:p-9">
                  <p className="eyebrow text-ink/70">On cream</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <ButtonLink href="/products" variant="forest" size="md">
                      View Details
                    </ButtonLink>
                    <ButtonLink href="/contact" variant="outline" size="md">
                      Contact Us
                    </ButtonLink>
                    <ButtonLink
                      href="/products"
                      variant="ghost"
                      size="md"
                      className="text-forest"
                    >
                      Explore
                    </ButtonLink>
                  </div>
                  <div className="mt-8 space-y-4 border-t border-forest/10 pt-6">
                    <div>
                      <label
                        htmlFor="design-system-name"
                        className="text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-ink/70"
                      >
                        Sample field
                      </label>
                      <input
                        id="design-system-name"
                        type="text"
                        readOnly
                        placeholder="Your name"
                        className="mt-2 h-12 w-full rounded-xl border border-forest/15 bg-cream px-4 text-sm text-ink placeholder:text-ink/70 focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                        Placeholder
                      </span>
                      <span className="rounded-full border border-forest/10 px-3 py-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-ink/70">
                        Category
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="mt-4 grid overflow-hidden rounded-2xl border border-forest/10 bg-cream-light md:grid-cols-[0.8fr_1.2fr]">
                <div className="relative min-h-[17rem] overflow-hidden bg-[linear-gradient(155deg,#e6e3d2,#d5ddc9)]">
                  <div className="arch absolute bottom-0 left-1/2 h-[92%] w-[76%] -translate-x-1/2 border-x border-t border-forest/10" />
                  <Image
                    src={productExample.image.src}
                    alt={productExample.image.alt}
                    fill
                    sizes="(min-width: 768px) 28vw, 90vw"
                    className="object-contain p-6 pb-9 drop-shadow-[0_22px_22px_rgba(4,31,25,0.22)]"
                  />
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-cream/85 px-3 py-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-forest-deep backdrop-blur">
                    <ImageIcon className="size-3" aria-hidden="true" />
                    Product photography supplied
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    {productExample.format} · {productExample.pack}
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-forest-deep">
                    {productExample.name}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.8125rem] leading-[1.8] text-ink/70">
                    The supplied front-of-pack photograph sits in the product
                    arch. Prices are shown as supplied; ingredients, directions,
                    pack sizes and health claims remain placeholders until
                    approved.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <ButtonLink
                      href={`/products/${productExample.slug}`}
                      size="sm"
                      variant="forest"
                    >
                      View Details
                    </ButtonLink>
                    <WhatsAppButton
                      productName={productExample.name}
                      label="Enquire"
                      variant="outline"
                      size="sm"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <SectionLabel index="05">Motion & accessibility</SectionLabel>
              <div className="mt-5 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <h2 className="text-display-xs text-forest-deep sm:text-display-sm">
                  Calm by{" "}
                  <span className="font-accent-italic text-gold-dark">default.</span>
                </h2>
                <p className="max-w-lg text-sm leading-[1.85] text-ink/70">
                  Motion is used to reveal, never to delay. Every animation has a
                  quieter counterpart when the visitor asks for reduced motion,
                  and the full-screen 3D hero ships with a static fallback for
                  no-WebGL and low-power devices.
                </p>
              </div>
            </Reveal>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Reveal",
                  body: "26px rise, 0.9s silk easing, 70px viewport margin.",
                },
                {
                  title: "Stagger",
                  body: "120ms between items; never more than six at once.",
                },
                {
                  title: "Interaction",
                  body: "500–700ms hover states with transform and colour only.",
                },
                {
                  title: "Reduced motion",
                  body: "All decorative animation becomes static by system preference.",
                },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="h-full rounded-xl border border-forest/10 bg-cream-light p-5">
                    <div className="flex items-center gap-2">
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3 text-gold-dark"
                      />
                      <h3 className="font-display text-xl text-forest-deep">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[0.75rem] leading-[1.75] text-ink/70">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="rounded-2xl border border-forest/15 bg-sage-light p-7 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <p className="eyebrow text-gold-dark">Content integrity</p>
                  <h2 className="mt-4 text-display-xs text-forest-deep">
                    The packaging is here.{" "}
                    <span className="font-accent-italic text-gold-dark">
                      The fine print is next.
                    </span>
                  </h2>
                </div>
                <div>
                  <p className="max-w-xl text-[0.875rem] leading-[1.85] text-ink/75">
                    The project intentionally does not invent a company history,
                    certifications, manufacturing claims, qualifications,
                    ingredients, pack sizes or health benefits. Product names,
                    front-of-pack photography and prices are now supplied;
                    everything else remains a clearly marked placeholder until{" "}
                    {siteConfig.name} provides approved information.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      { label: "Original logo", supplied: true },
                      { label: "Product photography", supplied: true },
                      { label: "Business story", supplied: false },
                      { label: "Contact details", supplied: false },
                      { label: "Approved product data", supplied: false },
                      { label: "3D models", supplied: false },
                    ].map((item) => (
                      <span
                        key={item.label}
                        className={
                          item.supplied
                            ? "inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/20 px-3 py-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-gold-dark"
                            : "inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-white/60 px-3 py-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-ink/70"
                        }
                      >
                        {item.supplied ? (
                          <Check className="size-3" strokeWidth={2} />
                        ) : null}
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-forest/10 pt-8">
            <p className="text-[0.625rem] uppercase tracking-[0.2em] text-ink/70">
              Botanical Daybreak — design foundations
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/" variant="forest" size="md">
                View Homepage
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" size="md">
                Contact Page
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
