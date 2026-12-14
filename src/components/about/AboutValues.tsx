import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutContent } from "@/content/about";

export function AboutValues() {
  const { values } = aboutContent;

  return (
    <section
      aria-labelledby="values-heading"
      className="border-y border-forest/10 bg-cream-deep py-section"
    >
      <div className="container-site">
        <div className="max-w-xl">
          <SectionLabel>{values.eyebrow}</SectionLabel>
          <h2
            id="values-heading"
            className="mt-3 text-display-xs text-forest-deep sm:text-display-sm"
          >
            {values.titleBefore}{" "}
            <span className="font-accent-italic text-forest">
              {values.titleAccent}
            </span>
            {values.titleAfter}
          </h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
            {values.body}
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {values.items.map((value) => (
            <article
              key={value.number}
              className="flex flex-col rounded-2xl border border-forest/12 bg-white p-6"
            >
              <span className="text-xs font-semibold uppercase tracking-label text-gold-dark">
                {value.number}
              </span>
              <h3 className="mt-4 font-display text-xl text-forest-deep">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {value.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
