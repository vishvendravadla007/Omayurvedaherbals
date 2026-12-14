import { LeafGlyph } from "@/components/brand/Botanical";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutContent } from "@/content/about";

export function AboutQuality() {
  const { quality } = aboutContent;

  return (
    <section
      aria-labelledby="quality-heading"
      className="relative overflow-hidden bg-cream py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 hidden lg:block"
      >
        <div className="arch size-[34rem] border border-forest/[0.06]" />
        <div className="arch absolute inset-8 border border-gold/15" />
      </div>

      <div className="container-site relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
        <div>
          <Reveal>
            <SectionLabel index="04">{quality.eyebrow}</SectionLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              id="quality-heading"
              className="mt-6 max-w-[13ch] text-display-xs text-forest-deep sm:text-display-sm"
            >
              {quality.titleBefore}{" "}
              <span className="font-accent-italic text-gold-dark">
                {quality.titleAccent}
              </span>
              {quality.titleAfter}
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-[0.9375rem] leading-[1.9] text-ink/70">
              {quality.body}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-8 flex max-w-md items-start gap-3 border-t border-forest/10 pt-5 text-[0.625rem] leading-relaxed text-ink/65">
              <LeafGlyph className="mt-0.5 size-3.5 shrink-0 text-gold-dark/70" />
              {quality.footnote}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="rounded-[2rem] border border-forest/10 bg-cream-light p-7 shadow-[0_24px_80px_-55px_rgba(4,31,25,0.45)] sm:p-9">
            <div className="flex items-start gap-4 border-b border-forest/10 pb-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/[0.07] text-gold-dark">
                <LeafGlyph className="size-4" />
              </span>
              <div>
                <p className="eyebrow text-ink/70">{quality.panelTitle}</p>
                <p className="mt-1.5 font-display text-2xl leading-tight text-forest-deep">
                  {quality.panelNote}
                </p>
              </div>
            </div>

            <ul className="divide-y divide-forest/10">
              {quality.items.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <span className="text-[0.8125rem] leading-relaxed text-ink/75">
                    {item.title}
                  </span>
                  <span className="shrink-0 rounded-full border border-forest/15 px-2.5 py-1 text-[0.4375rem] font-semibold uppercase tracking-[0.16em] text-ink/70">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[0.5625rem] uppercase tracking-[0.18em] text-ink/65">
              Every entry published only when verified
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
