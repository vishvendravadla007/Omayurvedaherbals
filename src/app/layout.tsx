import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Toaster } from "sonner";

import { siteConfig } from "@/config/site";

import "./globals.css";

const display = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const sans = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "OM AYURVEDA HERBALS | Ayurvedic & Herbal Formulations",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "OM AYURVEDA HERBALS",
    "Ayurvedic products",
    "herbal products",
    "Ayurvedic capsules",
    "Ayurvedic oils",
    "Ayurvedic syrups",
    "herbal blends",
    "Nizamabad",
  ],
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  openGraph: {
    type: "website",
    locale: "en",
    siteName: siteConfig.name,
    title: "OM AYURVEDA HERBALS | Ayurvedic & Herbal Formulations",
    description: siteConfig.description,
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
    title: "OM AYURVEDA HERBALS | Ayurvedic & Herbal Formulations",
    description: siteConfig.description,
    images: ["/images/og/omayurveda-og.png"],
  },
  robots: {
    index: siteConfig.seo.allowIndexing,
    follow: siteConfig.seo.allowIndexing,
    googleBot: {
      index: siteConfig.seo.allowIndexing,
      follow: siteConfig.seo.allowIndexing,
    },
  },
  referrer: "origin-when-cross-origin",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F1" },
    { media: "(prefers-color-scheme: dark)", color: "#FAF8F1" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body id="top" className="min-h-[100svh] overflow-x-hidden bg-cream text-ink">
        {children}
        <Toaster
          position="top-center"
          theme="light"
          toastOptions={{
            style: {
              background: "#FFFFFF",
              color: "#292D29",
              border: "1px solid #E0DAC8",
              fontFamily: "var(--font-sans)",
            },
          }}
        />
      </body>
    </html>
  );
}
