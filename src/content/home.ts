/**
 * Homepage copy for OM AYURVEDA HERBALS.
 */

export const homeContent = {
  hero: {
    eyebrow: "OM AYURVEDA HERBALS",
    headline: "Ayurvedic & Herbal Formulations for Everyday Care",
    subheading:
      "Explore eighteen Ayurvedic and herbal products across capsules, tablets, oils, syrups, and powders — presented in their original packaging with clear INR pricing and simple online ordering.",
    primaryCta: { label: "Browse Products", href: "/products" },
  },
  categories: {
    eyebrow: "Shop by Category",
    title: "Browse Our Product Formats",
  },
  collection: {
    eyebrow: "Featured Products",
    title: "Popular Formulations",
    body: "Select any product to inspect its packaging and pricing, or add it directly to your cart.",
    cta: { label: "View All Products", href: "/products" },
    featuredSlugs: [
      "ashwagandha-capsules",
      "ortho-gen-relax-oil",
      "b-safe-syrup",
      "moringa-capsules",
    ],
  },
  about: {
    eyebrow: "About OM AYURVEDA HERBALS",
    title: "Authentic Packaging & Direct Customer Care",
    body: "Based in Nizamabad, Telangana, OM AYURVEDA HERBALS offers a range of capsules, tablets, external-use oils, syrups, and herbal blends. Every product on our website is shown with its packaging photograph, clear pricing in INR, and simple online ordering.",
    highlights: [
      {
        title: "Real Product Photography",
        body: "All eighteen products are shown with clear packaging photographs of their bottles, cartons, and jars.",
      },
      {
        title: "Transparent INR Pricing",
        body: "Clear prices listed upfront across every item in our catalogue.",
      },
      {
        title: "Direct Customer Support",
        body: "Place order requests online or reach our team directly by phone or email.",
      },
    ],
    cta: { label: "Learn More About Us", href: "/about" },
  },
  cta: {
    eyebrow: "Order & Support",
    title: "Ready to Order or Have a Question?",
    body: "Add products to your cart to submit an order request, call us, or visit our contact page.",
  },
} as const;
