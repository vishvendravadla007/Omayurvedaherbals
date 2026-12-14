import { LeafGlyph } from "@/components/brand/Botanical";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutContent } from "@/content/about";

export function AboutValues() {
  const { values } = aboutContent;

  return (
    <section
      aria-labelledby="values-heading"
      className="relative overflow-hidden border-y border-forest/10 bg-cream-light py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-12 size-[32rem] rounded-full border border-forest/[0.05]"
      />

      <div className="container-site relative">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel index="02">{values.eyebrow}</SectionLabel>
            <h2
              id="values-heading"
              className="mt-6 max-w-[12ch] text-display-xs text-forest-deep sm:text-display-sm"
            >
              {values.titleBefore}{" "}
              <span className="font-accent-italic text-gold-dark">
                {values.titleAccent}
              </span>
              {values.titleAfter}
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-md text-[0.9375rem] leading-[1.9] text-ink/70">
              {values.body}
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-forest/10 bg-forest/10 sm:grid-cols-3">
          {values.items.map((value) => (
            <StaggerItem key={value.number} className="h-full">
              <article className="flex h-full flex-col bg-cream-light p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-sans text-[0.5625rem] font-semibold tracking-[0.18em] text-gold-dark">
                    {value.number}
                  </span>
                  <LeafGlyph className="size-4 text-forest/30" />
                </div>

                <h3 className="mt-14 font-display text-[1.7rem] leading-tight text-forest-deep sm:text-3xl">
                  {value.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.8125rem] leading-[1.8] text-ink/65">
                  {value.body}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-8 block h-px w-8 bg-gold/60"
                />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
