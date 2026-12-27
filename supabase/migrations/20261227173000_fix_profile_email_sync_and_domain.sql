-- ---------------------------------------------------------------------------
-- OM AYURVEDA HERBALS — Sync auth.users email updates & align default domain
-- ---------------------------------------------------------------------------
-- Additive migration:
-- 1. Keeps public.profiles.email synchronized whenever a user's email changes
--    in Supabase Auth (previously only synced on INSERT).
-- 2. Updates the business_settings.website_url column default to the live
--    omayurvedaherbals.xyz domain.
-- ---------------------------------------------------------------------------

create or replace function public.handle_user_email_updated()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email is distinct from old.email then
    update public.profiles
    set email = new.email
    where id = new.id;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_email_updated on auth.users;
create trigger on_auth_user_email_updated
after update of email on auth.users
for each row execute function public.handle_user_email_updated();

alter table public.business_settings
  alter column website_url set default 'https://omayurvedaherbals.xyz';
