import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutContent } from "@/content/about";

export function AboutStory() {
  const { story, purpose } = aboutContent;

  return (
    <section
      aria-labelledby="story-heading"
      className="bg-cream py-section"
    >
      <div className="container-site grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-14">
        <div className="space-y-4">
          <SectionLabel>{story.eyebrow}</SectionLabel>
          <h2
            id="story-heading"
            className="text-display-xs text-forest-deep sm:text-display-sm"
          >
            {story.titleBefore}{" "}
            <span className="font-accent-italic text-forest">
              {story.titleAccent}
            </span>
            {story.titleAfter}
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
          <div className="rounded-2xl border border-forest/12 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-label text-gold-dark">
              {purpose.missionVision.missionLabel}
            </p>
            <p className="mt-2 font-display text-xl leading-snug text-forest-deep">
              {purpose.missionVision.mission}
            </p>
          </div>

          <div className="rounded-2xl border border-forest/12 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-label text-gold-dark">
              {purpose.missionVision.visionLabel}
            </p>
            <p className="mt-2 font-display text-xl leading-snug text-forest-deep">
              {purpose.missionVision.vision}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
