# Phase 1 — Implementation Report

**Project:** Omayurveda Herbals website + admin dashboard
**Date:** 14 December 2026
**Scope:** Platform foundation only
**Status:** Complete, with credential-gated items not testable in this environment

---

## 1. Executive summary

Phase 1 establishes the production foundation for the new Omayurveda Herbals
platform without replacing the existing public website. The work delivers:

- a public/admin route split with reusable layouts;
- the requested ivory, cream, botanical green, sage, muted gold and charcoal
  design tokens, applied through Tailwind and shadcn/ui semantic variables;
- typed Supabase browser, server and service-role clients that do not require
  credentials to build;
- SQL migrations for eight tables, four enums, constraints, indexes, triggers
  and 19 Row Level Security policies, plus a real category seed;
- a working, validated admin sign-in screen and a real admin overview;
- server-side route protection in two independent layers;
- a server-only Cloudinary upload layer;
- Zod contracts for auth, products, categories, enquiries and content;
- architecture, database and environment documentation.

The phase deliberately does **not** build the catalogue CRUD screens, wire the
public contact form to the database, or invent policy copy. Those are
documented as next-phase work and as items requiring business-supplied content.

Verification performed in this environment:

| Gate | Result |
| --- | --- |
| `npm run lint` | **Pass**, no warnings |
| `npx tsc --noEmit` | **Pass**, no output |
| `npm run build` | **Pass**, 21/21 pages; admin routes dynamic |
| Production server smoke test | **Pass** for the routes listed in §7 |
| SQL migrations on PostgreSQL 17 | **Pass**, including RLS behaviour checks |

Not tested because Supabase and Cloudinary credentials do not exist here:
real sign-in, session cookie refresh, database-backed admin reads/writes, and
image uploads. These are called out explicitly in §8.

---

## 2. Baseline inspection

The repository was already a working Next.js public site with original logo,
supplied product photography, eleven product records, a catalogue, product
pages, About, Contact, Gallery and an internal design-system route.

Baseline health:

| Check | Baseline result |
| --- | --- |
| `npm run lint` | Passed |
| `npx tsc --noEmit` | **Failed** — `TS7016` missing type declarations for `@tailwindcss/typography` |
| `npm run build` | **Failed** on the same type error |

The type failure was fixed with `src/types/tailwind-plugins.d.ts`, which
declares the Typography and `tailwindcss-animate` plugin modules.

The existing site’s chrome (navbar and footer) lived in the root layout. It was
moved into a public-only `SiteShell` so admin pages no longer inherit shop
navigation and footer sections.

---

## 3. Delivered scope

### 3.1 Project structure

```
src/app/
  layout.tsx                      fonts, metadata, Sonner; no visible chrome
  not-found.tsx                   root fallback 404
  (site)/                         public site + SiteShell layout
  (admin)/admin/
    layout.tsx                    admin metadata, noindex, skip link
    login/page.tsx                public sign-in
    (dashboard)/
      layout.tsx                  requireAdmin() + AdminShell
      page.tsx                    overview
      loading.tsx                 layout-matched skeleton
      error.tsx                   safe error boundary
src/proxy.ts                      admin request gate
src/components/shadcn/            16 UI primitives
src/components/admin/             AdminShell, AdminNav, AdminLoginForm
src/lib/supabase/                 config, browser, server, service-role
src/lib/auth/                     getAdminSession, requireAdmin, sign-out
src/lib/validations/              auth, product, category, enquiry, content
src/types/database.ts             typed database contract
supabase/migrations/              schema + RLS
supabase/seed.sql                 real categories only
docs/                             architecture, database, environment
```

### 3.2 Design system

- Palette implemented as requested:
  - ivory `#FAF8F1`
  - cream `#F1EDE1`
  - botanical green `#355B43`
  - sage `#91A58A`
  - muted gold `#B79A62`
  - charcoal `#292D29`
- Existing semantic names (`forest`, `cream`, `gold`, `sage`, `ink`) were
  remapped so the existing public pages inherit the new palette without a
  component rewrite.
- shadcn/ui semantic variables were added in `globals.css`, with matching
  Tailwind aliases.
- Typography: Playfair Display (display), Manrope (interface), Cormorant
  Garamond italic (editorial accent). Inter was replaced by Manrope.
- Focus ring, selection colour, borders, radii and toast styling were aligned
  to the palette.
- 16 primitives created in `src/components/shadcn`: button, input, label,
  textarea, card, badge, separator, table, alert, skeleton, select, dialog,
  dropdown-menu, switch, tabs and form.
- The existing brand button at `src/components/ui/Button.tsx` was preserved;
  the shadcn button intentionally lives in a separate directory to avoid a
  Windows case-insensitive filename collision.

### 3.3 Supabase architecture

| Module | Role |
| --- | --- |
| `config.ts` | Validates presence and protocol of the public URL/key; returns `null` when unset |
| `client.ts` | Memoised browser client |
| `server.ts` | Request-scoped server client using `next/headers` cookies |
| `admin.ts` | Service-role client, `server-only`, unused by normal CRUD |
| `env.ts` | Lazy Zod validation of server secrets; `server-only` |

The public site builds and renders without Supabase values. No module uses the
service-role key in browser code, and `server-only` makes a mistaken client
import a build error.

### 3.4 Authentication and authorization

- `/admin/login` is a real form: React Hook Form + shared Zod schema + Sonner
  feedback, loading state, disabled state when unconfigured, accessible error
  alert and `noindex` metadata.
- `src/proxy.ts` (Next.js 16’s replacement for `middleware.ts`) runs on
  `/admin/:path*`:
  - refreshes the Supabase session cookie;
  - redirects unauthenticated visitors;
  - queries `profiles.role` and rejects non-admins;
  - redirects signed-in admins away from the login page;
  - fails closed with `?error=not-configured` when Supabase is absent.
- `src/lib/auth/admin.ts` repeats the session and role check in the protected
  layout and exposes explicit states: unconfigured, unauthenticated, forbidden,
  error, authenticated.
- Sign-out is a Server Action that clears the Supabase session.
- There is no self-service admin registration. The first administrator is
  promoted in SQL; the procedure is documented in `docs/DATABASE.md`.

### 3.5 Database

Eight tables: `profiles`, `categories`, `products`, `product_images`,
`enquiries`, `website_content`, `testimonials`, `admin_activity_logs`.

Four enums: `profile_role`, `product_availability`, `enquiry_status`,
`enquiry_source`.

Key integrity rules:

- email or phone required on an enquiry;
- at most one primary image per product (partial unique index);
- discount price cannot exceed the regular price;
- slug format constrained in SQL as well as Zod;
- at most one profile per auth user, created by trigger;
- `updated_at` maintained by trigger;
- `admin_activity_logs` is append-only; no update/delete policy exists.

RLS summary:

| Table | Public | Signed-in non-admin | Admin |
| --- | --- | --- | --- |
| profiles | none | own row | all rows, update/delete |
| categories | published | published | CRUD |
| products | published | published | CRUD |
| product_images | images of published products | same | CRUD |
| enquiries | insert only (`status = new`, no notes) | same | read/update/delete |
| website_content | published | published | CRUD |
| testimonials | published | published | CRUD |
| admin_activity_logs | none | none | read/insert own actor |

The `is_admin()` helper is `security definer` with a fixed empty `search_path`;
execute is granted to `authenticated` only.

### 3.6 Media

`src/lib/cloudinary.ts` provides signed, server-only upload and delete helpers:

- accepts JPEG, PNG, WebP, AVIF;
- maximum 10 MB;
- caps uploads at 1600 × 2000 px;
- stores `public_id`, `secure_url`, dimensions;
- fails with a clear error when credentials are absent;
- `next.config.ts` allows `res.cloudinary.com` and `*.supabase.co` images.

No unsigned upload preset and no browser-side API secret exist.

### 3.7 Validation

| Schema | Highlights |
| --- | --- |
| auth | email format, 8–72 character password |
| product | slug, prices, discount rule, up to 8 images, one primary, SEO limits |
| category | slug, sort order, publish flag |
| enquiry | email-or-phone rule, message limits, source enum |
| content | key format, section, JSON object payload |

The SQL check constraints repeat the critical limits, so browser validation is
never the only defence.

### 3.8 Documentation

- `docs/ARCHITECTURE.md` — routes, client layering, auth flow, media, deferred
  work, Next.js version deviation.
- `docs/DATABASE.md` — schema reference, RLS matrix, first-admin procedure,
  migration commands, verification queries, type generation.
- `docs/ENVIRONMENT.md` — every variable, public/secret classification,
  missing-variable behaviour, Supabase/Cloudinary setup checklists, deployment
  checklist, rotation guidance.
- `.env.example` — all variables with blank secrets and safety notes.
- `README.md` — current status, platform foundation summary, updated env table,
  palette, structure, verification and deferred items.

---

## 4. Files changed

### Added

- `src/types/database.ts`, `src/types/tailwind-plugins.d.ts`
- `src/lib/env.ts`
- `src/lib/supabase/config.ts`, `client.ts`, `server.ts`, `admin.ts`
- `src/lib/auth/admin.ts`, `actions.ts`
- `src/lib/cloudinary.ts`
- `src/lib/validations/auth.ts`, `product.ts`, `category.ts`, `enquiry.ts`,
  `content.ts`
- `src/proxy.ts`
- `src/components/shadcn/*` (16 files)
- `src/components/admin/AdminShell.tsx`, `AdminNav.tsx`, `AdminLoginForm.tsx`
- `src/components/layout/SiteShell.tsx`, `src/components/site/NotFoundContent.tsx`
- `src/app/(site)/layout.tsx`, `not-found.tsx`
- `src/app/(admin)/admin/layout.tsx`, `login/page.tsx`
- `src/app/(admin)/admin/(dashboard)/layout.tsx`, `page.tsx`, `loading.tsx`,
  `error.tsx`
- `supabase/migrations/20261214090000_initial_schema.sql`
- `supabase/migrations/20261214090100_row_level_security.sql`
- `supabase/seed.sql`
- `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/ENVIRONMENT.md`
- `PHASE1_IMPLEMENTATION_REPORT.md` (this file)

### Moved

- Existing public routes into `src/app/(site)/` (`page`, `template`,
  `not-found`, `products`, `about`, `contact`, `gallery`, `experience`,
  `design-system`). No route URLs changed.

### Modified

- `src/app/layout.tsx` — fonts, Sonner, no public chrome.
- `src/app/globals.css` — palette, shadcn variables, focus/selection styles.
- `tailwind.config.ts` — palette, semantic colours, animate plugin.
- `next.config.ts` — Cloudinary image host and security headers.
- `eslint.config.mjs` — compatible Next 15 lint baseline (see §6).
- `components.json` — shadcn alias points at `src/components/shadcn`.
- `.env.example` — Supabase/Cloudinary documentation.
- `README.md` — current status and platform documentation.
- `package.json` / lockfile — UI, Cloudinary, server-only, lint dependencies.
- `tsconfig.json` — Next.js auto-adjusted `jsx` and added `.next/dev/types`
  during a failed baseline build. Retained; typecheck is clean.

---

## 5. Verification log

### 5.1 Static gates

```
npm run lint      → pass, no output
npx tsc --noEmit  → pass, no output
npm run build     → pass, 21/21 pages; /admin and /admin/login dynamic
```

Build route output included:

- static: `/`, `/about`, `/contact`, `/design-system`, `/experience`,
  `/gallery`, `/products`, 11 product pages, `/_not-found`;
- dynamic: `/admin`, `/admin/login`;
- `Proxy (Middleware)` registered by Next.js.

The build prints two advisory Tailwind warnings about the existing
`duration-[1200ms]` / `duration-[1400ms]` classes being ambiguous between
transition and animation duration. These classes belong to the existing public
site, render correctly, and were not introduced by this phase; the warning is
recorded as cosmetic follow-up rather than silently rewriting working
animations.

### 5.2 Production smoke test

Built application served with `npm run start -p 3101`:

| Request | Result |
| --- | --- |
| `/` | `200` |
| `/products` | `200` |
| `/products/ashwagandha-capsules` | `200` |
| `/admin` (no Supabase config) | `307` → `/admin/login?error=not-configured` |
| `/admin/products` (no config) | `307` → `/admin/login?error=not-configured` |
| `/admin/login` | `200` |
| `/privacy-policy` | `404` — deliberately deferred, see §9 |

`/admin/login` response headers included:

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

The admin login page also emits `noindex, nofollow, nocache` metadata.

### 5.3 Database execution test

Because no hosted Supabase project is available, the two migrations were
executed against a disposable **PostgreSQL 17 (alpine)** container. The
Supabase-managed pieces were stubbed minimally:

- `auth` schema with a minimal `auth.users` (id, email, metadata);
- `anon`, `authenticated`, `service_role` roles;
- `auth.uid()` reading the `request.jwt.claim.sub` setting, matching
  Supabase’s model;
- `extensions` schema for pgcrypto.

Results:

| Check | Result |
| --- | --- |
| Schema migration | Applied with no errors |
| RLS migration | Applied with no errors |
| Tables | 8 created |
| Tables with RLS | 8 of 8 |
| Policies | 19 |
| Seed run twice | 5 categories, then 0 inserted (idempotent) |
| Anon product visibility | 1 of 2 products (only the published one) |
| Anon enquiry, status `new` | Accepted |
| Anon enquiry, status `resolved` | Rejected by RLS |
| Auth user trigger | Created profile with role `customer` |
| Customer profile visibility | Own row only (1) |
| Customer product insert | Rejected by RLS |
| Admin `is_admin()` | `true` |
| Admin profile/product visibility | 2 profiles, 2 products |
| Admin product insert | Accepted |
| Admin audit insert | Accepted |
| Audit update | Rejected by RLS (append-only) |

This validates SQL syntax, constraints, trigger wiring and policy logic. It does
**not** replace a test against a real Supabase project, because Supabase’s full
`auth` schema, JWT issuance and PostgREST role switching are not present in the
stub. Apply the migrations to a disposable Supabase project before production.

The temporary container was removed after the test. Test scripts were written
to the session temp directory, not the repository.

---

## 6. Deviations from the brief

### Next.js 16.5.1 instead of 15

The repository was already on Next.js 16.5.1 with React 19.3.1 and a working
public site. A downgrade would have risked existing behaviour for no functional
benefit. The App Router architecture requested by the brief is unchanged.

Consequences:

- Next.js 16 deprecates `middleware.ts`; the admin gate is implemented as
  `src/proxy.ts` exporting `proxy`, which the build registers as
  `Proxy (Middleware)`.
- The project remains on the Next 16 runtime, so future upgrades are smaller.

### `eslint-config-next` pinned to 15.5.x

The 16.5.x config failed under the project’s flat-config setup with a circular
structure error in the config validator, and separately introduced React
Compiler rules that flag pre-existing animation code (`useMemo` with a named
function) unrelated to this phase. The 15.5.x baseline lints the entire
repository cleanly. Migrating lint rules and refactoring those animations is
tracked as a separate change, not silently bundled into a foundation phase.

### shadcn/ui directory

shadcn components live in `src/components/shadcn`, not `src/components/ui`,
because `Button.tsx` already exists there and Windows treats `button.tsx` and
`Button.tsx` as the same filename. Both component sets are intentional.

### Policy pages

The brief lists `/privacy-policy`, `/terms`, `/shipping-policy` and
`/refund-policy`. They are not implemented in Phase 1. Publishing invented
legal terms, shipping windows or refund commitments would misrepresent the
business. The routes are documented as pending until approved copy is supplied.
They currently return the branded 404. The route inventory is recorded in
`docs/ARCHITECTURE.md`.

---

## 7. Security review

| Control | Status |
| --- | --- |
| Service-role key isolated | `server-only`, no `NEXT_PUBLIC_` prefix, unused by normal CRUD |
| Admin gate before render | `src/proxy.ts` matcher `/admin/:path*` |
| Defense in depth | `requireAdmin()` in dashboard layout |
| Role source | `profiles.role` in Postgres, not cookies or client state |
| Unconfigured behaviour | Fails closed, explains the missing configuration |
| RLS on all managed tables | Enabled and tested locally |
| Public write surface | Enquiries only; status/notes/product visibility constrained |
| Audit immutability | No update/delete policy |
| Admin self-registration | Absent |
| Login page indexing | `noindex, nofollow, nocache` |
| Security headers | `nosniff`, `DENY`, referrer policy, permissions policy |
| Secrets committed | None; `.env.example` contains blank values |
| Image upload surface | Type and size limits, signed server-side upload only |

Residual risks to manage at launch:

- The service-role helper exists even though Phase 1 does not need it. Keep the
  key set only in server runtime settings and rotate if exposed.
- Rate limiting on the public enquiry insert is not implemented. Add it at the
  route/edge layer when the contact form is wired.
- Supabase Auth email confirmation and password policy must be configured in
  the dashboard; they are project settings, not code.
- No CSRF-specific layer is needed for the current Server Actions because
  Next.js checks action origins, but the enquiry endpoint must be reviewed when
  added.

---

## 8. Not tested / credential-gated

The following could not be exercised end-to-end in this environment:

1. **Admin sign-in against Supabase** — no project URL, anon key or user.
   Form validation, disabled/unconfigured states and copy were reviewed, but a
   successful login, cookie write, session refresh and redirect to `/admin`
   remain untested.
2. **Authorization with a real non-admin account** — RLS and `is_admin()` were
   tested in PostgreSQL, but the full PostgREST + GoTrue path was not.
3. **Service-role operations** — no key was available, and none are used by
   Phase 1 UI.
4. **Cloudinary upload/delete** — no credentials; the helper compiles but has
   not uploaded a real file.
5. **Database-backed dashboard data** — the overview intentionally shows
   readiness states, not live records. There is no catalogue UI to query yet.
6. **Browser/axe audit of the new admin pages** — automated WCAG testing was
   not run in this phase. The existing public pages retain their earlier audit;
   the new screens use labelled fields, a single `h1`, semantic landmarks,
   visible focus styles and an error `role="alert"`, but a dedicated audit is
   still required.
7. **Hosted Supabase migration run** — SQL was executed on stock PostgreSQL 17
   with auth stubs, not on Supabase’s managed schema.

To close these gaps, provision the services and run the checklist in §10.

---

## 9. Known limitations and deferred work

| Item | Reason / next step |
| --- | --- |
| `/admin/products`, `/admin/products/new`, `/admin/products/[id]/edit` | Phase 2 catalogue CRUD; currently protected but unrouted |
| `/admin/categories`, `/admin/enquiries`, `/admin/content`, `/admin/settings` | Phase 2 modules; currently protected but unrouted |
| Public contact form persistence | `enquiries` table and schema exist; the existing form still uses the old flow. Wire it in Phase 2 with rate limiting and success/error states |
| Policy pages | Await approved legal copy |
| Real contact details, WhatsApp, address | Await business input; no invention |
| Testimonials UI | Table ready; only real, approved quotes should be inserted |
| Public pages reading Supabase | Still use `src/content`; migrating them is a later content phase |
| Dark cinematic public sections | Existing design preserved; the new light palette is applied to the foundation and admin, not a full public redesign |
| Lint config upgrade | Pin documented in §6; dedicated migration needed |
| Tailwind duration warnings | Pre-existing cosmetic warnings in public animation classes |
| Customer accounts | Not in scope; `profiles` exists for role checks |
| Email notifications | `RESEND_API_KEY` / `CONTACT_FORM_TO_EMAIL` reserved but unused |

---

## 10. Go-live checklist

1. Create the Supabase project.
2. Run `20261214090000_initial_schema.sql`, then
   `20261214090100_row_level_security.sql`, then optionally `supabase/seed.sql`.
3. Verify 8 tables have RLS and 19 policies exist (queries in
   `docs/DATABASE.md`).
4. Create the owner user in Supabase Auth and promote the profile to `admin`.
5. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and, only if
   needed, `SUPABASE_SERVICE_ROLE_KEY` in the host environment.
6. Sign in at `/admin/login`; confirm a non-admin account receives
   `?error=forbidden`; sign out and confirm the session is cleared.
7. Add Cloudinary credentials and upload one test image; confirm the returned
   `public_id` and URL, then delete it.
8. Set `NEXT_PUBLIC_SITE_URL`; keep `NEXT_PUBLIC_ALLOW_INDEXING=false` until
   content and policies are approved.
9. Supply and publish policy pages and contact details.
10. Run a browser accessibility audit on `/admin/login` and `/admin` at mobile
    and desktop widths.

---

## 11. Recommended next phase

**Phase 2 — Catalogue management**

1. Product list with search, status filter, pagination and empty/loading/error
   states.
2. Create/edit product form using `productFormSchema`, category select,
   discount validation, ingredient/specification repeaters.
3. Cloudinary image upload, ordering, primary-image enforcement and deletion.
4. Server Actions with `requireAdmin()`, Zod re-validation, RLS-backed writes
   and audit-log entries.
5. Category management and publish/unpublish controls.
6. Enquiry inbox with status transitions and internal notes.
7. End-to-end tests against a disposable Supabase project, including
   non-admin denial and RLS regression checks.

**Phase 3 — Content and public integration**

1. Website content editor and published-content reads.
2. Contact form → `enquiries` with rate limiting and email notification.
3. Policy pages with approved copy.
4. Public pages migrated from static content where appropriate.
5. Design alignment of the remaining dark public sections to the ivory
   palette, if approved.

---

## 12. Conclusion

The Phase 1 foundation is in place and the repository passes lint, typecheck and
production build. The public site still renders, admin URLs are gated on the
server, the SQL schema and RLS policies execute and behave as intended in a
local PostgreSQL test, and all remaining credential-dependent work is clearly
identified rather than claimed as tested.

No mock admin metrics, fake business details, invented policies or placeholder
catalogue CRUD were added. The next step is to provision Supabase/Cloudinary,
complete the login/upload verification, and begin catalogue management.
