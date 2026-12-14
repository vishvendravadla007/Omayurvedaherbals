import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { BotanicalBranch, LeafGlyph } from "@/components/brand/Botanical";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeContent } from "@/content/home";

export function PhilosophySection() {
  const { promise } = homeContent;

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="relative overflow-hidden bg-cream py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-full max-w-site justify-center border-x border-forest/[0.04] lg:flex"
      />

      <div className="container-site relative grid gap-16 lg:grid-cols-[0.78fr_1.22fr] lg:gap-24 xl:gap-32">
        <div className="self-start lg:sticky lg:top-32">
          <Reveal>
            <SectionLabel index="01">Our philosophy</SectionLabel>
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <div className="arch relative mx-auto aspect-[4/5] w-full max-w-[21rem] overflow-hidden border border-forest/10 bg-[linear-gradient(150deg,#f7faf2_0%,#e8f1df_46%,#d7e7cc_100%)] lg:mx-0">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[8%] size-[66%] -translate-x-1/2 rounded-full border border-forest/15"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[12%] size-[54%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_42%_36%,rgba(229,184,75,0.5),rgba(229,184,75,0.14)_52%,transparent_70%)]"
              />
              <BotanicalBranch
                className="absolute bottom-[9%] left-1/2 h-[62%] w-[60%] -translate-x-1/2 text-forest/85"
                strokeWidth={1.2}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-cream/40 via-transparent to-transparent"
              />
              <div className="absolute inset-x-6 bottom-6 flex items-center gap-3 border-t border-forest/15 pt-4">
                <LeafGlyph className="size-4 text-gold-dark" />
                <span className="text-[0.5rem] font-semibold uppercase tracking-[0.24em] text-forest-deep/80">
                  A philosophy of balance
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-5 max-w-[21rem] text-[0.625rem] leading-relaxed text-ink/65">
              Illustrative botanical composition.
            </p>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <h2
              id="philosophy-heading"
              className="max-w-[14ch] text-display-xs text-forest-deep sm:text-display-sm lg:text-[clamp(3.5rem,5.4vw,5.5rem)] lg:leading-[0.94]"
            >
              {promise.statementBefore}{" "}
              <span className="font-accent-italic text-gold-dark">
                {promise.statementAccent}
              </span>
              {promise.statementAfter}
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-8 max-w-[32rem] text-[0.9375rem] leading-[1.9] text-ink/70 sm:text-base">
              {promise.body}
            </p>
          </Reveal>

          <Stagger className="mt-12 border-t border-forest/10 sm:mt-16">
            {promise.principles.map((principle) => (
              <StaggerItem key={principle.number}>
                <div className="grid gap-3 border-b border-forest/10 py-6 sm:grid-cols-[3rem_0.75fr_1.1fr] sm:gap-6 sm:py-7">
                  <span className="font-sans text-[0.5625rem] font-semibold tracking-[0.16em] text-gold-dark">
                    {principle.number}
                  </span>
                  <h3 className="font-display text-xl leading-tight text-forest-deep sm:text-2xl">
                    {principle.title}
                  </h3>
                  <p className="text-[0.8125rem] leading-[1.8] text-ink/65">
                    {principle.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-3 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-forest transition-colors duration-300 hover:text-gold-dark"
            >
              <span
                aria-hidden="true"
                className="h-px w-6 bg-gold transition-all duration-500 ease-silk group-hover:w-10"
              />
              Discover our story
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
