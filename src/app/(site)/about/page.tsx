import type { Metadata } from "next";

import { AboutQuality } from "@/components/about/AboutQuality";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutValues } from "@/components/about/AboutValues";
import { ChapterCta } from "@/components/ui/ChapterCta";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: {
    absolute: "About Omayurveda Herbals | Story, Values & Quality",
  },
  description:
    "Learn about Omayurveda Herbals, an Ayurvedic and herbal wellness brand guided by respect for nature, clear information and careful presentation.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const { hero, cta } = aboutContent;

  return (
    <>
      <section
        aria-labelledby="about-heading"
        className="border-b border-forest/10 bg-cream-deep py-12 sm:py-16"
      >
        <div className="container-site">
          <SectionLabel>{hero.eyebrow}</SectionLabel>
          <h1
            id="about-heading"
            className="mt-3 max-w-2xl text-display-md text-forest-deep"
          >
            {hero.titleBefore}{" "}
            <span className="font-accent-italic text-forest">
              {hero.titleAccent}
            </span>
            {hero.titleAfter}
          </h1>
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            {hero.description}
          </p>
        </div>
      </section>

      <AboutStory />
      <AboutValues />
      <AboutQuality />

      <ChapterCta
        id="about-cta-heading"
        eyebrow={cta.eyebrow}
        title={
          <>
            {cta.titleBefore}{" "}
            <span className="font-accent-italic text-forest">
              {cta.titleAccent}
            </span>
            {cta.titleAfter}
          </>
        }
        body={cta.body}
        primary={cta.primary}
        secondary={cta.secondary}
      />
    </>
  );
}
