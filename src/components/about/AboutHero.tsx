import { ArrowDown } from "lucide-react";
import Link from "next/link";

import { BotanicalBranch, LeafGlyph } from "@/components/brand/Botanical";
import { Reveal } from "@/components/motion/Reveal";
import { aboutContent } from "@/content/about";

export function AboutHero() {
  const { hero } = aboutContent;

  return (
    <section
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden bg-cream pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-44 -top-40 size-[48rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.18),transparent_66%)]" />
        <div className="absolute -left-40 bottom-0 size-[38rem] rounded-full border border-forest/[0.06]" />
        <div className="absolute -left-24 top-24 size-[30rem] rounded-full bg-sage-light/70 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
      </div>

      <div className="container-site relative grid gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-20">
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
              id="about-heading"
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
            <p className="mt-6 max-w-[28rem] text-sm leading-[1.9] text-ink/70 sm:text-base">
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

          <Reveal delay={0.32}>
            <Link
              href={hero.scrollHref}
              className="group mt-10 inline-flex items-center gap-3 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-forest/75 transition-colors duration-300 hover:text-gold-dark"
            >
              <span className="flex size-10 items-center justify-center rounded-full border border-forest/20 bg-white/60 transition-colors duration-300 group-hover:border-gold/60 group-hover:bg-white">
                <ArrowDown
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-500 ease-silk group-hover:translate-y-0.5"
                  strokeWidth={1.5}
                />
              </span>
              {hero.scrollLabel}
            </Link>
          </Reveal>
        </div>

        <Reveal
          delay={0.2}
          y={34}
          className="mx-auto w-full max-w-[24rem] sm:max-w-[26rem] lg:mr-0"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="arch pointer-events-none absolute -inset-x-5 -top-5 bottom-5 border border-gold/30"
            />

            <div className="arch relative aspect-[4/5.05] overflow-hidden border border-forest/10 bg-[linear-gradient(155deg,#f8fbf3_0%,#e7f0df_50%,#d5e5ca_100%)] shadow-[0_40px_90px_-52px_rgba(36,92,56,0.45)]">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[7%] size-[70%] -translate-x-1/2 rounded-full border border-forest/12"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[12%] size-[56%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_42%_38%,rgba(255,255,255,0.95),rgba(229,184,75,0.22)_48%,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[14%] size-[48%] -translate-x-1/2 rounded-full border border-gold/25"
              />
              <BotanicalBranch
                className="absolute bottom-[5%] left-1/2 h-[78%] w-[62%] -translate-x-1/2 text-forest/75"
                strokeWidth={0.75}
              />

              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream/80 via-cream/35 to-transparent"
              />

              <div className="absolute inset-x-5 bottom-5 z-10">
                <div className="flex items-center gap-3 border-t border-forest/15 pt-4">
                  <LeafGlyph className="size-4 shrink-0 text-gold-dark" />
                  <p className="text-[0.5rem] font-semibold uppercase leading-relaxed tracking-[0.2em] text-forest-deep/75">
                    {hero.artCaption}
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -left-7 top-12 z-20 hidden sm:block">
              <div className="relative flex size-24 items-center justify-center rounded-full border border-forest/15 bg-white/85 text-forest-deep shadow-[0_18px_50px_-30px_rgba(36,92,56,0.5)] backdrop-blur-md">
                <svg
                  viewBox="0 0 120 120"
                  className="absolute inset-0 size-full animate-spin-slow"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="about-seal-circle"
                      d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    fontFamily="var(--font-sans)"
                    fontSize="6"
                    fontWeight="600"
                    letterSpacing="2.2"
                  >
                    <textPath href="#about-seal-circle" startOffset="0%">
                      THE STORY · OMAYURVEDA HERBALS ·
                    </textPath>
                  </text>
                </svg>
                <div className="text-center">
                  <span className="block font-display text-2xl leading-none text-forest-deep">
                    {hero.chapter}
                  </span>
                  <span className="mt-1 block text-[0.375rem] font-semibold uppercase tracking-[0.2em] text-forest/65">
                    {hero.sealLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-[26rem] text-[0.625rem] leading-relaxed text-ink/60">
            {hero.artNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
