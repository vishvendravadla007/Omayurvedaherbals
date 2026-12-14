/**
 * Single source of truth for brand, contact and site-wide settings.
 *
 * PLACEHOLDERS: no real phone number, email, address or social profiles have
 * been supplied yet. Empty values are rendered with an explicit "to be added"
 * treatment so they can never be mistaken for real business information.
 */

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://omayurvedaherbals.com";

const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").trim();

export const siteConfig = {
  name: "Omayurveda Herbals",
  shortName: "Omayurveda",
  tagline: "Nature’s Wisdom. Your Everyday Wellness.",
  description:
    "Explore eleven Ayurvedic and herbal products from Omayurveda Herbals — capsules, tablets, oils, syrups and powders, with prices in INR.",
  url: siteUrl,
  locale: "en",

  brand: {
    /**
     * ORIGINAL LOGO
     * ------------------------------------------------------------------
     * Supplied by the client and integrated in its real colours. The
     * transparent PNG is cropped from the original artwork; the untouched
     * source file is kept alongside it.
     *
     * To replace it later:
     *   1. Save the new file to /public/images/logo/
     *   2. Update `src`, `width` and `height` below.
     *   3. If a light-on-dark variant is supplied, add it as `srcOnDark`;
     *      it will be used directly instead of the cream plaque.
     */
    logo: {
      supplied: true,
      src: "/images/logo/omayurveda-logo.png",
      srcOnDark: "",
      alt: "Omayurveda Herbals",
      width: 452,
      height: 500,
    },
    favicon: "/favicon.ico",
  },

  contact: {
    phone: {
      value: "",
      display: "Phone number being confirmed",
    },
    whatsapp: {
      value: whatsappNumber,
      display: whatsappNumber ? "WhatsApp enquiry" : "Number being confirmed",
    },
    email: {
      value: "",
      display: "Email address being confirmed",
    },
    address: {
      value: "",
      display: "Business address being confirmed",
      mapsUrl: "",
    },
    hours: {
      value: "",
      display: "Opening hours being confirmed",
    },
  },

  /** Social profiles have not been supplied. No links are invented. */
  social: [] as { label: string; href: string }[],

  seo: {
    allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  },
};

export type SiteConfig = typeof siteConfig;
