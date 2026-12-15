-- ---------------------------------------------------------------------------
-- OM AYURVEDA HERBALS — CMS Offers, Business Settings & Storefront Alignment
-- ---------------------------------------------------------------------------
-- Additive migration extending the initial schema without disturbing existing
-- tables, rows, or policies.
-- ---------------------------------------------------------------------------

-- 1. Product ordering and fallback pack photograph path ---------------------

alter table public.products
  add column if not exists sort_order integer not null default 0;

alter table public.products
  add column if not exists primary_image_url text;

create index if not exists products_published_sort_order_idx
  on public.products (is_published, sort_order asc, created_at desc);

-- 2. Enquiry status enum expansion ------------------------------------------

alter type public.enquiry_status add value if not exists 'contacted';
alter type public.enquiry_status add value if not exists 'order_confirmed';
alter type public.enquiry_status add value if not exists 'completed';
alter type public.enquiry_status add value if not exists 'cancelled';

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);

-- 3. Offers & promotions -----------------------------------------------------

create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 2 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text not null default '' check (char_length(description) <= 2000),
  discount_percentage numeric(5, 2)
    check (
      discount_percentage is null
      or (discount_percentage > 0 and discount_percentage <= 90)
    ),
  promo_price numeric(10, 2)
    check (promo_price is null or promo_price > 0),
  banner_url text,
  banner_public_id text,
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  is_active boolean not null default true,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint offers_single_pricing_mode check (
    not (discount_percentage is not null and promo_price is not null)
  ),
  constraint offers_valid_date_window check (
    ends_at is null or ends_at > starts_at
  )
);

drop trigger if exists offers_set_updated_at on public.offers;
create trigger offers_set_updated_at
  before update on public.offers
  for each row execute function public.set_updated_at();

create index if not exists offers_active_window_idx
  on public.offers (is_active, starts_at, ends_at);

create table if not exists public.offer_products (
  offer_id uuid not null references public.offers (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  promo_price numeric(10, 2) check (promo_price is null or promo_price > 0),
  primary key (offer_id, product_id)
);

create index if not exists offer_products_product_idx
  on public.offer_products (product_id);

-- Enforce that any promotional price has a valid underlying product price
-- and is strictly below the regular selling price.
create or replace function public.validate_offer_product_price()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_product_price numeric(10, 2);
  v_offer_promo_price numeric(10, 2);
  v_effective_promo numeric(10, 2);
begin
  select p.price
    into v_product_price
    from public.products p
   where p.id = new.product_id;

  if v_product_price is null or v_product_price <= 0 then
    raise exception 'Product % must have a valid positive price before attaching an offer.', new.product_id;
  end if;

  select o.promo_price
    into v_offer_promo_price
    from public.offers o
   where o.id = new.offer_id;

  v_effective_promo := coalesce(new.promo_price, v_offer_promo_price);

  if v_effective_promo is not null and v_effective_promo >= v_product_price then
    raise exception 'Promotional price (%) must be strictly lower than product price (%).',
      v_effective_promo, v_product_price;
  end if;

  return new;
end;
$$;

drop trigger if exists offer_products_validate_price on public.offer_products;
create trigger offer_products_validate_price
  before insert or update on public.offer_products
  for each row execute function public.validate_offer_product_price();

-- 4. Business settings singleton ---------------------------------------------

create table if not exists public.business_settings (
  id text primary key default 'default' check (id = 'default'),
  business_name text not null default 'OM AYURVEDA HERBALS'
    check (char_length(trim(business_name)) >= 2),
  logo_url text not null default '/images/logo/omayurveda-logo.png',
  logo_public_id text,
  phone text not null default '+91 98488 78029',
  email text not null default 'omayurvedah@gmail.com',
  address text not null default 'OM AYURVEDA HERBALS, Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana - 503002, India.',
  whatsapp_number text not null default '919848878029'
    check (whatsapp_number ~ '^[0-9]{10,15}$'),
  website_url text not null default 'https://www.omayurvedaherbals.com',
  social_links jsonb not null default '[]'::jsonb
    check (jsonb_typeof(social_links) = 'array'),
  updated_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now()
);

drop trigger if exists business_settings_set_updated_at on public.business_settings;
create trigger business_settings_set_updated_at
  before update on public.business_settings
  for each row execute function public.set_updated_at();

-- 5. Row-Level Security & grants ---------------------------------------------

alter table public.offers enable row level security;
alter table public.offer_products enable row level security;
alter table public.business_settings enable row level security;

drop policy if exists "offers_select_public" on public.offers;
create policy "offers_select_public"
  on public.offers
  for select
  to anon, authenticated
  using (
    is_active = true
    and starts_at <= now()
    and (ends_at is null or ends_at > now())
  );

drop policy if exists "offers_select_admin" on public.offers;
create policy "offers_select_admin"
  on public.offers
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "offers_insert_admin" on public.offers;
create policy "offers_insert_admin"
  on public.offers
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "offers_update_admin" on public.offers;
create policy "offers_update_admin"
  on public.offers
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "offers_delete_admin" on public.offers;
create policy "offers_delete_admin"
  on public.offers
  for delete
  to authenticated
  using (public.is_admin());

drop policy if exists "offer_products_select_public" on public.offer_products;
create policy "offer_products_select_public"
  on public.offer_products
  for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.offers o
      where o.id = offer_products.offer_id
        and o.is_active = true
        and o.starts_at <= now()
        and (o.ends_at is null or o.ends_at > now())
    )
    and exists (
      select 1
      from public.products p
      where p.id = offer_products.product_id
        and p.is_published = true
    )
  );

drop policy if exists "offer_products_select_admin" on public.offer_products;
create policy "offer_products_select_admin"
  on public.offer_products
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "offer_products_insert_admin" on public.offer_products;
create policy "offer_products_insert_admin"
  on public.offer_products
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "offer_products_update_admin" on public.offer_products;
create policy "offer_products_update_admin"
  on public.offer_products
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "offer_products_delete_admin" on public.offer_products;
create policy "offer_products_delete_admin"
  on public.offer_products
  for delete
  to authenticated
  using (public.is_admin());

drop policy if exists "business_settings_select_public" on public.business_settings;
create policy "business_settings_select_public"
  on public.business_settings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "business_settings_insert_admin" on public.business_settings;
create policy "business_settings_insert_admin"
  on public.business_settings
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "business_settings_update_admin" on public.business_settings;
create policy "business_settings_update_admin"
  on public.business_settings
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "business_settings_delete_admin" on public.business_settings;
create policy "business_settings_delete_admin"
  on public.business_settings
  for delete
  to authenticated
  using (public.is_admin());

grant select on public.offers, public.offer_products, public.business_settings to anon, authenticated;
grant insert, update, delete on public.offers, public.offer_products, public.business_settings to authenticated;
