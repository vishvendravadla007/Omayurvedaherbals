/**
 * About page copy.
 *
 * No origins, dates, certifications, manufacturing details, qualifications or
 * health claims have been invented. The timeline content is retained but not
 * rendered until approved history is supplied.
 */

export const aboutContent = {
  hero: {
    chapter: "02",
    eyebrow: "About Us",
    titleBefore: "The story behind",
    titleAccent: "Omayurveda",
    titleAfter: " Herbals.",
    description:
      "Omayurveda Herbals is an Ayurvedic and herbal wellness brand shaped by a simple idea: tradition is most useful when it is presented with clarity.",
    status: "Our story, unfolding",
    scrollLabel: "Read the chapter",
    scrollHref: "#story-heading",
    sealLabel: "Our story",
    artCaption: "A botanical study in the Omayurveda palette",
    artNote: "Illustrative botanical composition.",
  },

  story: {
    eyebrow: "Our story",
    titleBefore: "A story worth",
    titleAccent: "telling carefully",
    titleAfter: ".",
    lead:
      "Our approach begins with respect — for Ayurveda’s botanical perspective, for the people who use these products, and for the importance of saying only what can be verified.",
    paragraphs: [
      "Omayurveda Herbals is built on respect for Ayurvedic tradition and the everyday needs of modern life. Rather than add to the noise, we present each product clearly: its name, its packaging, its price and the information we can confirm.",
      "The collection brings together eleven products across five formats, each shown in its original packaging with its price. Detailed ingredient, direction and pack-size information is being finalised and will be added as it is confirmed.",
    ],
    quote: "Rooted in nature. Guided by wisdom.",
    quoteNote: "The values that guide Omayurveda Herbals",
    statusTitle: "Our commitment",
    statusValue: "Clarity, always",
    statusNote:
      "We publish only what we can verify. For current label details, speak with our team.",
    placeholderLabel: "Our approach",
  },

  values: {
    eyebrow: "What shapes us",
    titleBefore: "The values that",
    titleAccent: "guide us",
    titleAfter: ".",
    body: "Three principles guide how we present the range and speak about it.",
    items: [
      {
        number: "01",
        title: "Rooted in Ayurveda",
        body: "A perspective shaped by Ayurvedic tradition and its respect for the natural world.",
      },
      {
        number: "02",
        title: "Clear by design",
        body: "Plain-language information and honest presentation, without exaggeration.",
      },
      {
        number: "03",
        title: "Presented with care",
        body: "A modern experience that treats every product, and every enquiry, with attention.",
      },
    ],
  },

  purpose: {
    why: {
      eyebrow: "Why Omayurveda Herbals",
      titleBefore: "A collection presented",
      titleAccent: "with clarity",
      titleAfter: ".",
      body: "Everything we can verify is here in plain view — the product, the pack and the price. Everything else is confirmed before it is published.",
      items: [
        {
          number: "01",
          title: "Eleven products, five formats",
          body: "Capsules, tablets, oils and roll-ons, syrups, and powdered blends.",
        },
        {
          number: "02",
          title: "Prices in plain view",
          body: "Every product is listed with its price in Indian rupees.",
        },
        {
          number: "03",
          title: "The pack, as supplied",
          body: "Front-of-pack photography shown without recreating the label.",
        },
        {
          number: "04",
          title: "A modern way to explore",
          body: "Search, filter and enquire from any device.",
        },
      ],
    },
    missionVision: {
      missionLabel: "Our mission",
      mission:
        "To make Ayurvedic and herbal wellness easier to explore — presenting every product with clear information, an honest price and respect for the tradition behind it.",
      visionLabel: "Our vision",
      vision:
        "To be a trusted modern home for Ayurvedic wellness, where nature is respected, claims are verified and every detail is presented with care.",
    },
  },

  /**
   * Reserved: approved milestones are required before this timeline is shown.
   */
  chapters: {
    eyebrow: "The chapters to come",
    titleBefore: "A story told in",
    titleAccent: "its own time",
    titleAfter: ".",
    body: "The defining moments of Omayurveda Herbals will appear here only when the brand supplies them. No dates, milestones or achievements have been invented.",
    items: [
      {
        number: "01",
        title: "Origins",
        body: "Where the story begins.",
        status: "Awaiting approved history",
      },
      {
        number: "02",
        title: "People",
        body: "The hands and hearts behind Omayurveda Herbals.",
        status: "Awaiting approved detail",
      },
      {
        number: "03",
        title: "Craft",
        body: "How the collection is imagined and made.",
        status: "Awaiting approved detail",
      },
      {
        number: "04",
        title: "Today",
        body: "Omayurveda Herbals as it stands now.",
        status: "Awaiting approved detail",
      },
    ],
    note: "Dates and milestones will appear once confirmed.",
  },

  quality: {
    eyebrow: "Quality & care",
    titleBefore: "Trust is built on",
    titleAccent: "what can be verified",
    titleAfter: ".",
    body: "Quality is shown in what we publish, what we leave out and how clearly we answer questions. Until sourcing, manufacturing and compliance details are documented, we make no claims about them.",
    panelTitle: "Our commitment",
    panelNote: "Published only when verified",
    items: [
      { title: "Sourcing & ingredients", status: "In preparation" },
      { title: "Formulation & manufacture", status: "In preparation" },
      { title: "Testing & compliance", status: "In preparation" },
      { title: "Directions & care", status: "In preparation" },
    ],
    footnote:
      "Certifications, manufacturing claims and health benefits are published only when verified and approved.",
  },

  cta: {
    eyebrow: "Continue the conversation",
    titleBefore: "Explore the",
    titleAccent: "collection",
    titleAfter: ".",
    body: "Explore the collection or speak with our team about a product, its price or availability.",
    primary: { label: "Explore the Collection", href: "/products" },
    secondary: { label: "Contact Us", href: "/contact" },
  },
} as const;
