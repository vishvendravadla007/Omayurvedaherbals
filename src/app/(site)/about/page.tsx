import type { Metadata } from "next";

import { AboutHero } from "@/components/about/AboutHero";
import { AboutPurpose } from "@/components/about/AboutPurpose";
import { AboutQuality } from "@/components/about/AboutQuality";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutValues } from "@/components/about/AboutValues";
import { ChapterCta } from "@/components/ui/ChapterCta";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: {
    absolute: "About Omayurveda Herbals | Story, Values & Quality",
  },
  description:
    "Learn about Omayurveda Herbals, an Ayurvedic and herbal wellness brand guided by respect for nature, clear information and careful presentation.",
};

export default function AboutPage() {
  const { cta } = aboutContent;

  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutPurpose />
      <AboutQuality />
      <ChapterCta
        id="about-cta-heading"
        eyebrow={cta.eyebrow}
        title={
          <>
            {cta.titleBefore}{" "}
            <span className="font-accent-italic text-gold-dark">{cta.titleAccent}</span>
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
