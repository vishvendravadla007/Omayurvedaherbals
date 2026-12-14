# Database

Supabase/Postgres schema for Omayurveda Herbals. The SQL of record lives in
`supabase/migrations`; this document explains intent and operation.

## 1. Migrations

| File | Contents |
| --- | --- |
| `20261214090000_initial_schema.sql` | Enums, tables, constraints, indexes, `updated_at` triggers, auth-user → profile trigger |
| `20261214090100_row_level_security.sql` | `is_admin()` helper, RLS enablement, policies, API grants |
| `supabase/seed.sql` | The five real catalogue categories; nothing invented |

Apply with the Supabase CLI:

```bash
npx supabase link --project-ref <project-ref>
npx supabase db push
npx supabase db reset --db-url "<connection-string>"   # only for a disposable database
```

Or paste each file into the Supabase SQL editor in filename order. Do not run
the RLS migration before the schema migration.

`supabase/seed.sql` is applied by `supabase db reset`. On a hosted project, run
it manually after the migrations if the categories are wanted:

```bash
npx supabase db push
psql "<connection-string>" -f supabase/seed.sql
```

The seed is idempotent (`on conflict (slug) do nothing`).

## 2. Entity overview

```
auth.users 1 ─── 1 profiles
                     │
                     ├──< products.created_by
                     ├──< website_content.updated_by
                     └──< admin_activity_logs.actor_id

categories 1 ───< products 1 ───< product_images
                        │
                        ├──< enquiries.product_id
                        └──< testimonials.product_id

website_content        (standalone keyed content)
admin_activity_logs    (append-only audit)
```

## 3. Tables

### profiles

One row per `auth.users` entry, created automatically by the
`on_auth_user_created` trigger.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid PK | FK → `auth.users.id`, cascade delete |
| `email` | text | Copied from the auth user; not unique-constrained because auth owns identity |
| `full_name`, `avatar_url`, `phone` | text | Optional profile detail |
| `role` | `profile_role` | `customer` by default, `admin` grants dashboard access |
| `created_at`, `updated_at` | timestamptz | `updated_at` maintained by trigger |

Indexes: `profiles_role_idx`, `profiles_email_idx` (lowercased).

### categories

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid PK | `gen_random_uuid()` |
| `name` | text | 2–80 characters |
| `slug` | text unique | lowercase kebab-case |
| `description` | text | ≤ 500 characters |
| `image_url` | text | Optional Cloudinary or Supabase URL |
| `sort_order` | integer | Ascending display order |
| `is_published` | boolean | Default `true`; unpublished categories are invisible publicly |

Index: `categories_published_order_idx` for the public listing.

### products

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid PK | |
| `category_id` | uuid | FK → categories, `on delete set null` |
| `name` | text | 2–120 characters |
| `slug` | text unique | lowercase kebab-case |
| `short_description` | text | 10–240 characters |
| `description` | text | 20–10,000 characters |
| `price` | numeric(12,2) | ≥ 0 |
| `discounted_price` | numeric(12,2) | null, or between 0 and `price` |
| `ingredients` | text[] | Default empty array |
| `specifications` | jsonb | Default `[]`; intended `[{ "label": "...", "value": "..." }]` |
| `usage_instructions` | text | Optional |
| `net_quantity` | text | ≤ 100 characters (e.g. "60 capsules") |
| `manufacturer_information` | text | Optional; only publish approved text |
| `availability` | `product_availability` | `in_stock`, `out_of_stock`, `preorder` |
| `is_featured` | boolean | Homepage selection flag |
| `is_published` | boolean | Default `false`; public reads require `true` |
| `seo_title`, `seo_description` | text | ≤ 70 / ≤ 180 characters |
| `created_by` | uuid | FK → profiles, `on delete set null` |

Indexes: category, published/created, partial featured, and a GIN index over
`to_tsvector('simple', name || ' ' || short_description)`.

### product_images

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid PK | |
| `product_id` | uuid | FK → products, cascade delete |
| `cloudinary_public_id` | text | Required for later deletion/transformation |
| `secure_url` | text | Must start with `https://` |
| `alt_text` | text | 4–160 characters, required for accessibility |
| `width`, `height` | integer | Optional, positive |
| `sort_order` | integer | Gallery order |
| `is_primary` | boolean | At most one per product, enforced by a partial unique index |

### enquiries

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid PK | |
| `name` | text | 2–100 characters |
| `email`, `phone` | text | At least one must be present (check constraint) |
| `product_id` | uuid | Optional FK → products |
| `message` | text | 10–2,000 characters |
| `source` | `enquiry_source` | `contact_form`, `whatsapp`, `product_page` |
| `status` | `enquiry_status` | `new`, `in_progress`, `resolved`, `archived` |
| `admin_notes` | text | ≤ 5,000 characters |
| `created_at`, `updated_at` | timestamptz | |

Indexes: status/created, created, product.

### website_content

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid PK | |
| `key` | text unique | e.g. `home.hero`, `about.story` |
| `section` | text | 2–80 characters, for grouping in the admin |
| `label` | text | Human-readable field name |
| `content` | jsonb | Structured copy; shape is defined per key in Phase 2 |
| `is_published` | boolean | Public reads require `true` |
| `updated_by` | uuid | FK → profiles, `on delete set null` |

### testimonials

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid PK | |
| `customer_name` | text | 2–100 characters |
| `location` | text | Optional |
| `rating` | smallint | 1–5 |
| `quote` | text | 10–1,500 characters |
| `product_id` | uuid | Optional FK → products |
| `is_featured` | boolean | |
| `is_published` | boolean | Default `false` |
| `sort_order` | integer | |

Only publish testimonials that the customer actually gave. The table exists so
approved quotes can be managed later; no sample quotes are seeded.

### admin_activity_logs

| Column | Type | Notes |
| --- | --- | --- |
| `id` | bigint identity PK | |
| `actor_id` | uuid | FK → profiles, `on delete set null` |
| `action` | text | 2–80 characters, e.g. `product.publish` |
| `entity_type` | text | 2–80 characters |
| `entity_id` | text | String so it can reference any entity type |
| `metadata` | jsonb | Default `{}` |
| `created_at` | timestamptz | |

Append-only: policies allow admin `select` and `insert` only. No update or
delete policy exists, so audit rows cannot be altered through the API.

## 4. Row Level Security

| Table | anon | authenticated (non-admin) | admin |
| --- | --- | --- | --- |
| `profiles` | — | read own row | read all, update, delete |
| `categories` | read published | read published | full CRUD |
| `products` | read published | read published | full CRUD |
| `product_images` | read images of published products | same | full CRUD |
| `enquiries` | insert with `status = new`, `admin_notes` null | same | read, update, delete |
| `website_content` | read published | read published | full CRUD |
| `testimonials` | read published | read published | full CRUD |
| `admin_activity_logs` | — | — | read, insert own actor row |

Notes:

- Admin policies use `public.is_admin()`, a `security definer` function that
  checks `profiles.role` for `auth.uid()`. It is executable by `authenticated`
  only and is not exposed to `anon`.
- Public policies use `to anon, authenticated` so a signed-in admin still sees
  the public site through a normal session.
- Enquiry inserts cannot set a status other than `new`, cannot write
  `admin_notes`, and cannot attach an unpublished product.
- `profiles` has no insert policy: rows are created by the security-definer
  trigger, not by clients.
- The service role bypasses RLS. It is not used by the public site or by
  normal admin CRUD.

To verify policies in a linked project:

```sql
select tablename, policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

select relname, relrowsecurity
from pg_class
where relnamespace = 'public'::regnamespace
  and relkind = 'r'
order by relname;
```

## 5. First administrator

1. Supabase Dashboard → Authentication → Users → **Add user**.
   Use a real mailbox owned by the business; confirm the user if email
   confirmation is enabled.
2. The `on_auth_user_created` trigger creates the profile with role
   `customer`.
3. Promote it in the SQL editor:

```sql
update public.profiles
set role = 'admin'
where id = (
  select id from auth.users where email = 'owner@example.com'
)
returning id, email, role;
```

4. Verify:

```sql
select p.email, p.role
from public.profiles p
join auth.users u on u.id = p.id
where u.email = 'owner@example.com';
```

5. Sign in at `/admin/login`.

Do not create administrators by inserting into `auth.users` manually. Use the
Auth dashboard or Admin API so the password hash and identities are valid.

### Removing admin access

```sql
update public.profiles
set role = 'customer'
where id = (select id from auth.users where email = 'owner@example.com');
```

The next request is rejected by both `proxy.ts` and `requireAdmin()`.

## 6. Type generation

`src/types/database.ts` mirrors this schema by hand so the app compiles before a
project exists. After linking:

```bash
npx supabase gen types typescript --linked > src/types/database.ts
```

Re-run this whenever a migration changes columns, enums or relationships. The
generated file is authoritative; hand edits will be overwritten.

## 7. Operations and safety

- Backups: enable Supabase daily backups before the site accepts real
  enquiries.
- PITR: consider the paid add-on once the catalogue is live.
- Migrations are additive in Phase 1. Future changes should add new migration
  files rather than editing applied ones.
- Never run `drop schema public cascade` against a hosted project.
- Keep `SUPABASE_SERVICE_ROLE_KEY` out of local scripts that are committed.
- Audit retention: `admin_activity_logs` is append-only; archive rows older
  than the retention window with a scheduled job if required.
- The SQL in this phase was reviewed but not executed against a running
  Postgres/Supabase instance in this environment. Apply it to a disposable
  Supabase project first and keep the migration output in the release record.
