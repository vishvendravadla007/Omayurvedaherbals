import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutContent } from "@/content/about";

export function AboutStory() {
  const { story, values } = aboutContent;

  return (
    <section aria-labelledby="story-heading" className="bg-cream py-section">
      <div className="container-site grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
        <div className="space-y-4">
          <SectionLabel>{story.eyebrow}</SectionLabel>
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

        <div className="rounded-lg border border-forest/12 bg-white p-6">
          <SectionLabel>{values.eyebrow}</SectionLabel>
          <div className="mt-4 divide-y divide-forest/12">
            {values.items.map((item) => (
              <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                <h3 className="font-display text-lg font-medium text-forest-deep">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
