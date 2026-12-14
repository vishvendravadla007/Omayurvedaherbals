-- ---------------------------------------------------------------------------
-- Omayurveda Herbals — Row Level Security
-- ---------------------------------------------------------------------------
-- Public visitors may only read published products and public content, and
-- may submit a new enquiry. Every write to managed content requires an
-- authenticated profile with role = 'admin'.
-- ---------------------------------------------------------------------------

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
revoke all on function public.is_admin() from anon;
grant execute on function public.is_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.enquiries enable row level security;
alter table public.website_content enable row level security;
alter table public.testimonials enable row level security;
alter table public.admin_activity_logs enable row level security;

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------

create policy "profiles_select_own_or_admin"
on public.profiles
for select
to authenticated
using (id = auth.uid() or public.is_admin());

create policy "profiles_update_admin_only"
on public.profiles
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "profiles_delete_admin_only"
on public.profiles
for delete
to authenticated
using (public.is_admin());

-- ---------------------------------------------------------------------------
-- categories
-- ---------------------------------------------------------------------------

create policy "categories_public_read_published"
on public.categories
for select
to anon, authenticated
using (is_published = true);

create policy "categories_admin_all"
on public.categories
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- products
-- ---------------------------------------------------------------------------

create policy "products_public_read_published"
on public.products
for select
to anon, authenticated
using (is_published = true);

create policy "products_admin_all"
on public.products
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- product_images
-- ---------------------------------------------------------------------------

create policy "product_images_public_read_published_product"
on public.product_images
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.products
    where products.id = product_images.product_id
      and products.is_published = true
  )
);

create policy "product_images_admin_all"
on public.product_images
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- enquiries
-- ---------------------------------------------------------------------------

-- Anonymous submissions are accepted, but cannot set an internal status,
-- admin notes or an arbitrary product relation to unpublished data.
create policy "enquiries_public_insert"
on public.enquiries
for insert
to anon, authenticated
with check (
  status = 'new'
  and admin_notes is null
  and (
    product_id is null
    or exists (
      select 1
      from public.products
      where products.id = enquiries.product_id
        and products.is_published = true
    )
  )
);

create policy "enquiries_admin_read"
on public.enquiries
for select
to authenticated
using (public.is_admin());

create policy "enquiries_admin_update"
on public.enquiries
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "enquiries_admin_delete"
on public.enquiries
for delete
to authenticated
using (public.is_admin());

-- ---------------------------------------------------------------------------
-- website_content
-- ---------------------------------------------------------------------------

create policy "website_content_public_read_published"
on public.website_content
for select
to anon, authenticated
using (is_published = true);

create policy "website_content_admin_all"
on public.website_content
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- testimonials
-- ---------------------------------------------------------------------------

create policy "testimonials_public_read_published"
on public.testimonials
for select
to anon, authenticated
using (is_published = true);

create policy "testimonials_admin_all"
on public.testimonials
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- admin_activity_logs (append-only)
-- ---------------------------------------------------------------------------

create policy "admin_activity_logs_admin_read"
on public.admin_activity_logs
for select
to authenticated
using (public.is_admin());

create policy "admin_activity_logs_admin_insert"
on public.admin_activity_logs
for insert
to authenticated
with check (public.is_admin() and actor_id = auth.uid());

-- No update or delete policy: audit records are immutable through the API.

-- ---------------------------------------------------------------------------
-- API grants
-- ---------------------------------------------------------------------------
-- RLS remains the ultimate boundary; these grants expose only the operations
-- the policies above are designed to evaluate.

grant usage on schema public to anon, authenticated;

grant select on public.categories to anon, authenticated;
grant select on public.products to anon, authenticated;
grant select on public.product_images to anon, authenticated;
grant select on public.website_content to anon, authenticated;
grant select on public.testimonials to anon, authenticated;
grant insert on public.enquiries to anon, authenticated;

grant select on public.profiles to authenticated;
grant update on public.profiles to authenticated;
grant delete on public.profiles to authenticated;

grant select, insert, update, delete on public.categories to authenticated;
grant select, insert, update, delete on public.products to authenticated;
grant select, insert, update, delete on public.product_images to authenticated;
grant select, insert, update, delete on public.website_content to authenticated;
grant select, insert, update, delete on public.testimonials to authenticated;
grant select, insert, update, delete on public.enquiries to authenticated;
grant select, insert on public.admin_activity_logs to authenticated;

grant usage, select on all sequences in schema public to authenticated;

-- Service-role operations bypass RLS but still need table privileges.
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;
