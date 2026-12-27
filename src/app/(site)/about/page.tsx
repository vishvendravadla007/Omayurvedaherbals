import type { Metadata } from "next";

import { AboutQuality } from "@/components/about/AboutQuality";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutValues } from "@/components/about/AboutValues";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: {
    absolute: "About OM AYURVEDA HERBALS | Nizamabad, Telangana",
  },
  description:
    "Learn about OM AYURVEDA HERBALS in Nizamabad, Telangana — our product range across capsules, tablets, oils, syrups, and herbal blends, and direct customer care.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    locale: "en",
    url: "/about",
    siteName: siteConfig.name,
    title: "About OM AYURVEDA HERBALS | Nizamabad, Telangana",
    description:
      "Learn about OM AYURVEDA HERBALS in Nizamabad, Telangana — our product range across capsules, tablets, oils, syrups, and herbal blends, and direct customer care.",
    images: [
      {
        url: "/images/og/omayurveda-og.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About OM AYURVEDA HERBALS | Nizamabad, Telangana",
    description:
      "Learn about OM AYURVEDA HERBALS in Nizamabad, Telangana — our product range across capsules, tablets, oils, syrups, and herbal blends, and direct customer care.",
    images: ["/images/og/omayurveda-og.png"],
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
          <h1
            id="about-heading"
            className="max-w-2xl text-display-md text-forest-deep"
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
