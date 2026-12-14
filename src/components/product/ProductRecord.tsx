import { LeafGlyph } from "@/components/brand/Botanical";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { catalogueContent, formatPrice, type CatalogueStudy } from "@/content/catalogue";

const { detail } = catalogueContent;

export function ProductRecord({ study }: { study: CatalogueStudy }) {
  const { about, register } = detail;

  const registerRows = register.rows.map((row) => {
    if (row.label === "Product name") {
      return { ...row, value: study.name };
    }
    if (row.label === "Format & pack") {
      return { ...row, value: `${study.format} · ${study.pack}` };
    }
    if (row.label === "Price") {
      return { ...row, value: formatPrice(study.price) };
    }
    return row;
  });

  return (
    <section
      aria-labelledby="record-heading"
      className="relative overflow-hidden border-y border-forest/10 bg-cream-light py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-16 size-[34rem] rounded-full border border-forest/[0.05]"
      />

      <div className="container-site relative">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-32">
            <Reveal>
              <SectionLabel index="01">{about.eyebrow}</SectionLabel>
              <h2
                id="record-heading"
                className="mt-6 max-w-[11ch] text-display-xs text-forest-deep sm:text-display-sm"
              >
                {about.titleBefore}{" "}
                <span className="font-accent-italic text-gold-dark">
                  {about.titleAccent}
                </span>
                {about.titleAfter}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-md font-display text-[1.6rem] leading-[1.3] text-forest">
                {about.lead}
              </p>
            </Reveal>

            <div className="mt-5 max-w-md space-y-4">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={0.12 + index * 0.06}>
                  <p className="text-[0.875rem] leading-[1.85] text-ink/70">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.22}>
              <blockquote className="mt-8 border-l border-gold/50 pl-5">
                <p className="max-w-sm font-accent-italic text-2xl leading-snug text-forest">
                  “{about.quote}”
                </p>
                <cite className="mt-2 block text-[0.5rem] font-semibold uppercase not-italic tracking-[0.2em] text-ink/65">
                  {about.quoteNote}
                </cite>
              </blockquote>
            </Reveal>
          </div>

          <div>
            <Reveal y={30}>
              <div className="rounded-[2rem] border border-forest/10 bg-cream p-6 shadow-[0_24px_80px_-55px_rgba(4,31,25,0.5)] sm:p-8">
                <div className="flex items-start justify-between gap-5 border-b border-forest/10 pb-6">
                  <div>
                    <p className="eyebrow text-gold-dark">
                      {register.eyebrow}
                    </p>
                    <h3 className="mt-2.5 max-w-[18ch] font-display text-[1.8rem] leading-tight text-forest-deep sm:text-3xl">
                      {register.titleBefore}{" "}
                      <span className="font-accent-italic text-gold-dark">
                        {register.titleAccent}
                      </span>
                      {register.titleAfter}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/[0.07] text-gold-dark"
                  >
                    <LeafGlyph className="size-4" />
                  </span>
                </div>

                <p className="mt-5 text-[0.875rem] leading-[1.8] text-ink/70">
                  {register.body}
                </p>

                <ul className="mt-6 divide-y divide-forest/10">
                  {registerRows.map((row) => {
                    const supplied = row.status === "supplied";
                    return (
                      <li
                        key={row.label}
                        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3.5"
                      >
                        <span className="text-[0.8125rem] leading-relaxed text-ink/75">
                          {row.label}
                        </span>
                        <span className="flex items-center gap-2.5">
                          <span className="max-w-[15rem] text-right font-accent-italic text-base leading-snug text-ink/65">
                            {row.value}
                          </span>
                          <span
                            className={
                              supplied
                                ? "rounded-full border border-gold/40 bg-gold/[0.12] px-2.5 py-1 text-[0.4375rem] font-semibold uppercase tracking-[0.14em] text-gold-dark"
                                : "rounded-full border border-forest/15 bg-forest/[0.035] px-2.5 py-1 text-[0.4375rem] font-semibold uppercase tracking-[0.14em] text-forest-deep/85"
                            }
                          >
                            {supplied
                              ? register.statusSupplied
                              : register.statusPending}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-5 border-t border-forest/10 pt-4 text-[0.625rem] leading-relaxed text-ink/65">
                  {register.footnote}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
