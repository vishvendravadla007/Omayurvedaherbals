/**
 * Central business configuration.
 *
 * Contact details, navigation and policy links live here so they can later be
 * replaced by Supabase-backed site settings without touching components.
 */
export const siteConfig = {
  name: "OM AYURVEDA HERBALS",
  shortName: "Om Ayurveda Herbals",
  description:
    "Explore Ayurvedic products from OM AYURVEDA HERBALS, a Nizamabad-based range of capsules, granules, oils, roll-ons, syrups, powders and herbal tea.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/+$/,
    "",
  ),
  contact: {
    phoneDisplay: "+91 98488 78029",
    phoneLocal: "98488 78029",
    phoneHref: "+919848878029",
    email: "omayurvedah@gmail.com",
    whatsappNumber: "919848878029",
    whatsappDisplay: "+91 98488 78029",
    defaultMessage:
      "Hello OM Ayurveda Herbals, I would like to know more about your products.",
  },
  address: {
    line1: "Kanteshwar, Near TRS Bhavan",
    city: "Nizamabad",
    state: "Telangana",
    postalCode: "503002",
    country: "India",
  },
  manufacturer: {
    name: "Ayur Gen Herbals",
    address: "Prasanth Nagar, Kukatpally, Hyderabad - 500 072",
    licence: "T-1962/AYUR",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Our Products", href: "/products" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  socials: [
    {
      label: "Instagram",
      href: "#",
      note: "Instagram profile link to be added.",
    },
    {
      label: "Facebook",
      href: "#",
      note: "Facebook profile link to be added.",
    },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Disclaimer", href: "/terms" },
  ],
} as const;

export const fullAddress = `${siteConfig.address.line1}, ${siteConfig.address.city}, ${siteConfig.address.state} - ${siteConfig.address.postalCode}, ${siteConfig.address.country}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
