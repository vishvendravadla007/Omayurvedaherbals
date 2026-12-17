import type { Product } from "@/types/catalogue";

/**
 * Phase 2 static catalogue.
 *
 * The Product records are intentionally serialisable so this module can later
 * be replaced by server-side Supabase queries that return the same shape,
 * without changing the catalogue, card or product-detail components.
 */
const P = (
  file: string,
  label: string,
  alt: string,
): { src: string; label: string; alt: string } => ({
  src: `/images/products/${file}`,
  label,
  alt,
});

export const products: Product[] = [
  {
    id: "P-01",
    slug: "ashwagandha-capsules",
    cardImage: "/images/products/ashwagandha/card.webp",
    name: "Ashwagandha Capsules",
    category: "capsules-granules",
    price: 999,
    priceConfirmed: true,
    packSize: "60 capsules",
    form: "Capsules",
    tagline: "Ashwagandha root powder · 60 capsules",
    shortDescription:
      "A 60-capsule Ayurvedic proprietary product with ashwagandha root powder.",
    description: [
      "Ashwagandha Capsules is one of the capsule products in the OM AYURVEDA HERBALS range. Each pack contains 60 capsules, with ashwagandha root powder listed as the ingredient on the printed label.",
      "The pack suggests one capsule with water or milk after food, twice a day. Pack details, ingredient information and suggested use are shown in the gallery so you can review the product before enquiring.",
    ],
    ingredients: [{ name: "Ashwagandha root powder" }],
    ingredientsNote:
      "Ingredient transcribed from the printed pack label. Refer to the pack you receive for the final printed panel.",
    dosage:
      "Take 1 capsule with water or milk after food, twice a day.",
    dosageNote:
      "Suggested use as printed on the pack. Consult a qualified practitioner before use, particularly if you are pregnant, nursing or taking medication.",
    images: [
      P(
        "ashwagandha/original-enhanced-4x5.webp",
        "Front",
        "Ashwagandha Capsules pack, front view with the brand logo and root illustration",
      ),
      P(
        "ashwagandha/studio.webp",
        "Studio",
        "Studio packshot of Ashwagandha Capsules on a warm ivory background",
      ),
      P(
        "ashwagandha/closeup.webp",
        "Label detail",
        "Close-up of the Ashwagandha Capsules front label",
      ),
      P(
        "ashwagandha/gallery-front-sealed.webp",
        "Sealed front",
        "Sealed Ashwagandha Capsules pack photographed on a grass surface",
      ),
      P(
        "ashwagandha/gallery-pack-facts.webp",
        "Pack details",
        "Ashwagandha Capsules back label showing pack quantity and statutory details",
      ),
      P(
        "ashwagandha/gallery-benefits.webp",
        "Pack information",
        "Ashwagandha Capsules printed information panel",
      ),
    ],
    featured: true,
  },
  {
    id: "P-02",
    slug: "yograj-guggul",
    cardImage: "/images/products/yograj-guggul/card.webp",
    name: "Yograj Guggul",
    category: "capsules-granules",
    price: 999,
    priceConfirmed: true,
    packSize: "60 granules",
    form: "Granules",
    tagline: "A traditional guggul formulation · 60 granules",
    shortDescription:
      "A traditional guggul formulation presented as 60 granules.",
    description: [
      "Yograj Guggul is presented as 60 granules in the OM AYURVEDA HERBALS range. The pack lists Suddha Guggulu as the principal ingredient and carries a printed description of the formulation.",
      "The label suggests taking the granules twice a day after a meal with water. The pack information is shown in the gallery for reference before you enquire.",
    ],
    ingredients: [{ name: "Suddha Guggulu" }],
    ingredientsNote:
      "Principal ingredient transcribed from the printed pack label. Refer to the pack and its printed literature for the complete formulation.",
    dosage: "Take twice a day after a meal with water.",
    dosageNote:
      "Suggested use as printed on the pack. Consult a qualified practitioner before use.",
    images: [
      P(
        "yograj-guggul/original-enhanced-4x5.webp",
        "Front",
        "Yograj Guggul pack, front view with the OM Ayurveda Herbals logo",
      ),
      P(
        "yograj-guggul/studio.webp",
        "Studio",
        "Studio packshot of Yograj Guggul on a warm ivory background",
      ),
      P(
        "yograj-guggul/closeup.webp",
        "Label detail",
        "Close-up of the Yograj Guggul front label",
      ),
      P(
        "yograj-guggul/gallery-pack-facts.webp",
        "Pack details",
        "Yograj Guggul back label showing net quantity and statutory details",
      ),
      P(
        "yograj-guggul/gallery-benefits.webp",
        "Pack information",
        "Yograj Guggul printed formulation information panel",
      ),
    ],
    featured: true,
  },
  {
    id: "P-03",
    slug: "herbal-nutrient-capsule",
    cardImage: "/images/products/herbal-nutrient/card.webp",
    name: "Herbal Nutrient Capsule",
    category: "capsules-granules",
    price: 699,
    priceConfirmed: true,
    packSize: "60 capsules",
    form: "Capsules",
    tagline: "A multi-ingredient herbal blend · 60 capsules",
    shortDescription:
      "A 60-capsule herbal nutrient blend with wheat grass, spirulina and more.",
    description: [
      "Herbal Nutrient Capsule is a 60-capsule blend in the OM AYURVEDA HERBALS range. The printed panel lists wheat grass, spirulina, barley, sunflower, papaya fruit and flax seed, among other ingredients.",
      "The label suggests two capsules a day after food, morning and evening. Full quantities are printed on the pack and visible in the gallery.",
    ],
    ingredients: [
      { name: "Wheat grass", amount: "200 mg" },
      { name: "Spirulina", amount: "50 mg" },
      { name: "Barley", amount: "50 mg" },
      { name: "Senna", amount: "50 mg" },
      { name: "Sunflower", amount: "50 mg" },
      { name: "Papaya fruit", amount: "50 mg" },
      { name: "Flax seed", amount: "50 mg" },
    ],
    ingredientsNote:
      "Values per 500 mg capsule, transcribed from the printed pack panel. Administrator to verify the final printed spelling and quantities before launch.",
    dosage:
      "Take two capsules a day after food, morning and evening.",
    dosageNote:
      "Suggested use as printed on the pack. Consult a qualified practitioner before use.",
    images: [
      P(
        "herbal-nutrient/original-enhanced-4x5.webp",
        "Front",
        "Herbal Nutrient Capsule pack, front view",
      ),
      P(
        "herbal-nutrient/studio.webp",
        "Studio",
        "Studio packshot of Herbal Nutrient Capsule on a warm ivory background",
      ),
      P(
        "herbal-nutrient/closeup.webp",
        "Label detail",
        "Close-up of the Herbal Nutrient Capsule front label",
      ),
      P(
        "herbal-nutrient/gallery-front-alt.webp",
        "Alternate front",
        "Herbal Nutrient Capsule pack at a three-quarter angle",
      ),
      P(
        "herbal-nutrient/gallery-pack-facts.webp",
        "Pack details",
        "Herbal Nutrient Capsule back label showing net quantity and statutory details",
      ),
      P(
        "herbal-nutrient/gallery-ingredients.webp",
        "Ingredients",
        "Herbal Nutrient Capsule printed ingredient panel",
      ),
    ],
    featured: false,
  },
  {
    id: "P-04",
    slug: "lip-o-gen-capsule",
    cardImage: "/images/products/lip-o-gen/card.webp",
    name: "Lip-O-Gen Capsule",
    category: "capsules-granules",
    price: 999,
    priceConfirmed: true,
    packSize: "60 capsules",
    form: "Capsules",
    tagline: "An eight-botanical formulation · 60 capsules",
    shortDescription:
      "A 60-capsule Ayurvedic proprietary formulation with eight listed botanicals.",
    description: [
      "Lip-O-Gen Capsule is a 60-capsule Ayurvedic proprietary formulation in our capsule range. The printed panel lists Arjuna, Lasuna, Vidanga, Sunthi, Pippali, Marica, Agnimantha and Guggulu.",
      "The pack suggests one capsule twice a day after meals. We present the pack information as printed and recommend discussing any regular regimen with a qualified practitioner.",
    ],
    ingredients: [
      { name: "Arjuna", amount: "100 mg" },
      { name: "Lasuna", amount: "80 mg" },
      { name: "Vidanga", amount: "40 mg" },
      { name: "Sunthi", amount: "40 mg" },
      { name: "Pippali", amount: "40 mg" },
      { name: "Marica", amount: "40 mg" },
      { name: "Agnimantha", amount: "60 mg" },
      { name: "Guggulu", amount: "100 mg" },
    ],
    ingredientsNote:
      "Values per 500 mg capsule, transcribed from the printed pack panel. Refer to the pack you receive for the final printed panel.",
    dosage:
      "Take one capsule twice a day after a meal, regularly for 3–4 months, as printed on the pack.",
    dosageNote:
      "This is a long-term suggestion printed on the pack. Consult a qualified practitioner before starting or continuing any regimen.",
    images: [
      P(
        "lip-o-gen/original-enhanced-4x5.webp",
        "Front",
        "Lip-O-Gen Capsule pack, front view with heart illustration",
      ),
      P(
        "lip-o-gen/studio.webp",
        "Studio",
        "Studio packshot of Lip-O-Gen Capsule on a warm ivory background",
      ),
      P(
        "lip-o-gen/closeup.webp",
        "Label detail",
        "Close-up of the Lip-O-Gen Capsule front label",
      ),
      P(
        "lip-o-gen/gallery-pack-facts.webp",
        "Pack details",
        "Lip-O-Gen Capsule back label showing net quantity and statutory details",
      ),
      P(
        "lip-o-gen/gallery-ingredients.webp",
        "Ingredients",
        "Lip-O-Gen Capsule printed ingredient and suggested-use panel",
      ),
    ],
    featured: true,
  },
  {
    id: "P-05",
    slug: "ortho-gen-relax-pain-relief-oil",
    cardImage: "/images/products/ortho-gen-oil/card.webp",
    name: "Ortho Gen Relax Pain Relief Oil",
    category: "oils-roll-ons",
    price: 300,
    priceConfirmed: true,
    packSize: "100 ml",
    form: "Massage oil",
    tagline: "A topical botanical oil · 100 ml",
    shortDescription:
      "A 100 ml external-use oil with a botanical base of nirgundi, devdaru and more.",
    description: [
      "Ortho Gen Relax Pain Relief Oil is a 100 ml topical product in the OM AYURVEDA HERBALS range. The printed panel lists nirgundi, arkapatra, rasnamoola, erandamoola, devdaru, pudinasatva, kapoor, deodar taila and tila taila.",
      "It is marked for external use only. Directions and cautions are printed on the pack and summarised below.",
    ],
    ingredients: [
      { name: "Nirgundi", amount: "500 mg" },
      { name: "Arkapatra", amount: "300 mg" },
      { name: "Rasnamoola", amount: "400 mg" },
      { name: "Erandamoola", amount: "400 mg" },
      { name: "Devdaru", amount: "500 mg" },
      { name: "Pudinasatva", amount: "0.3 g" },
      { name: "Kapoor", amount: "0.6 g" },
      { name: "Deodar taila", amount: "0.8 ml" },
      { name: "Tila taila", amount: "0.4 ml" },
    ],
    ingredientsNote:
      "Transcribed from the printed pack panel. Refer to the pack you receive for the final printed list.",
    dosage:
      "Apply a small quantity to the affected area and massage gently for 2 minutes.",
    dosageNote:
      "For external use only. Do not apply on open wounds or sensitive skin. Discontinue if irritation occurs and consult a qualified practitioner.",
    images: [
      P(
        "ortho-gen-oil/original-enhanced-4x5.webp",
        "Front",
        "Ortho Gen Relax Pain Relief Oil bottle, front three-quarter view",
      ),
      P(
        "ortho-gen-oil/studio.webp",
        "Studio",
        "Studio packshot of Ortho Gen Relax Pain Relief Oil on a warm ivory background",
      ),
      P(
        "ortho-gen-oil/closeup.webp",
        "Label detail",
        "Close-up of the Ortho Gen Relax Pain Relief Oil label",
      ),
      P(
        "ortho-gen-oil/gallery-pack-facts.webp",
        "Pack details",
        "Ortho Gen Relax Pain Relief Oil back label showing net quantity and statutory details",
      ),
      P(
        "ortho-gen-oil/gallery-ingredients.webp",
        "Ingredients",
        "Ortho Gen Relax Pain Relief Oil printed ingredient and direction panel",
      ),
    ],
    featured: false,
  },
  {
    id: "P-06",
    slug: "moringa-capsules",
    cardImage: "/images/products/moringa/card.webp",
    name: "Moringa Capsules",
    category: "capsules-granules",
    price: 999,
    priceConfirmed: true,
    packSize: "60 capsules",
    form: "Capsules",
    tagline: "Moringa leaf powder · 60 capsules",
    shortDescription:
      "A 60-capsule product centred on Moringa oleifera leaf powder.",
    description: [
      "Moringa Capsules contains 60 capsules in our capsule range. Moringa oleifera leaf powder is the ingredient listed on the pack.",
      "The label suggests two capsules in the morning on an empty stomach with warm water. Refer to the pack and a qualified practitioner for guidance.",
    ],
    ingredients: [{ name: "Moringa oleifera leaf powder" }],
    ingredientsNote:
      "Ingredient transcribed from the printed pack label. Refer to the pack you receive for the final printed panel.",
    dosage:
      "Take 2 capsules in the morning on an empty stomach with warm water.",
    dosageNote:
      "Suggested use as printed on the pack. Consult a qualified practitioner before use.",
    images: [
      P(
        "moringa/original-enhanced-4x5.webp",
        "Front",
        "Moringa Capsules pack, front view with gold band label",
      ),
      P(
        "moringa/studio.webp",
        "Studio",
        "Studio packshot of Moringa Capsules on a warm ivory background",
      ),
      P(
        "moringa/closeup.webp",
        "Label detail",
        "Close-up of the Moringa Capsules front label",
      ),
      P(
        "moringa/gallery-pack-facts.webp",
        "Pack details",
        "Moringa Capsules back label showing net quantity and statutory details",
      ),
      P(
        "moringa/gallery-benefits.webp",
        "Pack information",
        "Moringa Capsules printed information panel",
      ),
    ],
    featured: false,
  },
  {
    id: "P-07",
    slug: "livi-kare-syrup",
    cardImage: "/images/products/livi-kare/card.webp",
    name: "Livi Kare Syrup",
    category: "syrups",
    price: 399,
    priceConfirmed: true,
    packSize: "200 ml",
    form: "Syrup",
    tagline: "A multi-herb syrup · 200 ml",
    shortDescription:
      "A 200 ml herbal syrup with a multi-herb printed formulation.",
    description: [
      "Livi Kare Syrup is a 200 ml herbal syrup in our syrup range. The printed formulation includes tamalaki, bhringaraj, amalaki, yashtimadhu, vasa, katuki, kalamegha and nisha, among other ingredients.",
      "The label suggests 1–2 teaspoons twice a day after meals, or as directed by an Ayurvedic physician. The full printed panel is shown in the gallery.",
    ],
    ingredients: [
      { name: "Tamalaki", amount: "5 g" },
      { name: "Bhringaraj", amount: "5 g" },
      { name: "Amalaki", amount: "2 g" },
      { name: "Yashtimadhu", amount: "0.5 g" },
      { name: "Vasa", amount: "0.5 g" },
      { name: "Katuki", amount: "2 g" },
      { name: "Kalamegha", amount: "1 g" },
      { name: "Nisha", amount: "2 g" },
      { name: "Sarapunkha", amount: "1 g" },
      { name: "Makoy", amount: "0.5 g" },
      { name: "Punarnava", amount: "0.5 g" },
      { name: "Chirata", amount: "0.5 g" },
      { name: "Kasani", amount: "0.5 g" },
    ],
    ingredientsNote:
      "Each 100 ml contains the listed quantities, transcribed from the printed pack panel. Administrator to verify the final printed panel before launch.",
    dosage:
      "Take 1–2 teaspoons twice a day after meals, or as directed by an Ayurvedic physician.",
    dosageNote:
      "Suggested use as printed on the pack. Consult a qualified practitioner before use.",
    images: [
      P(
        "livi-kare/original-enhanced-4x5.webp",
        "Front",
        "Livi Kare Syrup bottle, front view",
      ),
      P(
        "livi-kare/studio.webp",
        "Studio",
        "Studio packshot of Livi Kare Syrup on a warm ivory background",
      ),
      P(
        "livi-kare/closeup.webp",
        "Label detail",
        "Close-up of the Livi Kare Syrup label",
      ),
      P(
        "livi-kare/gallery-pack-facts.webp",
        "Pack details",
        "Livi Kare Syrup back label showing net quantity and statutory details",
      ),
      P(
        "livi-kare/gallery-ingredients.webp",
        "Ingredients",
        "Livi Kare Syrup printed ingredient panel",
      ),
    ],
    featured: true,
  },
  {
    id: "P-08",
    slug: "ayur-nutri-more-energy-booster-powder",
    cardImage: "/images/products/ayur-nutri-more/card.webp",
    name: "Ayur Nutri MORE Energy Booster Powder",
    category: "powders-teas",
    price: 999,
    priceConfirmed: true,
    packSize: "200 g",
    form: "Powder",
    tagline: "An energy booster powder · 200 g",
    shortDescription:
      "A 200 g energy booster powder with herbs, shilajit and milk solids.",
    description: [
      "Ayur Nutri MORE Energy Booster Powder is a 200 g powder in our range. The printed panel lists ashwagandha, shatavari, safed musli, praval pishti and shilajit, alongside skimmed milk powder and sugar.",
      "The label suggests 5 g (one tablespoon) twice a day with warm water or milk. Full panel quantities are shown in the gallery.",
    ],
    ingredients: [
      { name: "Ashwagandha" },
      { name: "Shatavari" },
      { name: "Safed musli" },
      { name: "Praval pishti" },
      { name: "Shilajit" },
      { name: "Skimmed milk powder", amount: "listed on pack" },
      { name: "Sugar", amount: "listed on pack" },
    ],
    ingredientsNote:
      "Key ingredients transcribed from the printed supplement panel. Refer to the product gallery and the pack you receive for the complete printed quantities.",
    dosage:
      "Take 5 g (one tablespoon) twice a day with warm water or milk.",
    dosageNote:
      "Suggested use as printed on the pack. Consult a qualified practitioner before use.",
    images: [
      P(
        "ayur-nutri-more/original-enhanced-4x5.webp",
        "Front",
        "Ayur Nutri MORE Energy Booster Powder tub, front view",
      ),
      P(
        "ayur-nutri-more/studio.webp",
        "Studio",
        "Studio packshot of Ayur Nutri MORE Energy Booster Powder on a warm ivory background",
      ),
      P(
        "ayur-nutri-more/closeup.webp",
        "Label detail",
        "Close-up of the Ayur Nutri MORE Energy Booster Powder label",
      ),
      P(
        "ayur-nutri-more/gallery-pack-facts.webp",
        "Pack details",
        "Ayur Nutri MORE Energy Booster Powder back label showing net quantity and statutory details",
      ),
      P(
        "ayur-nutri-more/gallery-supplement-facts.webp",
        "Supplement facts",
        "Ayur Nutri MORE Energy Booster Powder printed supplement facts panel",
      ),
    ],
    featured: false,
  },
  {
    id: "P-09",
    slug: "ortho-gen-deep-pain-relief-roll-on",
    cardImage: "/images/products/ortho-gen-roll-on/card.webp",
    name: "Ortho Gen Deep Pain Relief Roll-On",
    category: "oils-roll-ons",
    price: 125,
    priceConfirmed: true,
    packSize: "9 ml",
    form: "Roll-on",
    tagline: "A compact external-use roll-on · 9 ml",
    shortDescription:
      "A 9 ml external-use roll-on in a compact, targeted format.",
    description: [
      "Ortho Gen Deep Pain Relief Roll-On is a 9 ml external-use product in the OM AYURVEDA HERBALS range. The compact roll-on format is designed for targeted application.",
      "Ingredient and usage details are not fully visible in the current pack photography. A clear placeholder is shown below pending administrator completion.",
    ],
    ingredients: [],
    ingredientsPending: true,
    dosage: null,
    dosagePending: true,
    images: [
      P(
        "ortho-gen-roll-on/original-enhanced-4x5.webp",
        "Front",
        "Ortho Gen Deep Pain Relief Roll-On, front view",
      ),
      P(
        "ortho-gen-roll-on/studio.webp",
        "Studio",
        "Studio packshot of Ortho Gen Deep Pain Relief Roll-On on a warm ivory background",
      ),
      P(
        "ortho-gen-roll-on/closeup.webp",
        "Label detail",
        "Close-up of the Ortho Gen Deep Pain Relief Roll-On label",
      ),
      P(
        "ortho-gen-roll-on/gallery-pack-facts.webp",
        "Pack details",
        "Ortho Gen Deep Pain Relief Roll-On back label showing net quantity and statutory details",
      ),
    ],
    featured: false,
  },
  {
    id: "P-10",
    slug: "b-safe-syrup",
    cardImage: "/images/products/b-safe/card.webp",
    name: "B-Safe Syrup",
    category: "syrups",
    price: 500,
    priceConfirmed: true,
    packSize: "200 ml",
    form: "Syrup",
    tagline: "A fifteen-ingredient herbal syrup · 200 ml",
    shortDescription:
      "A 200 ml herbal syrup with a fifteen-ingredient printed panel.",
    description: [
      "B-Safe Syrup is a 200 ml herbal syrup in our syrup range. Its printed panel lists fifteen botanical ingredients, including nimba leaf, ashwagandha root, manjista stem, tulasi leaf, haridra rhizome and guduci stem.",
      "The label suggests 10 ml twice a day, or as directed by a physician. Pack and ingredient details are shown in the gallery.",
    ],
    ingredients: [
      { name: "Nimba leaf", amount: "800 mg" },
      { name: "Ashwagandha root", amount: "400 mg" },
      { name: "Draksa fruit", amount: "200 mg" },
      { name: "Manjista stem", amount: "600 mg" },
      { name: "Tulasi leaf", amount: "400 mg" },
      { name: "Haridra rhizome", amount: "400 mg" },
      { name: "Lasuna bulb", amount: "100 mg" },
      { name: "Guduci stem", amount: "200 mg" },
      { name: "Sankhapuspi flower", amount: "50 mg" },
      { name: "Anantamoola root", amount: "50 mg" },
      { name: "Amalaki fruit", amount: "100 mg" },
      { name: "Gajar root", amount: "50 mg" },
      { name: "Sveta sariva root", amount: "100 mg" },
      { name: "Sveta candana heart wood", amount: "100 mg" },
      { name: "Madhusnuhi root", amount: "400 mg" },
    ],
    ingredientsNote:
      "Each 100 ml contains the listed quantities, transcribed from the printed pack panel. Refer to the pack you receive for the final printed list.",
    dosage: "Take 10 ml twice a day, or as directed by a physician.",
    dosageNote:
      "Suggested use as printed on the pack. Consult a qualified practitioner before use.",
    images: [
      P(
        "b-safe/original-enhanced-4x5.webp",
        "Front",
        "B-Safe Syrup carton, front view",
      ),
      P(
        "b-safe/studio.webp",
        "Studio",
        "Studio packshot of B-Safe Syrup on a warm ivory background",
      ),
      P(
        "b-safe/closeup.webp",
        "Label detail",
        "Close-up of the B-Safe Syrup carton front",
      ),
      P(
        "b-safe/gallery-front-alt.webp",
        "Alternate front",
        "B-Safe Syrup carton at a slight angle on a grass surface",
      ),
      P(
        "b-safe/gallery-pack-facts.webp",
        "Pack details",
        "B-Safe Syrup back label showing net quantity and statutory details",
      ),
      P(
        "b-safe/gallery-pack-facts-alt.webp",
        "Alternate pack details",
        "B-Safe Syrup back label photographed from a second angle",
      ),
      P(
        "b-safe/gallery-ingredients.webp",
        "Ingredients",
        "B-Safe Syrup printed ingredient panel",
      ),
    ],
    featured: false,
  },
  {
    id: "P-11",
    slug: "slim-tea",
    cardImage: "/images/products/slim-tea/card.webp",
    name: "Slim Tea",
    category: "powders-teas",
    price: 1500,
    priceConfirmed: true,
    packSize: "200 g",
    form: "Herbal tea",
    tagline: "A blend of herbs · 200 g",
    shortDescription:
      "A 200 g herbal tea blend with spices, tulasi and shilajit.",
    description: [
      "Slim Tea is a 200 g herbal tea blend with front-of-pack branding reading “slim tea — A Blend of Herbs.” The printed composition lists chaha, shunti, ela, tulasi, dalchini, ashwagandha, yestimadhu, kalimirch and shilajit.",
      "Preparation and usage guidance are not printed on the visible panels in the current photography; this detail is marked for administrator completion. The back label states that the product is marketed by OM AYURVEDA HERBALS. The front of the pack does not carry the corporate logo.",
    ],
    ingredients: [
      { name: "Chaha", amount: "3000 mg" },
      { name: "Shunti", amount: "750 mg" },
      { name: "Ela", amount: "25 mg" },
      { name: "Tulasi", amount: "100 mg" },
      { name: "Dalchini", amount: "100 mg" },
      { name: "Ashwagandha", amount: "300 mg" },
      { name: "Yestimadhu", amount: "400 mg" },
      { name: "Kalimirch", amount: "50 mg" },
      { name: "Sh. Shilajit", amount: "50 mg" },
    ],
    ingredientsNote:
      "Values per 5 g, transcribed from the printed pack panel. Administrator to verify the final printed panel before launch.",
    dosage: null,
    dosagePending: true,
    images: [
      P(
        "slim-tea/original-enhanced-4x5.webp",
        "Front",
        "Slim Tea tub with green label and the words A Blend of Herbs",
      ),
      P(
        "slim-tea/studio.webp",
        "Studio",
        "Studio packshot of Slim Tea on a warm ivory background",
      ),
      P(
        "slim-tea/closeup.webp",
        "Label detail",
        "Close-up of the Slim Tea front label",
      ),
      P(
        "slim-tea/gallery-composition.webp",
        "Composition",
        "Slim Tea printed composition panel",
      ),
      P(
        "slim-tea/gallery-pack-facts.webp",
        "Pack details",
        "Slim Tea back label showing net quantity and statutory details",
      ),
    ],
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
