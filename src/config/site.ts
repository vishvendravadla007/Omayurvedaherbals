/**
 * Single source of truth for OM AYURVEDA HERBALS brand, contact, and site-wide settings.
 */

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://omayurvedaherbals.com";

const DEFAULT_WHATSAPP_NUMBER = "919848878029";
const whatsappNumber =
  (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "") ||
  DEFAULT_WHATSAPP_NUMBER;

const fullAddress =
  "Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana - 503002, India";

export const siteConfig = {
  name: "OM AYURVEDA HERBALS",
  shortName: "OM AYURVEDA HERBALS",
  tagline: "Ayurvedic & Herbal Formulations for Everyday Wellness",
  description:
    "Explore eighteen Ayurvedic and herbal formulations from OM AYURVEDA HERBALS — capsules, tablets, oils, syrups, and herbal powders & blends with direct WhatsApp ordering.",
  url: siteUrl,
  locale: "en",

  brand: {
    logo: {
      supplied: true,
      src: "/images/logo/omayurveda-logo.png",
      srcOnDark: "",
      alt: "OM AYURVEDA HERBALS",
      width: 452,
      height: 500,
    },
    favicon: "/favicon.ico",
  },

  contact: {
    phone: {
      value: "+91 98488 78029",
      display: "+91 98488 78029",
      href: "tel:+919848878029",
    },
    whatsapp: {
      value: whatsappNumber,
      display: "+91 98488 78029",
    },
    email: {
      value: "omayurvedah@gmail.com",
      display: "omayurvedah@gmail.com",
      href: "mailto:omayurvedah@gmail.com",
    },
    address: {
      lines: [
        "OM AYURVEDA HERBALS",
        "Kanteshwar, Near TRS Bhavan,",
        "Nizamabad, Telangana - 503002, India.",
      ],
      value: fullAddress,
      display: fullAddress,
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Kanteshwar%2C+Near+TRS+Bhavan%2C+Nizamabad%2C+Telangana+503002%2C+India",
    },
  },

  /** No social media URLs have been provided; none are invented. */
  social: [] as { label: string; href: string }[],

  seo: {
    allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  },
};

export type SiteConfig = typeof siteConfig;
