import type { Metadata } from "next";

import { BrandIntroSection } from "@/components/home/BrandIntroSection";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { CollectionPreview } from "@/components/home/CollectionPreview";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import { HomeHero } from "@/components/home/HomeHero";
import { OffersBanner } from "@/components/home/OffersBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import {
  getStorefrontBusinessSettings,
  getStorefrontCatalogue,
  getStorefrontHomepageContent,
} from "@/lib/data/storefront";
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "OM AYURVEDA HERBALS | Ayurvedic & Herbal Products, Nizamabad",
  },
  description:
    "OM AYURVEDA HERBALS in Nizamabad, Telangana — Ayurvedic and herbal capsules, tablets, oils, syrups, and powders with clear INR pricing and simple online ordering.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en",
    url: "/",
    siteName: siteConfig.name,
    title: "OM AYURVEDA HERBALS | Ayurvedic & Herbal Products, Nizamabad",
    description:
      "OM AYURVEDA HERBALS in Nizamabad, Telangana — Ayurvedic and herbal capsules, tablets, oils, syrups, and powders with clear INR pricing and simple online ordering.",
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
    title: "OM AYURVEDA HERBALS | Ayurvedic & Herbal Products, Nizamabad",
    description:
      "OM AYURVEDA HERBALS in Nizamabad, Telangana — Ayurvedic and herbal capsules, tablets, oils, syrups, and powders with clear INR pricing and simple online ordering.",
    images: ["/images/og/omayurveda-og.png"],
  },
};

export default async function HomePage() {
  const [settings, homepage, catalogue] = await Promise.all([
    getStorefrontBusinessSettings(),
    getStorefrontHomepageContent(),
    getStorefrontCatalogue(),
  ]);

  const seoBusiness = {
    businessName: settings.businessName,
    url: siteConfig.url,
    logoUrl: settings.logoUrl,
    description: siteConfig.description,
    phoneDisplay: settings.phoneDisplay,
    email: settings.email,
    socialLinks: settings.socialLinks,
  };

  return (
    <>
      <JsonLd data={buildOrganizationJsonLd(seoBusiness)} />
      <JsonLd data={buildWebSiteJsonLd(seoBusiness)} />
      {homepage.showOffers && homepage.promotionalBannerEnabled ? (
        <OffersBanner
          offers={catalogue.activeOffers}
          bannerText={homepage.promotionalBannerText}
        />
      ) : null}

      <HomeHero homepage={homepage} products={catalogue.products} />

      {homepage.showCategories ? (
        <CategoryStrip
          categories={catalogue.categories}
          products={catalogue.products}
        />
      ) : null}

      {homepage.showFeatured ? (
        <CollectionPreview
          products={catalogue.products}
          categories={catalogue.categories}
          homepage={homepage}
        />
      ) : null}

      {homepage.showBrandIntro ? (
        <BrandIntroSection homepage={homepage} />
      ) : null}

      {homepage.showContact ? <ContactCtaSection settings={settings} /> : null}
    </>
  );
}
