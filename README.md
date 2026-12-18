# Omayurveda Herbals — Website

A premium, 3D business and product showcase website for **Omayurveda Herbals**, an Ayurvedic medicines brand.

> **Status: platform Phase 1 complete — secure admin foundation in place.**
> The existing public site (homepage, catalogue, product pages, About, Contact, Gallery, Experience) is preserved. Phase 1 adds the ivory/botanical token system, shadcn/ui primitives, typed Supabase clients, database migrations with Row Level Security, a server-protected admin sign-in and a real admin overview. Catalogue CRUD, content management and legal policy copy are deliberately deferred to the next phase — see [`PHASE1_IMPLEMENTATION_REPORT.md`](./PHASE1_IMPLEMENTATION_REPORT.md).
>
> **Previous milestone: Phase 4.1** — supplied logo, product photography and prices integrated. Eleven real products fill the catalogue across five format categories, each with a static detail page and its supplied front-of-pack photography. Back-of-pack contact details and MRP remain unpublished.
>
> Platform documentation: [Architecture](./docs/ARCHITECTURE.md) · [Database](./docs/DATABASE.md) · [Environment](./docs/ENVIRONMENT.md).

---

## 1. What is included

- Next.js 16.5.1 (App Router) + TypeScript, strict mode. The brief specified Next.js 15; the repository was already on the Next 16 line, so the working version was retained and documented in `docs/ARCHITECTURE.md`.
- Tailwind CSS design system with botanical colour tokens and a fluid type scale
- Cormorant Garamond display serif + Manrope interface sans, self-hosted through `next/font`
- Shared navigation with a full-screen mobile menu, scroll states and active route styling
- Professional footer with enquiry call-to-action and editable placeholder contact details
- WhatsApp enquiry architecture:
  - configurable via `NEXT_PUBLIC_WHATSAPP_NUMBER`
  - product-aware prefilled messages
  - graceful fallback to the contact page when no number is configured
- Brand primitives: the supplied original logo (transparent web crop, cream-plaque treatment on dark surfaces), botanical line art, buttons, labels, cards, motion primitives
- Full homepage:
  - immersive dark botanical hero with a **live React Three Fiber scene**
  - editable philosophy / brand-narrative section
  - photographed collection preview linked to real product pages
  - 3D experience teaser
  - editorial chapter navigation
  - contact CTA
- 3D delivery safeguards:
  - dynamically imported Three.js scene, loaded client-side only
  - WebGL capability check with an illustrated poster fallback
  - static poster for `prefers-reduced-motion`
  - animation pauses when the scene leaves the viewport
  - capped device pixel ratio and reduced leaf count on small screens
- Full About page:
  - dark botanical hero with a placeholder atelier portrait
  - editable story chapter with an origin placeholder and pull quote
  - values triptych, brand timeline and a quality-documentation panel
  - closing enquiry call-to-action
- Searchable product catalogue:
  - eleven supplied products in five format categories
  - instant client-side search across names, references, formats and categories
  - category filters with live result counts and an announced result summary
  - empty state with one-click reset
  - product-aware WhatsApp enquiry action on every card
- Eleven static product detail pages (`/products/ashwagandha-capsules` … `/products/ortho-gen-roll-on`):
  - editorial hero with breadcrumb, supplied front-of-pack photography and product-aware WhatsApp enquiry
  - editable product record: supplied name, price, format, pack, approval register and a three-step journey
  - previous / next navigation through the catalogue
  - related products drawn from the same category
  - closing enquiry call-to-action
- Navigation stubs for Experience, Gallery and Contact
- Internal **Brand System** reference at `/design-system` (not indexed)
- Accessible focus states, skip link, semantic landmarks, reduced-motion support
- No invented business history, certifications, manufacturing claims, ingredients, pack sizes or medical benefits. Product names, front-of-pack photography and prices are supplied; back-label contact details, MRP, ingredients and directions remain unpublished.

### Platform foundation (Phase 1)

- Route groups: public site under `src/app/(site)`, admin under `src/app/(admin)`, so the two chromes stay separate.
- Design tokens remapped to ivory `#FAF8F1`, cream `#F1EDE1`, botanical green `#355B43`, sage `#91A58A`, muted gold `#B79A62` and charcoal `#292D29`, with shadcn/ui semantic aliases on top.
- shadcn/ui primitives in `src/components/shadcn/` (button, input, label, textarea, card, badge, separator, table, alert, skeleton, select, dialog, dropdown, switch, tabs, form). The existing brand button remains at `src/components/ui/Button.tsx`.
- Typed Supabase browser, server and service-role clients; `server-only` guards on every secret-bearing module.
- SQL migrations for eight tables, four enums, constraints, indexes, triggers and full Row Level Security, plus real category seed data.
- `/admin/login` with React Hook Form + Zod, Sonner feedback and honest unconfigured states; `/admin` overview inside a protected shell.
- Two-layer authorization: `src/proxy.ts` gates every `/admin/:path*` request and `requireAdmin()` re-checks the database role before rendering or acting.
- Cloudinary server-side upload/delete helpers and a signed-upload-ready image pipeline (credentials not yet supplied).
- Zod validation contracts for auth, products, categories, enquiries and website content.
- Documentation for architecture, database operation and environment setup.

## 2. Getting started

Requires Node.js `>=20.9.0`.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check without emitting |

## 3. Environment variables

Copy `.env.example` to `.env.local`. Nothing is required for the current design review; WhatsApp intentionally falls back to `/contact` until a number exists.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | International WhatsApp number, digits only (e.g. `919876543210`) |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` only once the site is approved for search (defaults to noindex) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (required for the admin) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anon key (RLS enforces access) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only privileged key; never expose to the browser |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name (server-only uploads) |
| `CLOUDINARY_API_KEY` | Cloudinary API key (server-only) |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret (server-only) |
| `CLOUDINARY_UPLOAD_FOLDER` | Upload folder; defaults to `omayurveda/products` |
| `RESEND_API_KEY` | Resend key for order-detail notification emails (optional locally) |
| `CHECKOUT_FROM_EMAIL` | Verified sender for order notifications; defaults to Resend's test sender |
| `CHECKOUT_NOTIFICATION_EMAIL` | Store inbox that receives every order request |
| `CONTACT_FORM_TO_EMAIL` | Contact form recipient; fallback store inbox for order notifications |
| `CHECKOUT_TEST_EMAIL` | Local/test only: prefills the checkout email field |

Full setup and failure behaviour: [`docs/ENVIRONMENT.md`](./docs/ENVIRONMENT.md). The public site runs without any Supabase or Cloudinary value; admin routes fail closed with an explanatory notice instead of exposing an unprotected dashboard.

## 4. Original logo

The original Omayurveda Herbals logo supplied by the client is now integrated in its true red and green — no replacement mark, recolouring or filter.

Files in `public/images/logo/`:

- `omayurveda-logo-original.jpeg` — the untouched source artwork.
- `omayurveda-logo.png` — tightly cropped, transparent-background web version used by the site.

Brand configuration lives in `src/config/site.ts`:

- `brand.logo.src` — primary logo path.
- `brand.logo.srcOnDark` — optional light-on-dark artwork. Leave empty to keep the full-colour logo on its cream plaque over dark photography.
- `brand.logo.width` / `height` — the transparent crop's intrinsic size (452 × 500).
- `brand.logo.supplied` — `true`.

To replace the artwork later, drop the new files into `public/images/logo/` and update those values. If a dedicated light-on-dark file is supplied, add it as `srcOnDark`; the navigation and footer will then use it directly without the cream plaque.

The logo is displayed at 48 px tall in the navigation and 64 px in the footer, with the source preserved at a much higher resolution for retina screens. The favicon and social-sharing image still use the existing botanical mark and can be switched to an emblem crop on request.

## 5. Business information placeholders

The following are intentionally **not invented** and must be supplied/approved:

- company history and founding story
- certifications, licences, manufacturing or quality claims
- qualifications and practitioner details
- phone, WhatsApp number, email and business address
- opening hours and Google Maps location
- product ingredients, directions, pack sizes and availability
- approved health claims and labelling
- 3D product models (GLB/GLTF)

Product **names**, **front-of-pack photography** and **prices** are now supplied and published. Prices are supplied selling prices in INR; pack sizes, taxes and shipping are not yet confirmed. The backs of the packs contain phone, email and MRP details; those images are archived privately and deliberately not shown on the website while contact details remain placeholders.

All remaining placeholders are marked in `src/config/site.ts`, `src/content/home.ts`, `src/content/about.ts`, `src/content/catalogue.ts`, and the relevant page copy. Contact placeholders are visibly labelled “to be added” rather than presented as real details. Product detail pages separate supplied fields from pending fields: the name, format, pack and price are marked **Supplied**, while ingredients, directions, pack size and availability are marked **Pending**.

## 6. Asset drop structure

```
assets/
  product-photography/
    source/          all 36 supplied JPEGs, untouched
public/
  images/
    logo/            original logo files
    products/        cut-out front-of-pack WebP files used by the site
    gallery/         medicine, packaging, brand and business photography
  models/            GLB/GLTF product models
```

The supplied phone photos were cut out and staged on the site's cream, sage and forest surfaces. The untouched originals remain in `assets/product-photography/source/` (outside `public/`) so the working packshots can be regenerated without ever replacing the client's artwork.

Image guidance for future additions:

- Product photography: 1600 × 2000 px (4:5), consistent soft botanical lighting, transparent or warm neutral background.
- Gallery: minimum 2000 px on the long edge.
- Use descriptive filenames, e.g. `product-name-front.webp`.
- Provide alt-text notes with each image where possible.
- Do not publish back-of-pack images until contact details and MRP are approved for the site.

## 7. Design system summary

| Token | Value | Use |
| --- | --- | --- |
| Ivory | `#FAF8F1` | Page canvas (`background`, `cream`) |
| Cream | `#F1EDE1` | Secondary surfaces (`cream-deep`, `secondary`) |
| Botanical Green | `#355B43` | Primary brand green (`forest`, `primary`) |
| Sage | `#91A58A` | Botanical support and focus ring (`accent`, `sage`) |
| Muted Gold | `#B79A62` | Accents and key actions (`gold`) |
| Charcoal | `#292D29` | Body text (`ink`, `foreground`) |

The earlier dark `forest-deep` and parchment aliases still exist because
existing public sections use them; the palette above is the target for new work.

Typography:

- Display — **Playfair Display**, light/regular with italic accents
- Interface — **Manrope**
- Accent — **Cormorant Garamond** italic for editorial phrases
- Labels — uppercase, 0.20–0.28em tracking

Review at `/design-system`. This route is `noindex` and publicly linked only from the footer so the client can inspect it.

## 8. Project structure

```
src/
  app/
    (site)/            public routes and SiteShell chrome
    (admin)/admin/     login, protected dashboard group
    layout.tsx         fonts, metadata, Sonner
  components/
    about/             About page sections
    admin/             AdminShell, AdminNav, AdminLoginForm
    brand/             logo, botanical motifs
    catalogue/         catalogue browser, pack artwork, shared tone surfaces
    home/              homepage sections and 3D hero portal
    icons/             WhatsApp glyph
    layout/            navigation, footer, chapter shell, SiteShell
    motion/            reveal / stagger primitives
    product/           product hero, packshot, record, related products, pager
    shadcn/            shadcn/ui primitives
    three/             React Three Fiber botanical scene
    ui/                existing brand buttons, labels, overlays, CTAs
  config/              site + navigation configuration
  content/             editable public copy
  lib/
    auth/              session lookup, requireAdmin, sign-out
    supabase/          browser, server, service-role clients and config
    validations/       Zod contracts
    cloudinary.ts      signed image upload/delete
    env.ts             server-only secret validation
    whatsapp.ts        enquiry link helpers
  proxy.ts             /admin request gate (Next 16 middleware replacement)
  types/               product/catalogue and Supabase database contracts
supabase/
  migrations/          schema, then RLS and grants
  seed.sql             real catalogue categories only
docs/                  architecture, database, environment
```

## 9. Accessibility and performance principles

- Skip-to-content link and semantic landmarks
- Visible gold focus ring on all interactive elements
- Mobile menu supports keyboard focus, Escape-to-close and focus restoration
- All decorative SVG is `aria-hidden`
- `prefers-reduced-motion` disables decorative animation globally and in Framer Motion
- Automated WCAG 2.1 A/AA audit (axe-core) passes with **zero violations** across every route, desktop and mobile, including the open mobile menu
- Text contrast was tuned to meet 4.5:1 at small sizes while preserving the muted botanical palette
- WhatsApp buttons have descriptive labels and a non-broken fallback
- The site is intentionally `noindex` until approved
- The 3D scene is `aria-hidden`, pauses off-screen, caps DPR, and does not load for reduced-motion or WebGL-unavailable visitors
- 3D geometry and materials are disposed on unmount; no product claims or data are introduced by the scene
- Product packshots carry descriptive alt text; catalogue card artwork is decorative because the product name and link label carry the same meaning
- No back-of-pack contact details, email addresses or MRP values are exposed in the published photography

## 10. Roadmap

| Phase | Scope |
| --- | --- |
| 1 | **Complete** — project setup, design system, navigation shell, brand primitives, preview homepage |
| 2 | **Complete** — full homepage and immersive 3D botanical hero |
| 3 | **Complete** — About page and product catalogue with search / category filters |
| 4 | **Complete** — individual product pages and procedural 3D viewer |
| 4.1 | **Complete** — original logo, real product names and supplied pack photography |
| 5 | WhatsApp integration across the site, contact page and gallery |
| 6 | Supabase-backed protected admin dashboard |
| 7 | SEO, sitemap, robots, performance testing, deployment preparation |

## 11. Phase 2 delivery notes

- The botanical scene uses procedural geometry — no external GLB models or stock imagery are required.
- Scene code lives in `src/components/three/BotanicalWorld.tsx`; the capability check, poster fallback and loading fade live in `src/components/home/HeroPortal.tsx`.
- When approved 3D product models arrive, they can be added alongside this scene without changing the hero architecture.
- The hero’s copy and captions remain editable in `src/content/home.ts`.
- Desktop navigation now begins at the `xl` breakpoint; laptop and tablet widths use the full-screen menu to prevent cramped navigation labels.

## 12. Phase 3 delivery notes

- About copy lives in `src/content/about.ts` and catalogue copy, categories and records in `src/content/catalogue.ts`; both are safe to edit without touching components.
- The story, timeline dates, certifications and quality entries hold labelled placeholders — nothing is presented as an approved fact.
- Catalogue search is client-side and case-insensitive across study name, reference, summary and category. Filters and search combine; the result count is announced through a polite live region.
- Cards link to their detail page; the WhatsApp action stays a separate control.
- Study artwork is decorative procedural SVG, marked `aria-hidden`, so the catalogue needs no photography to review. Approved images drop into `public/images/products/` when supplied.
- Filter buttons expose `aria-pressed`, the search field has a visible label, and the empty state offers a single reset action.
- QA: axe-core reports zero WCAG 2.1 A/AA violations on About and Products at desktop and mobile; search, filters, reset, Enter-key behaviour and reduced motion were verified at 1440, 1024, 834 and 390 px with no overflow and no console or network errors.

## 13. Phase 4 delivery notes

- All eleven catalogue records have static routes generated from `src/content/catalogue.ts`. Adding or renaming a record updates the catalogue, its page, related links and the pager automatically.
- Product copy lives in the `detail` block of `src/content/catalogue.ts`: packshot notes, the record intro, register rows, journey steps, related heading, pager labels and enquiry copy. Everything is approval-safe and editable without touching components.
- Each page carries a single `h1`, a breadcrumb with `aria-current="page"`, `generateMetadata`, and an unknown slug falls through `notFound()` to the branded 404.
- Product pages now use `ProductPackshot` with the supplied front-of-pack photography. The earlier procedural vessel is archived in `archive/phase-4-product-viewer/`; it is not part of the live build.
- `ProductRecord` shows the approval register with supplied fields marked **Supplied** (name, packaging, price) and fields still awaiting approval marked **Pending** (ingredients, directions, pack size, availability).
- Related products are drawn from the same category, then completed from the wider collection to always show three. The pager wraps around the ordered catalogue.
- The catalogue search covers product name, reference, summary, format, pack and category. Category filters and search combine; result counts are announced.
- The homepage collection preview features Ashwagandha Capsules, Ortho Gen Relax Oil and B-Safe Syrup, each linked to its record.
- QA: axe-core reports zero WCAG 2.1 A/AA violations on the catalogue and product pages at desktop (1440) and mobile (390). All eleven routes return 200; an unknown slug returns 404 with no server error. Catalogue-to-product navigation, related links, pager links, search and filters were verified. No overflow, no page errors and no failed app requests at any tested width.

## 14. Phase 4.1 delivery notes — supplied assets

- The original logo is integrated unchanged, with a transparent web crop and a cream plaque on dark surfaces.
- Product names and formats were read from the supplied packaging. Front-of-pack photographs were cut out, base-cropped to remove the original surface shadows and grass, and placed on the site's tone surfaces; no packaging, label or colour was recreated.
- Amber and dark packs sit on sage or parchment surfaces so the glass and labels stay legible. The forest surface is reserved for packs with strong colour contrast.
- Untouched source photographs are archived in `assets/product-photography/source/`. Web-ready cut-outs live in `public/images/products/` as transparent WebP files.
- Back-of-pack photographs are **not** published: they contain phone, email and MRP details that the client has asked to keep as placeholders.
- Health claims printed on the packs are not repeated as website copy. Descriptions stay neutral and state that approved claims are pending.
- Prices were supplied by the client and are published as selling prices in INR. They are labelled “Price as supplied”; pack sizes, taxes and shipping are still to be confirmed. The list included “Blood Purifier”, which is the claim printed on the B-Safe Syrup carton, so that entry is mapped to B-Safe Syrup.
- The site remains `noindex` by default and WhatsApp still falls back to `/contact` until a number is supplied.
- Supplied range: Ashwagandha Capsules, Yograj Guggul, Herbal Nutrient Capsule, Lip-O-Gen Capsule, Ortho Gen Relax Oil, Moringa Capsules, Ayur Nutri More Energy Booster Powder, Livi Kare Syrup, B-Safe Syrup, Slim Tea and Ortho Gen Roll-On, across capsules, tablets, oils & roll-ons, syrups, and powders & blends.
- QA: typecheck, lint and build are clean (22 static routes). All eleven product routes return 200 with the correct `h1`, no horizontal overflow, no broken imagery and no exposed phone, email or MRP text. Search and category filters were rechecked; axe-core reports zero WCAG 2.1 A/AA violations on the homepage, catalogue and product pages at desktop and mobile widths, including with reduced motion. Unknown slugs return 404.

## 15. Platform Phase 1 — secure foundation

The brand site is now backed by a typed Supabase/Cloudinary foundation and a
server-protected admin area. Delivered:

- Next.js App Router split into `(site)` and `(admin)` route groups. The public
  site keeps its existing chrome and content.
- Ivory/botanical token system with shadcn/ui semantic variables and 16
  primitives in `src/components/shadcn`.
- Four Supabase client modules (config, browser, server, service role) plus
  lazy environment validation. The public site builds with no credentials.
- `supabase/migrations`: eight tables, four enums, check constraints, indexes,
  `updated_at` and auth-user triggers, `is_admin()`, 19 RLS policies and API
  grants. `supabase/seed.sql` inserts the five real categories only.
- `/admin/login` (RHF + Zod + Sonner) and `/admin` overview inside `AdminShell`.
  No sample metrics, revenue or fake counts are shown.
- Two-layer authorization: `src/proxy.ts` for every `/admin/:path*` request and
  `requireAdmin()` in the protected layout. Non-admins and unauthenticated
  visitors are redirected with an explicit reason.
- Cloudinary signed upload/delete helpers, limited to 10 MB and
  JPEG/PNG/WebP/AVIF, capped at 1600 × 2000 px.
- Zod contracts for auth, products, categories, enquiries and content.
- `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/ENVIRONMENT.md`.

Deferred, with reasons:

- Admin catalogue, category, enquiry, content and settings screens. The routes
  in the brief exist in the architecture but are not built yet; Phase 2.
- Privacy, terms, shipping and refund pages. Legal copy must be supplied and
  approved; no placeholder policy text was invented.
- Contact details, WhatsApp number, business address, policies and
  testimonials. Nothing is fabricated.
- Redesign of the existing dark cinematic public sections to the light palette.
  Tokens are in place; the visual pass is a separate approved change.
- End-to-end admin sign-in and Cloudinary uploads cannot be tested until
  Supabase and Cloudinary credentials exist. See the implementation report for
  exactly what was and was not verified.

### Verification performed

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npx tsc --noEmit` | Pass |
| `npm run build` | Pass (21/21 pages; admin routes dynamic) |
| Production smoke test | `/` and `/products` 200; `/admin` 307 → `/admin/login?error=not-configured`; `/admin/login` 200 |
| Security headers | `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` present |
| Migrations | Applied cleanly to Postgres 17 with Supabase auth stubs: 8 tables, 8 with RLS, 19 policies, seed idempotent |
| RLS behaviour | Verified: anon sees only published rows and cannot set enquiry status; customers cannot write catalogue or read other profiles; admin reads/writes succeed; audit log cannot be updated |

These results are recorded in [`PHASE1_IMPLEMENTATION_REPORT.md`](./PHASE1_IMPLEMENTATION_REPORT.md), including the limitations of the local database check.

## 16. Test checkout and order-summary email

The storefront now has a localStorage-backed cart, `/cart` and `/checkout`.
Prices are always recalculated from the live catalogue: the effective unit price
is `promotionalPrice` when it is a valid value below `price`, otherwise `price`.
Duplicate slugs are merged, quantities are capped at 99, and unknown or
out-of-stock products are rejected. No shipping or tax rules are applied because
none have been supplied; the final total is the sum of the catalogue line
totals.

`POST /api/checkout` validates the customer details and cart with Zod, checks
same-origin and rate limits, recalculates the final total server-side (client
prices are ignored), and builds the order notification email. When
`RESEND_API_KEY` is set, every order request (customer name, email, phone,
delivery address, line items, quantities, savings and final total) is emailed
to the store inbox in `CHECKOUT_NOTIFICATION_EMAIL` (falling back to
`CONTACT_FORM_TO_EMAIL`, then the public site email). The email's `Reply-To` is
set to the customer's address so the store can reply directly. When the key is
missing, no email is sent and no order is persisted; the confirmation screen
shows the full summary with `mailto:`, copy and WhatsApp fallbacks.

For a local delivery test:

1. Create a free Resend account using the store inbox (for example
   `enjoybaap6@gmail.com`) and create an API key.
2. Add `RESEND_API_KEY=re_...` and
   `CHECKOUT_NOTIFICATION_EMAIL=enjoybaap6@gmail.com` to `.env.local`, restart
   the production server, then submit a test checkout. Because the email is
   addressed to the account owner, Resend test mode with the default
   `onboarding@resend.dev` sender delivers it without verifying a domain.
3. For a branded sender, verify a domain in Resend and set
   `CHECKOUT_FROM_EMAIL` to an address on that domain.

On Vercel, add the same two variables in Project Settings → Environment
Variables and redeploy. No online payment is collected and no order record is
written to Supabase yet; the store confirms stock, shipping and payment with
the customer directly.
