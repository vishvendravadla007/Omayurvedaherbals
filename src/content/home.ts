/**
 * Homepage copy, kept separate from presentation so it can be edited without
 * touching layout code.
 *
 * The collection preview uses the supplied product photography and prices.
 * No history, certifications, manufacturing claims, ingredients or medical
 * benefits have been invented.
 */

export const homeContent = {
  hero: {
    eyebrow: "Omayurveda Herbals",
    headline: {
      lead: "Nature’s Wisdom.",
      accent: "Everyday Ayurvedic Wellness.",
    },
    subheading:
      "Explore our collection of Ayurvedic and herbal formulations — presented in their original packaging with clear pricing in INR.",
    primaryCta: { label: "Shop Products", href: "/products" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
    tagline: "Nature’s Wisdom. Your Everyday Wellness.",
  },
  collection: {
    eyebrow: "Featured Products",
    title: "Selected formulations from our range",
    body: "Each product is shown in its original packaging with transparent pricing. Select any item to view its details or enquire directly.",
    cta: { label: "View All Products", href: "/products" },
    featuredSlugs: [
      "ashwagandha-capsules",
      "ortho-gen-relax-oil",
      "b-safe-syrup",
      "moringa-capsules",
    ],
  },
  about: {
    eyebrow: "About the Brand",
    title: "Rooted in Ayurveda, presented with clarity",
    body: "Omayurveda Herbals brings together Ayurvedic and herbal preparations across capsules, tablets, oils, syrups, and powdered blends. We focus on honest presentation — showing real pack photography, clear INR pricing, and verified product details.",
    highlights: [
      {
        title: "Original packaging",
        body: "Every product is photographed directly from its physical pack without recreated labels.",
      },
      {
        title: "Clear pricing",
        body: "Supplied prices in Indian rupees are listed openly across all eleven products.",
      },
      {
        title: "Direct support",
        body: "Reach our team directly via WhatsApp or the enquiry form for label and availability details.",
      },
    ],
    cta: { label: "About Omayurveda Herbals", href: "/about" },
  },
  cta: {
    eyebrow: "Enquiries",
    title: "Need help choosing or confirming a product?",
    body: "Send a WhatsApp enquiry or write to our team for current availability, pack sizes, and label information.",
    primary: { label: "Contact Us", href: "/contact" },
    whatsapp: {
      label: "WhatsApp Enquiry",
      context: "your Ayurvedic and herbal products",
    },
  },
} as const;
