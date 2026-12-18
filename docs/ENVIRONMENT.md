# Environment configuration

Copy `.env.example` to `.env.local` for local development. `.env.local` is
git-ignored and must never be committed. On the host (Vercel or similar), set
the same names in the project’s environment settings.

## 1. Variables

### Site

| Variable | Required | Public | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Yes | Canonical origin for metadata, sitemap and share images. Use the production origin in production. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | Yes | International format, digits only, e.g. `919876543210`. When empty, WhatsApp actions fall back to `/contact`. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | No | Yes | `true` only when the site is approved for search. Defaults to `noindex`. |

### Supabase

| Variable | Required | Public | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | For admin | Yes | Project URL from Supabase → Project Settings → API. Must be `https://` (or localhost). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For admin | Yes | Anon/publishable key. Safe in the browser; RLS enforces access. |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | **No** | Bypasses RLS. Only for privileged server maintenance and admin provisioning. Never expose to the client. |

### Cloudinary

| Variable | Required | Public | Purpose |
| --- | --- | --- | --- |
| `CLOUDINARY_CLOUD_NAME` | For uploads | **No** | Cloudinary console → Account Details. |
| `CLOUDINARY_API_KEY` | For uploads | **No** | Signed server-side uploads only. |
| `CLOUDINARY_API_SECRET` | For uploads | **No** | Never send to the browser. |
| `CLOUDINARY_UPLOAD_FOLDER` | No | **No** | Defaults to `omayurveda/products`. |

### Email and checkout notifications

| Variable | Required | Public | Purpose |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | For email | **No** | Resend API key used for order-detail notification emails. Without it, checkout still calculates the final total and offers email/WhatsApp fallbacks. |
| `CHECKOUT_FROM_EMAIL` | No | **No** | Verified sender, e.g. `OM AYURVEDA HERBALS <orders@yourdomain.com>`. Defaults to `onboarding@resend.dev`, which in Resend test mode delivers only to the account owner's address. |
| `CHECKOUT_NOTIFICATION_EMAIL` | No | **No** | Store inbox that receives every order request (customer details, items, totals). The customer's email is set as `Reply-To`. Falls back to `CONTACT_FORM_TO_EMAIL`, then the public site email. |
| `CONTACT_FORM_TO_EMAIL` | No | **No** | Store inbox for contact/enquiry copies; fallback for `CHECKOUT_NOTIFICATION_EMAIL`. |
| `CHECKOUT_TEST_EMAIL` | No | **No** | Local/test convenience only: prefills the checkout email field. Leave empty in production. |

## 2. Behaviour when values are missing

The public site is designed to run without any secret:

- **No Supabase URL/key** — public pages render normally; `/admin/*` fails
  closed and redirects to `/admin/login?error=not-configured`. The sign-in form
  is disabled with an explanatory notice.
- **No Supabase service-role key** — nothing in the current public path needs
  it. Admin CRUD will use the request-scoped client, so Phase 2 does not
  require it either.
- **No Cloudinary credentials** — the dashboard shows “Awaiting config” for
  Cloudinary. The upload helper throws a clear server-side error instead of
  attempting an unsigned upload.
- **No WhatsApp number** — enquiry buttons link to `/contact`.
- **No `RESEND_API_KEY`** — checkout validates the cart, recalculates the final
  total on the server and shows the complete order summary with `mailto:` and
  WhatsApp fallbacks. No email is sent and no order is persisted.

Never replace a missing secret with a placeholder value in production. A
placeholder URL or key produces confusing runtime failures and can send data to
the wrong project.

## 3. Local setup

```bash
cp .env.example .env.local
# fill in the values you have
npm run dev
```

Recommended order:

1. Add `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WHATSAPP_NUMBER` when known.
2. Create the Supabase project, copy the URL and anon key.
3. Run the migrations in `supabase/migrations` (see `docs/DATABASE.md`).
4. Create the first administrator and promote the profile.
5. Add Cloudinary credentials before testing image uploads in Phase 2.
6. Verify `/admin/login` and `/admin`.

## 4. Supabase setup checklist

1. Create a project and record the region.
2. Authentication → Providers → Email: enable. Decide whether email
   confirmation is required before launch.
3. Authentication → URL Configuration: set the site URL and
   `https://<domain>/auth/callback` if email links are used later. Phase 1 uses
   password sign-in only, so no callback route is required yet.
4. SQL editor: run `20261214090000_initial_schema.sql`, then
   `20261214090100_row_level_security.sql`.
5. Optionally run `supabase/seed.sql` for the five catalogue categories.
6. Add the first user, then promote the profile (see `docs/DATABASE.md` §5).
7. Confirm RLS is enabled on every table with the verification query in
   `docs/DATABASE.md` §4.
8. Copy the URL, anon key and service-role key into the host environment.
9. Keep the service-role key restricted to server-side settings. If the host
   distinguishes build/runtime secrets, supply it at runtime only.

## 5. Cloudinary setup checklist

1. Create a Cloudinary account and note the cloud name, API key and API secret.
2. Optionally create a dedicated upload preset/folder; the code uploads to
   `CLOUDINARY_UPLOAD_FOLDER` (default `omayurveda/products`).
3. Uploads are signed and server-side; no unsigned preset is needed.
4. Restrict the API key to server use. Do not expose it through
   `NEXT_PUBLIC_*`.
5. The Next.js image config already allows `res.cloudinary.com`.

## 6. Deployment

- Set every production variable in the host dashboard, not in a committed file.
- Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin.
- Keep `NEXT_PUBLIC_ALLOW_INDEXING=false` until content, contact details and
  policies are approved.
- Add the production domain to Supabase Auth URL configuration.
- Rotate the service-role key immediately if it is ever exposed in a client
  bundle, log or repository. Rotating it does not require a code change.
- Verify after deploy:
  - `/` returns 200;
  - `/admin` redirects to `/admin/login` when signed out;
  - `/admin/login` returns 200 with `noindex`;
  - signing in with an admin account reaches `/admin`;
  - signing in with a non-admin account returns `?error=forbidden`;
  - `/cart` and `/checkout` return 200 with `noindex`, and a test checkout
    shows the calculated final total;
  - when `RESEND_API_KEY` is set and `CHECKOUT_NOTIFICATION_EMAIL` is the
    Resend account owner's inbox, a test checkout reports that the order
    details were emailed and the inbox receives the customer details, items and
    final total (with Reply-To set to the customer).

## 7. Security rules

- Only `NEXT_PUBLIC_*` values may be read by client components.
- `SUPABASE_SERVICE_ROLE_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_API_KEY`,
  `RESEND_API_KEY` and `CONTACT_FORM_TO_EMAIL` are server-only.
- `src/lib/env.ts`, `src/lib/supabase/admin.ts` and `src/lib/cloudinary.ts`
  import `server-only`, so a mistaken client import fails the build rather than
  leaking secrets.
- RLS is the security boundary for the anon key. Never disable it to “make a
  query work”; fix the policy or use a server action with an admin check.
- Do not commit `.env.local`, `.env`, or exported environment dumps.
- Values pasted into chat, tickets or screenshots should be rotated.
