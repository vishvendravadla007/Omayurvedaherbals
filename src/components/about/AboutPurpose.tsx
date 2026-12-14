import { LeafGlyph } from "@/components/brand/Botanical";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutContent } from "@/content/about";

export function AboutPurpose() {
  const { purpose } = aboutContent;
  const { why, missionVision } = purpose;

  const statements = [
    { label: missionVision.missionLabel, body: missionVision.mission },
    { label: missionVision.visionLabel, body: missionVision.vision },
  ];

  return (
    <section
      aria-labelledby="purpose-heading"
      className="relative overflow-hidden bg-cream-deep py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-48 top-0 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.16),transparent_65%)]" />
        <div className="absolute -right-20 bottom-0 size-[34rem] rounded-full border border-forest/[0.06]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-forest/15 to-transparent" />
      </div>

      <div className="container-site relative">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel index="03">{why.eyebrow}</SectionLabel>
            <h2
              id="purpose-heading"
              className="mt-6 max-w-[13ch] text-display-xs text-forest-deep sm:text-display-sm"
            >
              {why.titleBefore}{" "}
              <span className="font-accent-italic text-gold-dark">{why.titleAccent}</span>
              {why.titleAfter}
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-md text-[0.9375rem] leading-[1.9] text-ink/70">
              {why.body}
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {why.items.map((item) => (
            <StaggerItem key={item.number} className="h-full">
              <article className="flex h-full flex-col rounded-[1.75rem] border border-forest/10 bg-white p-7 shadow-[0_24px_54px_-46px_rgba(36,92,56,0.4)] sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-sans text-[0.5625rem] font-semibold tracking-[0.18em] text-gold-dark">
                    {item.number}
                  </span>
                  <LeafGlyph className="size-4 text-forest/25" />
                </div>

                <h3 className="mt-12 font-display text-[1.7rem] leading-tight text-forest-deep sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.8125rem] leading-[1.8] text-ink/70">
                  {item.body}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-8 block h-px w-8 bg-gold"
                />
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-10 grid gap-4 overflow-hidden rounded-[2rem] lg:grid-cols-2 lg:gap-5">
          {statements.map((statement, index) => (
            <Reveal
              key={statement.label}
              delay={index * 0.08}
              className="rounded-[1.75rem] border border-forest/10 bg-[linear-gradient(140deg,#ffffff_0%,#f6faf1_100%)] p-7 sm:p-9"
            >
              <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                {statement.label}
              </p>
              <p className="mt-4 max-w-lg font-display text-[1.6rem] leading-[1.35] text-forest-deep/90 sm:text-[1.85rem]">
                {statement.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
