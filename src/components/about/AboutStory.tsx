import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutContent } from "@/content/about";

export function AboutStory() {
  const { story } = aboutContent;

  return (
    <section
      aria-labelledby="story-heading"
      className="relative overflow-hidden bg-cream py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-full max-w-site justify-center border-x border-forest/[0.04] lg:flex"
      />

      <div className="container-site relative grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
        <div className="self-start lg:sticky lg:top-32">
          <Reveal>
            <SectionLabel index="01">{story.eyebrow}</SectionLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              id="story-heading"
              className="mt-6 max-w-[10ch] text-display-xs text-forest-deep sm:text-display-sm"
            >
              {story.titleBefore}{" "}
              <span className="font-accent-italic text-gold-dark">
                {story.titleAccent}
              </span>
              {story.titleAfter}
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-9 max-w-[19rem] border-t border-forest/10 pt-5">
              <p className="text-[0.5rem] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                {story.statusTitle}
              </p>
              <p className="mt-2 font-display text-2xl leading-tight text-forest-deep">
                {story.statusValue}
              </p>
              <p className="mt-3 text-[0.6875rem] leading-relaxed text-ink/65">
                {story.statusNote}
              </p>
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="shrink-0 rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {story.placeholderLabel}
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-forest/10"
              />
            </div>

            <p className="mt-7 max-w-[38rem] font-display text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.25] text-forest-deep">
              {story.lead}
            </p>
          </Reveal>

          <div className="mt-8 max-w-[34rem] space-y-5">
            {story.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={0.08 + index * 0.06}>
                <p className="text-[0.9375rem] leading-[1.9] text-ink/70">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <blockquote className="mt-10 border-l border-gold/50 pl-6">
              <p className="max-w-lg font-display text-3xl leading-tight text-forest">
                <span aria-hidden="true">“</span>
                {story.quote}
                <span aria-hidden="true">”</span>
              </p>
              <cite className="mt-3 block text-[0.5625rem] font-semibold uppercase not-italic tracking-[0.22em] text-ink/65">
                {story.quoteNote}
              </cite>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
