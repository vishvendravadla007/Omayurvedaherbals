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
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            {values.eyebrow}
          </p>
          <h2
            id="values-heading"
            className="mt-1.5 text-display-xs text-forest-deep sm:text-display-sm"
          >
            {values.title}
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {values.items.map((value) => (
            <article
              key={value.title}
              className="flex flex-col rounded-lg border border-forest/12 bg-white p-6"
            >
              <h3 className="font-display text-xl text-forest-deep">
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
