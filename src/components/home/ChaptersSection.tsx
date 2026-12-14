import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { BotanicalBranch } from "@/components/brand/Botanical";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeContent } from "@/content/home";

export function ChaptersSection() {
  const { chapters } = homeContent;

  return (
    <section
      aria-labelledby="chapters-heading"
      className="relative overflow-hidden bg-cream-deep py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-48 top-0 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.16),transparent_65%)]" />
        <div className="absolute -right-20 top-16 h-[36rem] w-96 text-forest opacity-[0.06]">
          <BotanicalBranch className="h-full w-full" />
        </div>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-forest/15 to-transparent" />
      </div>

      <div className="container-site relative">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel index="05">{chapters.eyebrow}</SectionLabel>
            <h2
              id="chapters-heading"
              className="mt-6 max-w-[13ch] text-display-xs text-forest-deep sm:text-display-sm"
            >
              {chapters.titleBefore}{" "}
              <span className="font-accent-italic text-gold-dark">
                {chapters.titleAccent}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-sm text-sm leading-relaxed text-ink/70">
              {chapters.body}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-16 lg:mt-20">
          {chapters.items.map((chapter, index) => (
            <Reveal key={chapter.number} delay={index * 0.08}>
              <Link
                href={chapter.href}
                className="group relative block overflow-hidden border-t border-forest/10 before:absolute before:inset-0 before:translate-y-full before:bg-forest-deep before:transition-transform before:duration-700 before:ease-silk before:content-[''] hover:before:translate-y-0 last:border-b"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-px scale-x-0 bg-gold/70 transition-transform delay-150 duration-700 ease-silk group-hover:scale-x-100"
                />

                <span className="relative z-10 grid gap-4 px-1 py-7 transition-colors duration-500 sm:grid-cols-[3.5rem_1fr_auto] sm:items-center sm:gap-8 sm:px-3 sm:py-9 lg:grid-cols-[5rem_1.1fr_0.9fr_auto] lg:gap-10">
                  <span className="font-sans text-[0.5625rem] font-semibold tracking-[0.18em] text-gold-dark transition-colors duration-500 group-hover:text-gold-light">
                    {chapter.number}
                  </span>

                  <span>
                    <span className="block font-display text-[1.8rem] leading-[1.05] tracking-[-0.02em] text-forest-deep transition-colors duration-500 group-hover:text-cream sm:text-[2.25rem] lg:text-[2.6rem]">
                      {chapter.title}
                    </span>
                    <span className="mt-2 block text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-forest/70 transition-colors duration-500 group-hover:text-cream/75 sm:hidden">
                      {chapter.meta}
                    </span>
                  </span>

                  <span className="hidden max-w-sm text-[0.8125rem] leading-[1.8] text-ink/70 transition-colors duration-500 group-hover:text-cream/80 lg:block">
                    {chapter.description}
                  </span>

                  <span className="hidden flex-col items-end gap-3 sm:flex">
                    <span className="text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-forest/70 transition-colors duration-500 group-hover:text-cream/75">
                      {chapter.meta}
                    </span>
                    <span className="flex size-10 items-center justify-center rounded-full border border-forest/20 text-forest/70 transition-all duration-500 ease-silk group-hover:border-gold group-hover:bg-gold group-hover:text-forest-deep lg:size-12">
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.25}
                      />
                    </span>
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
