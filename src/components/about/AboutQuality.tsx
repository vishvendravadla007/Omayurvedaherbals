import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutContent } from "@/content/about";

export function AboutQuality() {
  const { quality } = aboutContent;

  return (
    <section
      aria-labelledby="quality-heading"
      className="bg-cream-light py-section"
    >
      <div className="container-site grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
        <div>
          <SectionLabel>{quality.eyebrow}</SectionLabel>
          <h2
            id="quality-heading"
            className="mt-3 max-w-md text-display-xs text-forest-deep sm:text-display-sm"
          >
            {quality.titleBefore}{" "}
            <span className="font-accent-italic text-forest">
              {quality.titleAccent}
            </span>
            {quality.titleAfter}
          </h2>
          <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink-muted">
            {quality.body}
          </p>
          <p className="mt-4 max-w-md text-xs leading-relaxed text-ink-muted">
            {quality.footnote}
          </p>
        </div>

        <div className="rounded-2xl border border-forest/12 bg-cream p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-label text-gold-dark">
            {quality.panelTitle}
          </p>
          <p className="mt-1 font-display text-2xl text-forest-deep">
            {quality.panelNote}
          </p>

          <ul className="mt-5 divide-y divide-forest/10">
            {quality.items.map((item) => (
              <li
                key={item.title}
                className="flex items-center justify-between gap-4 py-3.5 text-sm"
              >
                <span className="font-medium text-ink">{item.title}</span>
                <span className="shrink-0 rounded-full border border-forest/15 bg-white px-3 py-1 text-xs font-medium text-ink-muted">
                  {item.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
