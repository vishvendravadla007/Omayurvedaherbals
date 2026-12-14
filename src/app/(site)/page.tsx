import type { Metadata } from "next";

import { ChaptersSection } from "@/components/home/ChaptersSection";
import { CollectionPreview } from "@/components/home/CollectionPreview";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import { ExperienceTeaser } from "@/components/home/ExperienceTeaser";
import { HomeHero } from "@/components/home/HomeHero";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { ValueMarquee } from "@/components/home/ValueMarquee";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en",
    url: "/",
    siteName: siteConfig.name,
    title: "Omayurveda Herbals | Ayurvedic & Herbal Wellness",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Omayurveda Herbals | Ayurvedic & Herbal Wellness",
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ValueMarquee />
      <PhilosophySection />
      <CollectionPreview />
      <WhyChooseUs />
      <ExperienceTeaser />
      <ChaptersSection />
      <ContactCtaSection />
    </>
  );
}
