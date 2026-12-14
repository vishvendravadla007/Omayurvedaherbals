-- ---------------------------------------------------------------------------
-- Omayurveda Herbals — initial database schema
-- ---------------------------------------------------------------------------
-- Apply with the Supabase CLI (`supabase db push`) or the Supabase SQL editor.
-- This migration creates the catalogue, content, enquiry and audit structures.
-- Row Level Security policies live in the following migration.
-- ---------------------------------------------------------------------------

create extension if not exists "pgcrypto" with schema extensions;

-- Roles are deliberately minimal. Only `admin` can write managed content.
create type public.profile_role as enum ('admin', 'customer');
create type public.product_availability as enum ('in_stock', 'out_of_stock', 'preorder');
create type public.enquiry_status as enum ('new', 'in_progress', 'resolved', 'archived');
create type public.enquiry_source as enum ('contact_form', 'whatsapp', 'product_page');

-- ---------------------------------------------------------------------------
-- Shared trigger helpers
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  phone text,
  role public.profile_role not null default 'customer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_full_name_length check (full_name is null or char_length(full_name) <= 120),
  constraint profiles_phone_length check (phone is null or char_length(phone) <= 30)
);

create index profiles_role_idx on public.profiles (role);
create index profiles_email_idx on public.profiles (lower(email));

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

-- Every auth user gets a profile with the least-privileged role. An existing
-- administrator promotes the first admin manually (see docs/DATABASE.md).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    nullif(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'avatar_url', '')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- categories
-- ---------------------------------------------------------------------------

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint categories_name_length check (char_length(name) between 2 and 80),
  constraint categories_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint categories_description_length check (description is null or char_length(description) <= 500)
);

create index categories_published_order_idx
  on public.categories (is_published, sort_order, name);

create trigger categories_set_updated_at
before update on public.categories
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- products
-- ---------------------------------------------------------------------------

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories (id) on delete set null,
  name text not null,
  slug text not null unique,
  short_description text not null,
  description text not null,
  price numeric(12, 2) not null,
  discounted_price numeric(12, 2),
  ingredients text[] not null default '{}'::text[],
  specifications jsonb not null default '[]'::jsonb,
  usage_instructions text,
  net_quantity text,
  manufacturer_information text,
  availability public.product_availability not null default 'in_stock',
  is_featured boolean not null default false,
  is_published boolean not null default false,
  seo_title text,
  seo_description text,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_name_length check (char_length(name) between 2 and 120),
  constraint products_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint products_short_description_length check (char_length(short_description) between 10 and 240),
  constraint products_description_length check (char_length(description) between 20 and 10000),
  constraint products_price_non_negative check (price >= 0),
  constraint products_discount_valid check (
    discounted_price is null
    or (discounted_price >= 0 and discounted_price <= price)
  ),
  constraint products_seo_title_length check (seo_title is null or char_length(seo_title) <= 70),
  constraint products_seo_description_length check (seo_description is null or char_length(seo_description) <= 180),
  constraint products_net_quantity_length check (net_quantity is null or char_length(net_quantity) <= 100)
);

create index products_category_idx on public.products (category_id);
create index products_published_idx on public.products (is_published, created_at desc);
create index products_featured_idx on public.products (is_featured) where is_featured = true;
create index products_search_idx
  on public.products
  using gin (to_tsvector('simple', name || ' ' || short_description));

create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- product_images
-- ---------------------------------------------------------------------------

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  cloudinary_public_id text not null,
  secure_url text not null,
  alt_text text not null,
  width integer,
  height integer,
  sort_order integer not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  constraint product_images_url_https check (secure_url ~ '^https://'),
  constraint product_images_alt_length check (char_length(alt_text) between 4 and 160),
  constraint product_images_width_positive check (width is null or width > 0),
  constraint product_images_height_positive check (height is null or height > 0)
);

create index product_images_product_order_idx
  on public.product_images (product_id, sort_order, created_at);
create unique index product_images_one_primary_idx
  on public.product_images (product_id)
  where is_primary = true;

-- ---------------------------------------------------------------------------
-- enquiries
-- ---------------------------------------------------------------------------

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  product_id uuid references public.products (id) on delete set null,
  message text not null,
  source public.enquiry_source not null default 'contact_form',
  status public.enquiry_status not null default 'new',
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint enquiries_name_length check (char_length(name) between 2 and 100),
  constraint enquiries_message_length check (char_length(message) between 10 and 2000),
  constraint enquiries_contact_present check (
    nullif(btrim(coalesce(email, '')), '') is not null
    or nullif(btrim(coalesce(phone, '')), '') is not null
  ),
  constraint enquiries_admin_notes_length check (admin_notes is null or char_length(admin_notes) <= 5000)
);

create index enquiries_status_created_idx on public.enquiries (status, created_at desc);
create index enquiries_created_idx on public.enquiries (created_at desc);
create index enquiries_product_idx on public.enquiries (product_id);

create trigger enquiries_set_updated_at
before update on public.enquiries
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- website_content
-- ---------------------------------------------------------------------------

create table public.website_content (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  section text not null,
  label text,
  content jsonb not null default '{}'::jsonb,
  is_published boolean not null default false,
  updated_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint website_content_key_format check (key ~ '^[a-z0-9]+([._-][a-z0-9]+)*$'),
  constraint website_content_section_length check (char_length(section) between 2 and 80),
  constraint website_content_label_length check (label is null or char_length(label) <= 120)
);

create index website_content_section_idx
  on public.website_content (section, is_published, key);

create trigger website_content_set_updated_at
before update on public.website_content
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- testimonials
-- ---------------------------------------------------------------------------

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  location text,
  rating smallint not null default 5,
  quote text not null,
  product_id uuid references public.products (id) on delete set null,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint testimonials_name_length check (char_length(customer_name) between 2 and 100),
  constraint testimonials_rating_range check (rating between 1 and 5),
  constraint testimonials_quote_length check (char_length(quote) between 10 and 1500)
);

create index testimonials_published_order_idx
  on public.testimonials (is_published, sort_order, created_at desc);

create trigger testimonials_set_updated_at
before update on public.testimonials
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- admin_activity_logs (append-only)
-- ---------------------------------------------------------------------------

create table public.admin_activity_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles (id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint admin_activity_logs_action_length check (char_length(action) between 2 and 80),
  constraint admin_activity_logs_entity_length check (char_length(entity_type) between 2 and 80)
);

create index admin_activity_logs_created_idx on public.admin_activity_logs (created_at desc);
create index admin_activity_logs_actor_idx on public.admin_activity_logs (actor_id, created_at desc);
create index admin_activity_logs_entity_idx
  on public.admin_activity_logs (entity_type, entity_id, created_at desc);
