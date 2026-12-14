import { BadgeIndianRupee, Camera, Layers, MessageCircle } from "lucide-react";

import { BotanicalBranch, LeafGlyph } from "@/components/brand/Botanical";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeContent } from "@/content/home";

const icons = [Camera, BadgeIndianRupee, Layers, MessageCircle] as const;

/**
 * The standards behind the collection, presented as four white cards on a
 * soft sage band. Every statement is verifiable from the site itself — no
 * certifications, history or health claims are invented.
 */
export function WhyChooseUs() {
  const { whyChooseUs } = homeContent;

  return (
    <section
      aria-labelledby="why-heading"
      className="relative isolate overflow-hidden bg-cream-deep py-section"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-24 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.18),transparent_66%)]" />
        <div className="absolute -left-24 bottom-[-8rem] h-[30rem] w-72 text-forest opacity-[0.06]">
          <BotanicalBranch className="h-full w-full" />
        </div>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </div>

      <div className="container-site relative">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel index="03">{whyChooseUs.eyebrow}</SectionLabel>
            <h2
              id="why-heading"
              className="mt-6 max-w-[15ch] text-display-xs text-forest-deep sm:text-display-sm"
            >
              {whyChooseUs.titleBefore}{" "}
              <span className="font-accent-italic text-gold-dark">
                {whyChooseUs.titleAccent}
              </span>
              {whyChooseUs.titleAfter}
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-md text-[0.9375rem] leading-[1.9] text-ink/70">
              {whyChooseUs.body}
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 sm:mt-16 lg:grid-cols-4 lg:gap-5">
          {whyChooseUs.items.map((item, index) => {
            const Icon = icons[index] ?? LeafGlyph;

            return (
              <StaggerItem key={item.title} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-forest/10 bg-white p-6 shadow-[0_22px_50px_-44px_rgba(36,92,56,0.45)] transition-all duration-500 ease-silk hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_30px_60px_-38px_rgba(36,92,56,0.4)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.24),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-full border border-forest/15 bg-sage-light text-forest transition-colors duration-500 group-hover:border-gold/60 group-hover:bg-gold/15 group-hover:text-gold-dark">
                      <Icon className="size-[1.1rem]" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-sans text-[0.5625rem] font-semibold tracking-[0.18em] text-gold-dark/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[1.35rem] leading-tight text-forest-deep">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.8125rem] leading-[1.8] text-ink/70">
                    {item.body}
                  </p>

                  <span
                    aria-hidden="true"
                    className="mt-6 flex items-center gap-2 border-t border-forest/10 pt-4 text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-forest/70 transition-colors duration-500 group-hover:text-gold-dark"
                  >
                    <span className="lime-signal size-1 rounded-full" />
                    The Omayurveda standard
                  </span>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
