-- ---------------------------------------------------------------------------
-- Omayurveda Herbals — seed data
-- ---------------------------------------------------------------------------
-- Only real, supplied catalogue categories are seeded. Business contact
-- details, testimonials and policy copy are intentionally absent: they must
-- be approved and entered by an administrator.
-- ---------------------------------------------------------------------------

insert into public.categories (name, slug, description, sort_order, is_published)
values
  ('Capsules', 'capsules', 'Capsule-format Ayurvedic and herbal products.', 10, true),
  ('Tablets', 'tablets', 'Tablet-format Ayurvedic preparations.', 20, true),
  ('Oils & roll-ons', 'oils-roll-ons', 'External-use oils and roll-on formats.', 30, true),
  ('Syrups', 'syrups', 'Liquid herbal syrups.', 40, true),
  ('Powders & blends', 'powders-blends', 'Powders, teas and blend formats.', 50, true)
on conflict (slug) do nothing;
