import { VisionMissionValues } from "@/components/about/VisionMissionValues";
import { aboutContent } from "@/content/about";

export function AboutValues() {
  const { values } = aboutContent;

  return (
    <section
      aria-labelledby="values-heading"
      className="border-y border-forest/10 bg-cream-deep py-section"
    >
      <div className="container-site">
        <div className="mx-auto max-w-xl text-center">
          <h2
            id="values-heading"
            className="text-display-xs text-forest-deep sm:text-display-sm"
          >
            {values.title}
          </h2>
        </div>

        <VisionMissionValues className="mt-8" />
      </div>
    </section>
  );
}
