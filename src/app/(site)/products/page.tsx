import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";

import { BotanicalBranch } from "@/components/brand/Botanical";
import { CatalogueBrowser } from "@/components/catalogue/CatalogueBrowser";
import { Reveal } from "@/components/motion/Reveal";
import { ChapterCta } from "@/components/ui/ChapterCta";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { catalogueContent } from "@/content/catalogue";

export const metadata: Metadata = {
  title: "Ayurvedic & Herbal Products",
  description:
    "Browse eleven Omayurveda Herbals products across five formats: capsules, tablets, oils and roll-ons, syrups, and powders and blends. Prices in INR.",
};

export default function ProductsPage() {
  const { hero, browser, cta } = catalogueContent;

  return (
    <>
      <section
        aria-labelledby="products-heading"
        className="relative isolate overflow-hidden bg-cream pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-44 -top-40 size-[48rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.2),transparent_66%)]" />
          <div className="absolute -left-40 bottom-0 size-[38rem] rounded-full border border-forest/[0.06]" />
          <div className="absolute -right-10 top-20 h-[34rem] w-80 text-forest opacity-[0.06]">
            <BotanicalBranch className="h-full w-full" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
        </div>

        <div className="container-site relative grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-20">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3 text-[0.5625rem] font-semibold uppercase tracking-[0.24em] text-forest/75">
                <span className="text-gold-dark">{hero.chapter}</span>
                <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                <span>{hero.eyebrow}</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1
                id="products-heading"
                className="mt-7 max-w-[13ch] text-display-sm text-forest-deep sm:text-display-md"
              >
                {hero.titleBefore}{" "}
                <span className="font-accent-italic text-gold-dark">
                  {hero.titleAccent}
                </span>
                {hero.titleAfter}
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-[30rem] text-sm leading-[1.9] text-ink/70 sm:text-base">
                {hero.description}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-forest/15 bg-white px-4 py-2.5 text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-forest/75 shadow-[0_12px_30px_-26px_rgba(36,92,56,0.5)]">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold/60 opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-forest" />
                </span>
                {hero.status}
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <a
                href="#catalogue-heading"
                className="group mt-9 inline-flex items-center gap-3 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-forest/75 transition-colors duration-300 hover:text-gold-dark"
              >
                <span className="flex size-10 items-center justify-center rounded-full border border-forest/20 bg-white/60 transition-colors duration-300 group-hover:border-gold/60 group-hover:bg-white">
                  <ArrowDown
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-500 ease-silk group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </span>
                Browse the catalogue
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <div className="rounded-[1.75rem] border border-forest/10 bg-white p-6 shadow-[0_28px_70px_-56px_rgba(36,92,56,0.45)] sm:p-7">
              <p className="eyebrow text-forest/65">{hero.glanceLabel}</p>
              <dl className="mt-5 divide-y divide-forest/10">
                {hero.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <dt className="text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-forest/70">
                      {stat.label}
                    </dt>
                    <dd className="font-display text-3xl leading-none text-gold-dark">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 border-t border-forest/10 pt-4 text-[0.5625rem] leading-relaxed text-ink/60">
                Counts reflect the photographed range only.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="catalogue-heading"
        className="relative overflow-hidden bg-cream py-section"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-16 size-[32rem] rounded-full border border-forest/[0.05]"
        />

        <div className="container-site relative">
          <div className="grid gap-8 border-b border-forest/10 pb-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16">
            <Reveal>
              <SectionLabel index="01">{browser.eyebrow}</SectionLabel>
              <h2
                id="catalogue-heading"
                className="mt-6 max-w-[11ch] text-display-xs text-forest-deep sm:text-display-sm"
              >
                {browser.titleBefore}{" "}
                <span className="font-accent-italic text-gold-dark">
                  {browser.titleAccent}
                </span>
                {browser.titleAfter}
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="lg:pb-2">
              <p className="max-w-md text-[0.9375rem] leading-[1.9] text-ink/70">
                {browser.body}
              </p>
            </Reveal>
          </div>

          <div className="mt-10">
            <CatalogueBrowser />
          </div>
        </div>
      </section>

      <ChapterCta
        id="products-cta-heading"
        eyebrow={cta.eyebrow}
        title={
          <>
            {cta.titleBefore}{" "}
            <span className="font-accent-italic text-gold-dark">{cta.titleAccent}</span>
            {cta.titleAfter}
          </>
        }
        body={cta.body}
        primary={cta.primary}
        whatsapp={cta.whatsapp}
      />
    </>
  );
}
