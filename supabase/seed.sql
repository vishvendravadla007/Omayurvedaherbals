-- ---------------------------------------------------------------------------
-- OM AYURVEDA HERBALS — Idempotent Seed Data
-- ---------------------------------------------------------------------------
-- Seeds verified categories, the eighteen supplied products with pack
-- photographs, default homepage CMS copy, and verified Nizamabad business
-- details without inventing unsupported claims, ingredients, or dosages.
--
-- Local product, category and hero image paths point at the enhanced
-- packshots in public/images/products/<slug>/. Existing databases that still
-- store the legacy flat /images/products/<file>.webp paths are mapped to the
-- same enhanced media at read time by src/lib/catalogue-media.ts.
-- ---------------------------------------------------------------------------

-- Align earlier slug naming if the original seed ran previously.
update public.categories set slug = 'oils', name = 'Oils & Roll-Ons' where slug = 'oils-roll-ons';
update public.categories set slug = 'powders', name = 'Powders & Blends' where slug = 'powders-blends';

insert into public.categories (name, slug, description, image_url, sort_order, is_published)
values
  ('Capsules', 'capsules', 'Botanical capsule formulations in sealed bottles.', '/images/products/ashwagandha/packshot.webp', 10, true),
  ('Tablets', 'tablets', 'Traditional Ayurvedic tablet preparations.', '/images/products/yograj-guggul/packshot.webp', 20, true),
  ('Oils & Roll-Ons', 'oils', 'Topical external-use oil and roll-on packs.', '/images/products/ortho-gen-oil/packshot.webp', 30, true),
  ('Syrups', 'syrups', 'Liquid herbal formulations in bottles and cartons.', '/images/products/b-safe/packshot.webp', 40, true),
  ('Powders & Blends', 'powders', 'Powdered and herbal tea blends in tubs.', '/images/products/slim-tea/packshot.webp', 50, true)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  image_url = coalesce(public.categories.image_url, excluded.image_url);

insert into public.products (
  category_id,
  name,
  slug,
  short_description,
  description,
  price,
  net_quantity,
  specifications,
  availability,
  is_featured,
  is_published,
  sort_order,
  primary_image_url,
  seo_title,
  seo_description
)
select
  c.id,
  v.name,
  v.slug,
  v.short_description,
  v.description,
  v.price,
  v.net_quantity,
  v.specifications::jsonb,
  'in_stock'::public.product_availability,
  v.is_featured,
  true,
  v.sort_order,
  v.primary_image_url,
  v.seo_title,
  v.seo_description
from (
  values
    (
      'capsules',
      'Ashwagandha Capsules',
      'ashwagandha-capsules',
      'Ashwagandha capsules presented in a sealed bottle with original OM AYURVEDA HERBALS labelling.',
      'Ashwagandha capsules presented in a sealed bottle with original OM AYURVEDA HERBALS labelling.',
      999.00,
      'Bottle',
      '{"format":"Capsules","pack":"Bottle"}',
      true,
      10,
      '/images/products/ashwagandha/packshot.webp',
      'Ashwagandha Capsules',
      'Ashwagandha Capsules from OM AYURVEDA HERBALS (₹999). View product details and order online via our cart.'
    ),
    (
      'tablets',
      'Yograj Guggul',
      'yograj-guggul',
      'Yograj Guggul vata balancing formula in a sealed bottle for traditional daily support.',
      'Yograj Guggul vata balancing formula in a sealed bottle for traditional daily support.',
      999.00,
      'Bottle',
      '{"format":"Tablets / Granules","pack":"Bottle"}',
      false,
      20,
      '/images/products/yograj-guggul/packshot.webp',
      'Yograj Guggul',
      'Yograj Guggul from OM AYURVEDA HERBALS (₹999). View product packaging and order online via our cart.'
    ),
    (
      'capsules',
      'Herbal Nutrient Capsule',
      'herbal-nutrient-capsule',
      'Herbal Nutrient Capsule formulation packaged in a sealed bottle.',
      'Herbal Nutrient Capsule formulation packaged in a sealed bottle.',
      700.00,
      'Bottle',
      '{"format":"Capsules","pack":"Bottle"}',
      false,
      30,
      '/images/products/herbal-nutrient/packshot.webp',
      'Herbal Nutrient Capsule',
      'Herbal Nutrient Capsule from OM AYURVEDA HERBALS (₹700). View pack details and contact us for details.'
    ),
    (
      'capsules',
      'Lip-O-Gen Capsule',
      'lip-o-gen-capsule',
      'Lip-O-Gen Capsule preparation in a sealed green-labelled bottle.',
      'Lip-O-Gen Capsule preparation in a sealed green-labelled bottle.',
      999.00,
      'Bottle',
      '{"format":"Capsules","pack":"Bottle"}',
      false,
      40,
      '/images/products/lip-o-gen/packshot.webp',
      'Lip-O-Gen Capsule',
      'Lip-O-Gen Capsule from OM AYURVEDA HERBALS (₹999). View pack details and order online via our cart.'
    ),
    (
      'oils',
      'Ortho Gen Relax Oil',
      'ortho-gen-relax-oil',
      'External-use herbal oil in a 100 ml bottle from the Ortho Gen range.',
      'External-use herbal oil in a 100 ml bottle from the Ortho Gen range.',
      300.00,
      '100 ml Bottle',
      '{"format":"External Oil","pack":"100 ml Bottle"}',
      true,
      50,
      '/images/products/ortho-gen-oil/packshot.webp',
      'Ortho Gen Relax Oil',
      'Ortho Gen Relax Oil from OM AYURVEDA HERBALS (₹300). External-use oil available to order online via our cart.'
    ),
    (
      'capsules',
      'Moringa Capsules',
      'moringa-capsules',
      'Moringa capsules presented in a sealed gold-banded OM AYURVEDA HERBALS bottle.',
      'Moringa capsules presented in a sealed gold-banded OM AYURVEDA HERBALS bottle.',
      999.00,
      'Bottle',
      '{"format":"Capsules","pack":"Bottle"}',
      true,
      60,
      '/images/products/moringa/packshot.webp',
      'Moringa Capsules',
      'Moringa Capsules from OM AYURVEDA HERBALS (₹999). View packaging and order online via our cart.'
    ),
    (
      'powders',
      'Ayur Nutri More Energy Booster Powder',
      'ayur-nutri-more-energy-booster',
      'Herbal energy booster powder preparation supplied in a sealed tub.',
      'Herbal energy booster powder preparation supplied in a sealed tub.',
      999.00,
      'Tub',
      '{"format":"Powder","pack":"Tub"}',
      false,
      70,
      '/images/products/ayur-nutri-more/packshot.webp',
      'Ayur Nutri More Energy Booster Powder',
      'Ayur Nutri More Energy Booster Powder from OM AYURVEDA HERBALS (₹999). View pack and order online via our cart.'
    ),
    (
      'syrups',
      'Livi Kare Syrup',
      'livi-kare-syrup',
      'Liquid herbal syrup presented in a dark amber bottle.',
      'Liquid herbal syrup presented in a dark amber bottle.',
      400.00,
      'Bottle',
      '{"format":"Syrup","pack":"Bottle"}',
      false,
      80,
      '/images/products/livi-kare/packshot.webp',
      'Livi Kare Syrup',
      'Livi Kare Syrup from OM AYURVEDA HERBALS (₹400). View pack details and contact us for details.'
    ),
    (
      'syrups',
      'B-Safe Syrup',
      'b-safe-syrup',
      'Liquid herbal syrup supplied in its original green-and-red retail carton.',
      'Liquid herbal syrup supplied in its original green-and-red retail carton.',
      500.00,
      'Carton',
      '{"format":"Syrup","pack":"Carton"}',
      true,
      90,
      '/images/products/b-safe/packshot.webp',
      'B-Safe Syrup',
      'B-Safe Syrup from OM AYURVEDA HERBALS (₹500). View retail carton and order online via our cart.'
    ),
    (
      'powders',
      'Slim Tea',
      'slim-tea',
      'A blend of herbs packaged in a sealed green tub, marketed by OM AYURVEDA HERBALS.',
      'A blend of herbs packaged in a sealed green tub, marketed by OM AYURVEDA HERBALS.',
      1500.00,
      'Tub',
      '{"format":"Herbal Blend","pack":"Tub"}',
      false,
      100,
      '/images/products/slim-tea/packshot.webp',
      'Slim Tea',
      'Slim Tea herbal blend from OM AYURVEDA HERBALS (₹1,500). View pack details and order online via our cart.'
    ),
    (
      'oils',
      'Ortho Gen Roll-On',
      'ortho-gen-roll-on',
      'Compact 9 ml external-use deep pain relief roll-on pack.',
      'Compact 9 ml external-use deep pain relief roll-on pack.',
      125.00,
      '9 ml Roll-On',
      '{"format":"Roll-On","pack":"9 ml Roll-On"}',
      false,
      110,
      '/images/products/ortho-gen-roll-on/packshot.webp',
      'Ortho Gen Roll-On',
      'Ortho Gen Roll-On (9 ml) from OM AYURVEDA HERBALS (₹125). Compact external-use roll-on available to order online.'
    ),
    (
      'powders',
      'Nirgundi Powder',
      'nirgundi-powder',
      'Pure Nirgundi (Vitex Negundo) leaf powder supplied in a sealed 100 g jar.',
      'Pure Nirgundi (Vitex Negundo) leaf powder supplied in a sealed 100 g jar.',
      999.00,
      '100 g Jar',
      '{"format":"Herbal Powder","pack":"100 g Jar"}',
      false,
      120,
      '/images/products/nirgundi-powder/packshot.webp',
      'Nirgundi Powder',
      'Nirgundi Powder (Vitex Negundo Leaf Powder, 100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order online via our cart.'
    ),
    (
      'powders',
      'Long Pepper Powder',
      'long-pepper-powder',
      'Traditional long pepper herbal dietary powder supplied in a sealed 100 g jar.',
      'Traditional long pepper herbal dietary powder supplied in a sealed 100 g jar.',
      999.00,
      '100 g Jar',
      '{"format":"Herbal Powder","pack":"100 g Jar"}',
      false,
      130,
      '/images/products/long-pepper-powder/packshot.webp',
      'Long Pepper Powder',
      'Long Pepper Powder (100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order online via our cart.'
    ),
    (
      'powders',
      'Triphala Powder',
      'triphala-powder',
      'Triphala herbal dietary powder blend (Amalaki, Haritaki, Bibhitaki) supplied in a sealed 100 g jar.',
      'Triphala herbal dietary powder blend (Amalaki, Haritaki, Bibhitaki) supplied in a sealed 100 g jar.',
      499.00,
      '100 g Jar',
      '{"format":"Herbal Powder","pack":"100 g Jar"}',
      false,
      140,
      '/images/products/triphala-powder/packshot.webp',
      'Triphala Powder',
      'Triphala Powder (Amalaki, Haritaki, Bibhitaki, 100 g) from OM AYURVEDA HERBALS (₹499). View pack details and order online via our cart.'
    ),
    (
      'powders',
      'Mahabira Ginjalu',
      'mahabira-ginjalu',
      'Mahabira Ginjalu traditional Ayurvedic herbal preparation supplied in a sealed 100 g jar.',
      'Mahabira Ginjalu traditional Ayurvedic herbal preparation supplied in a sealed 100 g jar.',
      499.00,
      '100 g Jar',
      '{"format":"Herbal Powder","pack":"100 g Jar"}',
      false,
      150,
      '/images/products/mahabira-ginjalu/packshot.webp',
      'Mahabira Ginjalu',
      'Mahabira Ginjalu (100 g) from OM AYURVEDA HERBALS (₹499). View pack details and order online via our cart.'
    ),
    (
      'powders',
      'Punarnava Powder',
      'punarnava-powder',
      'Pure Punarnava (Boerhavia Diffusa) herbal dietary powder supplied in a sealed 100 g jar.',
      'Pure Punarnava (Boerhavia Diffusa) herbal dietary powder supplied in a sealed 100 g jar.',
      999.00,
      '100 g Jar',
      '{"format":"Herbal Powder","pack":"100 g Jar"}',
      false,
      160,
      '/images/products/punarnava-powder/packshot.webp',
      'Punarnava Powder',
      'Punarnava Powder (Boerhavia Diffusa, 100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order online via our cart.'
    ),
    (
      'powders',
      'Shankhapushpi Powder',
      'shankhapushpi-powder',
      'Pure Shankhapushpi (Convolvulus Pluricaulis) herbal dietary powder supplied in a sealed 100 g jar.',
      'Pure Shankhapushpi (Convolvulus Pluricaulis) herbal dietary powder supplied in a sealed 100 g jar.',
      999.00,
      '100 g Jar',
      '{"format":"Herbal Powder","pack":"100 g Jar"}',
      false,
      170,
      '/images/products/shankhapushpi-powder/packshot.webp',
      'Shankhapushpi Powder',
      'Shankhapushpi Powder (Convolvulus Pluricaulis, 100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order online via our cart.'
    ),
    (
      'powders',
      'Arjuna Powder',
      'arjuna-powder',
      'Pure Arjuna bark (Terminalia Arjuna) herbal dietary powder supplied in a sealed 100 g jar.',
      'Pure Arjuna bark (Terminalia Arjuna) herbal dietary powder supplied in a sealed 100 g jar.',
      999.00,
      '100 g Jar',
      '{"format":"Herbal Powder","pack":"100 g Jar"}',
      false,
      180,
      '/images/products/arjuna-powder/packshot.webp',
      'Arjuna Powder',
      'Arjuna Powder (Terminalia Arjuna Bark Powder, 100 g) from OM AYURVEDA HERBALS (₹999). View pack details and order online via our cart.'
    )
) as v(
  category_slug,
  name,
  slug,
  short_description,
  description,
  price,
  net_quantity,
  specifications,
  is_featured,
  sort_order,
  primary_image_url,
  seo_title,
  seo_description
)
join public.categories c on c.slug = v.category_slug
on conflict (slug) do nothing;

insert into public.website_content (key, section, label, content, is_published)
values (
  'homepage',
  'home',
  'Homepage Configuration',
  '{
    "eyebrow": "OM AYURVEDA HERBALS",
    "headline": "Ayurvedic & Herbal Formulations for Everyday Care",
    "supportingDescription": "Explore eighteen Ayurvedic and herbal products across capsules, tablets, oils, syrups, and powders — presented in their original packaging with simple online ordering.",
    "heroImageUrl": "/images/products/ashwagandha/packshot.webp",
    "heroImageAlt": "OM AYURVEDA HERBALS Ashwagandha Capsules bottle",
    "brandIntroEyebrow": "About OM AYURVEDA HERBALS",
    "brandIntroTitle": "Authentic Packaging & Direct Customer Care",
    "brandIntroBody": "Based in Nizamabad, Telangana, OM AYURVEDA HERBALS offers a range of capsules, tablets, external-use oils, syrups, and herbal blends. Every product on our website is shown with its real packaging photograph, clear pricing in INR, and simple online ordering.",
    "promotionalBannerEnabled": true,
    "promotionalBannerText": "",
    "showCategories": true,
    "showFeatured": true,
    "showOffers": true,
    "showBrandIntro": true,
    "showContact": true
  }'::jsonb,
  true
)
on conflict (key) do nothing;

insert into public.business_settings (
  id,
  business_name,
  logo_url,
  phone,
  email,
  address,
  whatsapp_number,
  website_url,
  social_links
)
values (
  'default',
  'OM AYURVEDA HERBALS',
  '/images/logo/omayurveda-logo.png',
  '+91 98488 78029',
  'omayurvedah@gmail.com',
  'OM AYURVEDA HERBALS, Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana - 503002, India.',
  '919848878029',
  'https://www.omayurvedaherbals.com',
  '[]'::jsonb
)
on conflict (id) do nothing;
