import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";

import { siteConfig } from "@/config/site";

import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const accent = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["italic"],
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Omayurveda Herbals | Ayurvedic & Herbal Wellness",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Omayurveda Herbals",
    "Ayurvedic products",
    "herbal products",
    "Ayurvedic capsules",
    "Ayurvedic oils",
    "Ayurvedic syrups",
    "herbal blends",
    "everyday wellness",
  ],
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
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
    { media: "(prefers-color-scheme: light)", color: "#FFFCF5" },
    { media: "(prefers-color-scheme: dark)", color: "#FFFCF5" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${accent.variable}`}
    >
      <body id="top" className="min-h-[100svh] overflow-x-hidden bg-cream text-ink">
        {children}
        <Toaster
          position="top-center"
          theme="light"
          toastOptions={{
            style: {
              background: "#FFFFFF",
              color: "#303B31",
              border: "1px solid #E2E9DC",
              fontFamily: "var(--font-sans)",
            },
          }}
        />
      </body>
    </html>
  );
}
