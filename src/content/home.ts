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
    eyebrowDetail: "Ayurvedic & herbal wellness",
    headline: {
      lead: "Nature's Goodness,",
      accent: "Inspired by",
      close: "Ayurveda",
    },
    subheading:
      "Discover the timeless wisdom of Ayurveda with Omayurveda Herbals. Our collection brings together herbal products for everyday wellness — thoughtfully presented, clearly priced and rooted in a respect for nature. Explore the range and find a ritual that feels like yours.",
    primaryCta: { label: "Explore Products", href: "/products" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
    values: ["Rooted in Ayurveda", "Herbal preparations", "Everyday wellness"],
    tagline: "Nature’s Wisdom. Your Everyday Wellness.",
    portal: {
      label: "Living botanical study",
      captionLabel: "The botanical collection",
      captionTitle: "A living study in three dimensions",
      index: "01",
    },
  },
  promise: {
    eyebrow: "The Omayurveda Ethos",
    statementBefore: "Wellness is not a destination. It is a return to",
    statementAccent: "nature’s rhythm",
    statementAfter: ".",
    body: "Ayurveda sees wellbeing as a balance of nature, routine and daily care. Omayurveda Herbals brings that perspective into modern life through herbal products and a clear, unhurried experience.",
    principles: [
      {
        number: "01",
        title: "Rooted in Ayurveda",
        body: "A perspective shaped by Ayurvedic tradition and its respect for the natural world.",
      },
      {
        number: "02",
        title: "Guided by nature",
        body: "A herbal collection inspired by the plant world and the rhythms around us.",
      },
      {
        number: "03",
        title: "Clear by design",
        body: "Plain-language information, honest presentation and an experience that is easy to navigate.",
      },
    ],
  },
  collection: {
    eyebrow: "The collection",
    titleBefore: "A collection for",
    titleAccent: "everyday wellness",
    titleAfter: ".",
    body: "Eleven products across capsules, tablets, oils, syrups and herbal blends. Each is shown in its original packaging, with its price, so the range can be explored at a glance.",
    note: "Full ingredient, direction and pack-size information is being finalised. Contact the team for current label details.",
    cta: { label: "Explore the full collection", href: "/products" },
    featuredSlugs: [
      "ashwagandha-capsules",
      "ortho-gen-relax-oil",
      "b-safe-syrup",
    ],
  },
  whyChooseUs: {
    eyebrow: "Why Omayurveda",
    titleBefore: "Reasons to",
    titleAccent: "choose us",
    titleAfter: ".",
    body: "A premium herbal house should be clear about what it presents. These are the standards the collection is built on.",
    items: [
      {
        title: "The pack, as supplied",
        body: "Every product is shown through its own front-of-pack photograph. No label, colour or detail is recreated.",
      },
      {
        title: "Prices in plain view",
        body: "Each product carries its price in Indian rupees, visible before you enquire.",
      },
      {
        title: "Five everyday formats",
        body: "Capsules, tablets, oils and roll-ons, syrups, and powdered blends — one considered range.",
      },
      {
        title: "A direct line to the team",
        body: "WhatsApp enquiries open with a prepared message about the product you were viewing.",
      },
    ],
  },
  experience: {
    eyebrow: "The experience",
    titleBefore: "Step inside the",
    titleAccent: "botanical world",
    titleAfter: ".",
    body: "A three-dimensional journey through the visual world of Ayurveda — botanical forms, warm light and a quiet sense of discovery. The experience is being prepared; the living study above is its first chapter.",
    cta: { label: "Enter the experience", href: "/experience" },
    note: "Interactive preview · In development",
  },
  chapters: {
    eyebrow: "Explore Omayurveda",
    titleBefore: "The world of",
    titleAccent: "Ayurvedic wellness",
    titleAfter: ".",
    body: "Three ways into Omayurveda Herbals: the full collection, an immersive botanical experience and a photographic archive of the range.",
    items: [
      {
        number: "01",
        title: "Our Products",
        description:
          "The full Omayurveda Herbals range, arranged by format and easy to search.",
        href: "/products",
        meta: "11 products · 5 formats",
      },
      {
        number: "02",
        title: "The Experience",
        description: "A three-dimensional botanical world, inspired by Ayurveda.",
        href: "/experience",
        meta: "In development",
      },
      {
        number: "03",
        title: "Our Gallery",
        description:
          "A photographic archive of the collection, shown in its original packaging.",
        href: "/gallery",
        meta: "11 product studies",
      },
    ],
  },
  cta: {
    eyebrow: "A conversation, naturally",
    titleBefore: "Begin a conversation with",
    titleAccent: "Omayurveda Herbals",
    titleAfter: ".",
    body: "Have a question about a product, its price or availability? Our team will help you find the right information.",
    primary: { label: "Contact Us", href: "/contact" },
    secondary: {
      label: "WhatsApp Enquiry",
      context: "your Ayurvedic and herbal products",
    },
  },
} as const;
