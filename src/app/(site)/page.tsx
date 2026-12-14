import type { Metadata } from "next";

import { BrandIntroSection } from "@/components/home/BrandIntroSection";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { CollectionPreview } from "@/components/home/CollectionPreview";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import { HomeHero } from "@/components/home/HomeHero";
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
    title: "OM AYURVEDA HERBALS | Ayurvedic & Herbal Formulations",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "OM AYURVEDA HERBALS | Ayurvedic & Herbal Formulations",
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CategoryStrip />
      <CollectionPreview />
      <BrandIntroSection />
      <ContactCtaSection />
    </>
  );
}
