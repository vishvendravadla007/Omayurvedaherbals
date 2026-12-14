import { aboutContent } from "@/content/about";

export function AboutStory() {
  const { story } = aboutContent;

  return (
    <section aria-labelledby="story-heading" className="bg-cream py-section">
      <div className="container-site grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            {story.eyebrow}
          </p>
          <h2
            id="story-heading"
            className="text-display-xs text-forest-deep sm:text-display-sm"
          >
            {story.title}
          </h2>
          <p className="text-base font-medium leading-relaxed text-forest-deep">
            {story.lead}
          </p>
          {story.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-[0.9375rem] leading-relaxed text-ink-muted"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-forest/12 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
              {story.missionLabel}
            </p>
            <p className="mt-2 font-display text-lg leading-snug text-forest-deep">
              {story.mission}
            </p>
          </div>

          <div className="rounded-lg border border-forest/12 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
              {story.visionLabel}
            </p>
            <p className="mt-2 font-display text-lg leading-snug text-forest-deep">
              {story.vision}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
