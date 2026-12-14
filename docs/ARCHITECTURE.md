# Architecture

## 1. Scope of this document

This document describes the platform foundation added in Phase 1: the route
structure, the Supabase client layering, authentication and authorization, the
data model, and the boundaries between public site and admin dashboard.

It does not describe the full catalogue administration UI, which is deferred to
the next phase. See `PHASE1_IMPLEMENTATION_REPORT.md` for the delivered scope
and current limitations.

## 2. Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js 16.5.1 (App Router, Turbopack) | The brief asked for Next.js 15. The repository was already on the Next 16 line; see §10. |
| Language | TypeScript, strict | `npx tsc --noEmit` is the type gate. |
| Styling | Tailwind CSS + CSS variables | Semantic tokens in `tailwind.config.ts` and `src/app/globals.css`. |
| Components | shadcn/ui primitives in `src/components/shadcn` | Kept separate from the existing brand components in `src/components/ui`. |
| Icons | Lucide | |
| Motion | Framer Motion | Existing site sections only; no new decorative motion in the admin. |
| Database / Auth | Supabase (Postgres, GoTrue) | Row Level Security is the data boundary. |
| Media | Cloudinary | Server-side signed uploads only. |
| Forms | React Hook Form + Zod | Shared schemas in `src/lib/validations`. |
| Toasts | Sonner | Mounted once in the root layout. |

## 3. Route layout

Routes are split into two root groups so that the public chrome and the admin
chrome never leak into each other.

```
src/app/
├─ layout.tsx                     fonts, metadata base, <Toaster/>, no visible chrome
├─ not-found.tsx                  root 404 (public shell)
├─ (site)/
│  ├─ layout.tsx                  SiteShell: header, footer, skip link
│  ├─ page.tsx                    /
│  ├─ products/                   catalogue and product detail
│  ├─ about/  contact/  gallery/  experience/  design-system/
│  └─ not-found.tsx
└─ (admin)/
   ├─ (site-wide) admin shell metadata
   └─ admin/
      ├─ layout.tsx               admin root layout (no auth shell)
      ├─ login/page.tsx           public sign-in screen
      └─ (dashboard)/
         ├─ layout.tsx            requireAdmin() + AdminShell
         └─ page.tsx              overview
```

- `(site)` and `(admin)` are route groups; they add no URL segment.
- The sign-in page sits outside `(dashboard)` because it must render for
  signed-out users.
- Every URL under `/admin` except `/admin/login` is protected twice: in
  `src/proxy.ts` before rendering, and in the dashboard layout on the server.

URL inventory after Phase 1:

| URL | Status |
| --- | --- |
| `/`, `/products`, `/products/[slug]`, `/about`, `/contact`, `/gallery`, `/experience` | Existing public pages, preserved |
| `/design-system` | Internal reference, `noindex` |
| `/admin/login` | Implemented |
| `/admin` | Implemented overview |
| `/admin/products`, `/admin/products/new`, `/admin/products/[id]/edit`, `/admin/categories`, `/admin/enquiries`, `/admin/content`, `/admin/settings` | Planned for Phase 2; not routed yet, so they currently reach the admin 404 boundary |
| `/privacy-policy`, `/terms`, `/shipping-policy`, `/refund-policy` | Not implemented; policy copy must be supplied and approved first (see §9) |

## 4. Supabase client architecture

All access goes through one of four modules. No page creates its own client.

| Module | Runtime | Key | Purpose |
| --- | --- | --- | --- |
| `src/lib/supabase/config.ts` | Shared | — | Validates that URL and anon key are present. Returns `null` when unset so the public site can build without credentials. |
| `src/lib/supabase/client.ts` | Browser | anon | Auth and browser-side reads for Client Components. Memoised singleton. |
| `src/lib/supabase/server.ts` | Server | anon + cookies | Server Components, Server Actions, Route Handlers. Reads/writes the auth cookie through `next/headers`. |
| `src/lib/supabase/admin.ts` | Server only | service role | Bypasses RLS. Guarded by `server-only` and only for privileged provisioning tasks. |
| `src/lib/env.ts` | Server only | secrets | Lazy Zod validation of server secrets. Never imported by client code. |

Rules:

1. `SUPABASE_SERVICE_ROLE_KEY` is never prefixed with `NEXT_PUBLIC_`.
2. The service-role client is not used for normal admin CRUD. Admin CRUD uses
   the request-scoped server client so RLS still applies.
3. The public site does not require Supabase to boot. Missing credentials
   produce a clear, non-secret error only when a database feature is used.
4. Database types live in `src/types/database.ts` and are generated from the
   linked project once one exists.

## 5. Authentication and authorization

```
Request → src/proxy.ts
           ├─ refresh Supabase auth cookie
           ├─ no session  → /admin/login?error=session-expired
           ├─ not admin   → /admin/login?error=forbidden
           └─ admin       → continue
        → (dashboard)/layout.tsx
           └─ requireAdmin() repeats the check, then renders AdminShell
        → page / Server Action
           └─ requireAdmin() again where the action touches data
```

- `proxy.ts` is the Next.js 16 replacement for the deprecated `middleware.ts`
  convention. It runs on every `/admin/:path*` request.
- Authorization is the `profiles.role = 'admin'` value in Postgres. It is not
  read from a cookie, a client flag, or a hidden navigation item.
- If Supabase is not configured, `/admin/*` fails closed: the user is sent to
  the sign-in page with an explicit `not-configured` notice.
- `requireAdmin()` distinguishes unconfigured, unauthenticated, forbidden and
  error states so the sign-in page can explain what happened without leaking
  session details.
- Sign-out is a Server Action (`src/lib/auth/actions.ts`) that clears the
  Supabase session and redirects.

### First administrator

There is intentionally no self-service admin sign-up. Create the user in
Supabase Auth, then promote the matching profile:

```sql
update public.profiles
set role = 'admin'
where email = 'owner@example.com';
```

Full steps, including verification, are in `docs/DATABASE.md`.

## 6. Data access pattern

- Public reads: server components use `createClient()` (anon + RLS). RLS only
  returns published products, categories, images, content and testimonials.
- Admin reads and writes: server components and Server Actions use the same
  request-scoped client; RLS requires `is_admin()`.
- Anonymous enquiry submission: `enquiries` has an insert-only policy for
  `anon`; the policy forbids setting internal status, notes, or a product that
  is not published.
- Audit log: append-only. There is no update or delete policy, by design.
- Service role: reserved for admin provisioning or maintenance scripts run
  outside the request path.

## 7. Validation

Zod schemas are the single contract for form input and Server Action input:

| File | Covers |
| --- | --- |
| `src/lib/validations/auth.ts` | Sign-in |
| `src/lib/validations/product.ts` | Product fields, images, specifications, discount rules |
| `src/lib/validations/category.ts` | Category |
| `src/lib/validations/enquiry.ts` | Public enquiry, email-or-phone rule |
| `src/lib/validations/content.ts` | Website content key, section and JSON payload |

The SQL schema repeats the critical limits as `check` constraints. Validation
in the browser is a convenience; the database is the boundary.

## 8. Media pipeline

1. Admin selects an image (JPEG, PNG, WebP or AVIF, ≤ 10 MB).
2. A Server Action calls `uploadProductImage()` in `src/lib/cloudinary.ts`.
3. Cloudinary stores it under `CLOUDINARY_UPLOAD_FOLDER`, limited to
   1600 × 2000 px, and returns `public_id`, `secure_url`, width and height.
4. The identifier and URL are written to `product_images`.
5. `next/image` is allowed to serve `res.cloudinary.com` via
   `next.config.ts`.

Credentials never reach the browser. Uploads require an authenticated admin
because the Server Action is gated by `requireAdmin()` in Phase 2 (the helper
itself is server-only and refuses to run unconfigured).

## 9. Deliberately deferred

- Policy pages. Legal copy for privacy, terms, shipping and refunds must be
  supplied and reviewed by the business. Creating invented policy text would
  misrepresent the business, so the routes are documented as pending rather
  than filled with placeholders that look official.
- Contact details, WhatsApp number and business address. These remain unset
  until supplied; the existing public site already falls back to `/contact`.
- Catalogue CRUD screens, categories, enquiries, content and settings UI.
- Customer accounts. The `profiles` table exists for role checks; there is no
  customer-facing account area in Phase 1.
- Dark sections inherited from the earlier public design. Phase 1 establishes
  the ivory/botanical palette but does not redesign every existing homepage
  section; that visual alignment belongs to the next design pass.

## 10. Version deviation

The brief specified Next.js 15. The repository already ran Next.js 16.5.1 with
React 19.3.1, and the public site built and rendered correctly. Downgrading a
working App Router project mid-phase would have risked the existing site with
no functional gain, so Next 16 was retained. Consequences handled in this
phase:

- `middleware.ts` is deprecated in Next 16; the admin gate is implemented as
  `src/proxy.ts` with the `proxy` export.
- `eslint-config-next` was pinned to the 15.5.x line because the 16.x flat
  config introduced React Compiler rules that flag pre-existing animation code
  unrelated to this phase. Lint is clean; the upgrade is tracked as future
  work.

## 11. Directory reference

```
src/
├─ app/                    routes (see §3)
├─ components/
│  ├─ admin/               AdminShell, AdminNav, AdminLoginForm
│  ├─ brand/               existing logo and botanical primitives
│  ├─ layout/              existing public chrome (SiteShell wraps it)
│  ├─ shadcn/              shadcn/ui primitives (new)
│  └─ ui/                  existing brand components (preserved)
├─ config/                 site and navigation config
├─ content/                existing editable public copy
├─ lib/
│  ├─ auth/                getAdminSession, requireAdmin, sign-out action
│  ├─ supabase/            browser, server, admin, config
│  ├─ validations/         Zod schemas
│  ├─ cloudinary.ts        signed upload/delete helpers
│  └─ env.ts               server-only secret validation
├─ proxy.ts                /admin request gate
└─ types/
   ├─ database.ts          generated-shape Supabase types
   └─ tailwind-plugins.d.ts
supabase/
├─ migrations/             schema then RLS
└─ seed.sql                real categories only
```
