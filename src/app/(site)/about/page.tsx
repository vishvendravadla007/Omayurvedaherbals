import type { Metadata } from "next";

import { AboutQuality } from "@/components/about/AboutQuality";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutValues } from "@/components/about/AboutValues";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: {
    absolute: "About OM AYURVEDA HERBALS | Nizamabad, Telangana",
  },
  description:
    "Learn about OM AYURVEDA HERBALS in Nizamabad, Telangana — our product range across capsules, tablets, oils, syrups, and herbal blends, and direct WhatsApp ordering.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const { hero } = aboutContent;

  return (
    <>
      <section
        aria-labelledby="about-heading"
        className="border-b border-forest/10 bg-cream-deep py-10 sm:py-12"
      >
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            {hero.eyebrow}
          </p>
          <h1
            id="about-heading"
            className="mt-1.5 max-w-2xl text-display-md text-forest-deep"
          >
            {hero.title}
          </h1>
          <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            {hero.description}
          </p>
        </div>
      </section>

      <AboutStory />
      <AboutValues />
      <AboutQuality />
    </>
  );
}
