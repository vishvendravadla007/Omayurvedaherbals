import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "./globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { siteConfig } from "@/config/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/brand/logo.png`,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phoneHref,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.line1,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.postalCode,
    addressCountry: "IN",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "OM AYURVEDA HERBALS | Ayurvedic Wellness from Nizamabad",
    template: "%s | OM AYURVEDA HERBALS",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "OM Ayurveda Herbals",
    "Ayurvedic products Nizamabad",
    "Ayurvedic capsules",
    "herbal syrups",
    "Ayurvedic oils",
    "herbal tea",
    "Ayur Gen Herbals",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title: "OM AYURVEDA HERBALS | Ayurvedic Wellness from Nizamabad",
    description: siteConfig.description,
    images: [
      {
        url: "/images/brand/logo-original.jpg",
        width: 1024,
        height: 1024,
        alt: "OM Ayurveda Herbals logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OM AYURVEDA HERBALS | Ayurvedic Wellness from Nizamabad",
    description: siteConfig.description,
    images: ["/images/brand/logo-original.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F3E8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Skip to content
        </a>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </body>
    </html>
  );
}
