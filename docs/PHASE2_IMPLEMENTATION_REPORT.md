# OM AYURVEDA HERBALS — Phase 2 Implementation Report

**Prepared:** 14 December 2026  
**Implementation folder:** `website/`  
**Framework:** Next.js 16.5.1 (App Router), React 19.3.1, TypeScript 5.9, Tailwind CSS 3.4.19  
**Status:** Phase 2 build complete — locally verified, not yet deployed

---

## 1. Executive summary

Phase 2 delivers a complete, responsive, enquiry-first website for OM AYURVEDA HERBALS:

- A premium homepage with the requested split hero and the exact headline **“Discover the Essence of Ayurveda.”**
- A searchable, filterable catalogue containing all **11 products** and all **36 original product photographs**.
- A product detail page for every product, with a photo gallery, printed ingredients, pack specifications, manufacturer details and a prepared WhatsApp enquiry.
- About, Contact, Privacy, Terms & Disclaimer, 404, loading and error pages.
- Centralised business information, WhatsApp message generation, local fonts, SEO metadata, sitemap, robots and favicon.
- A reusable component structure and serialisable data types ready for a future Supabase data source.
- No checkout, payments, customer accounts, fake admin screens or data storage.

All 37 original files remain untouched. The site copies product photos into `website/public/images/products/` and generates logo derivatives from the original JPEG; a SHA-256 check confirmed all copied photos and the copied logo are byte-identical to their sources.

---

## 2. Pages delivered

| Route | Type | What it contains |
|---|---|---|
| `/` | Static | Homepage with hero, brand introduction, collections, featured products, trust section, spotlight, contact section and footer |
| `/products` | Server route with client-side browsing | All 11 products, search, four collection filters, live result count, empty state/reset, deep links from category cards and footer |
| `/products/[slug]` | Statically generated (11 paths) | Gallery, product name, MRP, introduction, ingredients, suggested use, specifications, manufacturer details, enquiry aside and related products |
| `/about` | Static | Brand story based only on supplied pack and business information; range overview; verification and enquiry process |
| `/contact` | Static | Contact details, map link, WhatsApp/phone/email actions and a WhatsApp enquiry composer |
| `/privacy` | Static | Working privacy draft covering the enquiry-only model, third-party services and hosting logs |
| `/terms` | Static | Working terms and product/medical disclaimer draft |
| `not-found` | Static | Branded 404 page with catalogue and homepage links |
| Loading / error | App Router states | Skeleton loading screen and recoverable error screen |
| `sitemap.xml`, `robots.txt`, `icon.png` | Generated metadata routes | Search-engine files and generated favicon |

**Product detail routes generated:**

`ashwagandha-capsules`, `yograj-guggul`, `herbal-nutrient-capsule`, `lip-o-gen-capsule`, `ortho-gen-relax-pain-relief-oil`, `moringa-capsules`, `livi-kare-syrup`, `ayur-nutri-more-energy-booster-powder`, `ortho-gen-deep-pain-relief-roll-on`, `b-safe-syrup`, `slim-tea`.

The production build generated **22 static/SSG pages** (including all 11 product pages, policy pages and metadata routes) alongside the server-rendered catalogue route. It completed with no build warnings. TypeScript and ESLint both pass.

---

## 3. Homepage sections delivered

1. **Header** — generated mark + typographic “Om Ayurveda / Herbals” lockup, primary navigation, active-link states, desktop WhatsApp button and accessible mobile disclosure menu.
2. **Light announcement bar** — Nizamabad descriptor, phone and email on larger screens. Kept light to respect the “avoid dark backgrounds” direction.
3. **Split hero** — exact requested headline, supplied description and buttons, native portrait Ashwagandha photo in a 4:5 frame, pack caption and manufacturing-licence line.
4. **Brand introduction** — Nizamabad base, Ayur Gen Herbals manufacturing partner, licence, range facts and full address.
5. **Category grid** — four format-based collections with representative product photos and live product counts.
6. **Featured products** — four selected products with real photos, category, price and both detail/enquiry actions.
7. **Why Choose Us** — range breadth, label transparency, licensed manufacturer and direct WhatsApp conversation — no unverified certification badges.
8. **Product spotlight** — Ashwagandha pack, printed facts, suggested use, price and enquiry actions.
9. **Contact / enquiry section** — phone, email, address, map and WhatsApp.
10. **Footer** — full original logo on a white plate, navigation, collections, address, contact details, disclaimer, policies and non-clickable social placeholders.
11. **Floating WhatsApp button** — available site-wide; enquiry includes a prepared general message.

---

## 4. Catalogue and product detail features

### Catalogue (`/products`)

- All 11 products rendered from a single typed data source.
- Four neutral collections: **Capsules & Granules (5)**, **Oils & Roll-Ons (2)**, **Syrups (2)**, **Powders & Teas (2)**.
- Search across product name, category, format, collection and ingredients.
- Filter chips combine with search; live result count updates immediately.
- Deep links such as `/products?category=syrups` initialise the matching filter.
- Empty-search state with clear/reset action.
- 4:5 photo cards, product name, category, format, short description, MRP, view-details link and WhatsApp enquiry.
- Prices labelled as MRP inclusive of taxes.

Format-based collections were chosen deliberately instead of “heart”, “liver” or “weight loss” categories. This avoids turning printed therapeutic-style claims into website positioning while labels are pending regulatory review.

### Product detail page (`/products/[slug]`)

- Photo gallery with main image and labelled thumbnails; supports front, alternate, pack-facts and ingredient panels.
- Breadcrumb, collection tag, product ID, name, tagline, MRP and short description.
- Prepared WhatsApp enquiry and direct phone action.
- Pack-size, format, collection and MRP summary.
- “About this product” introduction sourced from the pack.
- Ingredients table with printed amounts where legible; clear “pending” state where the panel is unreadable.
- Suggested-use box with printed directions and a consultation disclaimer.
- Product specifications including marketed-by and manufacturer details.
- Manufacturer block with factory address, licence and marketer address.
- Sticky enquiry aside repeating the confirmed product price.
- Related products from the same collection.
- Per-product metadata, canonical URL, Open Graph title/description/image and static params.

### Enquiry form (`/contact`)

- Name, optional phone, product selection and message.
- Builds a WhatsApp message containing the customer name, product, confirmed MRP, message and optional callback number.
- Opens WhatsApp in a new tab; the website stores no form data.
- Email fallback link and direct phone/map details alongside the form.

---

## 5. Design and accessibility

### Visual system

| Token | Value | Use |
|---|---|---|
| Cream | `#F8F3E8` | Page background |
| Ivory | `#FFFCF5` | Cards and content surfaces |
| Forest | `#204A36` / `#153326` deep | Primary text, buttons, accents |
| Sage | `#E6EADF` light / `#CDD6C3` mid | Quiet section bands, image wells |
| Gold | `#B4884B` / `#846334` ink | Labels, lines, fine accents |
| Brick | `#BC4B38` | Required-field marks, caution notes |
| Muted text | `#646C60` | Body copy on cream/ivory |

- **Fraunces Variable** for display headings and **Manrope Variable** for interface/body text, served locally through Fontsource.
- Warm cream pages, generous whitespace, botanical imagery, thin gold rules, restrained rounding and soft shadows.
- No large dark sections, no full-page gradients, no flashy animation, no generic card carousel and no stock photography.
- Motion is limited to short, one-time vertical reveals; `prefers-reduced-motion` is respected and content is visible without JavaScript.
- Primary body and label color pairs were checked against their backgrounds; muted, gold-ink, brick and forest-soft text meet at least a 4.5:1 contrast ratio on the cream/ivory surfaces used.

### Accessibility measures

- “Skip to content” link.
- Semantic header, nav, main and footer landmarks.
- One `<h1>` per page, verified across all 17 routes and five widths.
- Visible focus outlines, keyboard-operable navigation and a labelled mobile menu with `aria-expanded` / `aria-controls`.
- Labelled form controls, required-field indicators, alt text for all product imagery and descriptive link names.
- Native HTML tables for ingredients with captions and scoped headers.
- Responsive images with explicit `sizes`; hero image prioritised, other images lazy-loaded by Next.js.

A formal WCAG audit (axe or manual screen-reader testing) has not been performed; see remaining issues.

---

## 6. Content and data integrity

### Business information (centralised in `src/config/site.ts`)

- **Brand:** OM AYURVEDA HERBALS
- **Address:** Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana – 503002, India
- **Phone:** +91 98488 78029
- **Email:** omayurvedah@gmail.com
- **Manufacturer:** Ayur Gen Herbals, Prasanth Nagar, Kukatpally, Hyderabad – 500 072
- **Manufacturing licence:** T-1962/AYUR

### Confirmed catalogue prices (from pack labels)

| ID | Product | Pack | MRP |
|---|---|---|---|
| P-01 | Ashwagandha Capsules | 60 capsules | ₹999 |
| P-02 | Yograj Guggul | 60 granules | ₹999 |
| P-03 | Herbal Nutrient Capsule | 60 capsules | ₹699 |
| P-04 | Lip-O-Gen Capsule | 60 capsules | ₹999 |
| P-05 | Ortho Gen Relax Pain Relief Oil | 100 ml | ₹300 |
| P-06 | Moringa Capsules | 60 capsules | ₹999 |
| P-07 | Livi Kare Syrup | 200 ml | ₹399 |
| P-08 | Ayur Nutri MORE Energy Booster Powder | 200 g | ₹999 |
| P-09 | Ortho Gen Deep Pain Relief Roll-On | 9 ml | ₹125 |
| P-10 | B-Safe Syrup | 200 ml | ₹500 |
| P-11 | Slim Tea | 200 g | ₹1,500 |

### Content safeguards applied

- No therapeutic benefit, cure, certification or testimonial copy was invented for the website.
- Ingredient and dosage text is presented as transcribed from packaging, with a clear “refer to the physical pack” notice.
- No batch numbers or expiry dates are published, because they change per production run.
- No trust badges or certification seals are shown; the only manufacturing credential displayed is the licence printed on the packs.
- Roll-On ingredients and suggested use are marked pending.
- Slim Tea’s suggested use is marked pending.
- Slim Tea’s product page notes that its front pack does not carry the corporate logo and that the back label states it is marketed by OM AYURVEDA HERBALS.
- Privacy and Terms are explicitly labelled as drafts requiring owner/legal review.
- Social profile icons are deliberately non-clickable and labelled “Profiles coming soon.”

---

## 7. Original asset preservation and image mapping

### Asset handling

| Source | Treatment |
|---|---|
| 36 product JPEGs in the project root | Read-only. Copied byte-for-byte to `website/public/images/products/` with descriptive filenames. Never renamed, recompressed or edited at source. |
| `logo/WhatsApp Image 2026-12-11 at 8.46.07 AM.jpeg` | Read-only. Copied to `logo-original.jpg`; derivatives created for header mark, full footer logo and favicon. |
| Original files | 36 product photos + 1 logo remain in place. SHA-256 verification: **36/36 product copies and the logo copy match their sources**. |

### Generated brand files

| File | Size | Use |
|---|---|---|
| `public/images/brand/logo.png` | 488 × 535 | Trimmed full logo on white plate in footer |
| `public/images/brand/logo-mark.png` | 432 × 392 | Om/leaf mark beside typographic header lockup |
| `public/images/brand/logo-original.jpg` | 1024 × 1024 | Unmodified byte copy of the original JPEG |
| `src/app/icon.png` | 512 × 512 | Generated favicon using the Om/leaf mark |

The header uses the mark plus a typeset “Om Ayurveda / Herbals” name because the full wordmark is not legible at header height. The footer presents the full original stacked logo on a white plate. No replacement logo or recoloured version was generated.

### Complete product image mapping

| Product | Inventory ID | Public file | Role / placement |
|---|---|---|---|
| Ashwagandha Capsules | IMG-01 | `ashwagandha-front.jpg` | Card and main PDP image |
| Ashwagandha Capsules | IMG-02 | `ashwagandha-front-sealed.jpg` | Sealed alternate, PDP gallery |
| Ashwagandha Capsules | IMG-03 | `ashwagandha-pack-facts.jpg` | Pack details |
| Ashwagandha Capsules | IMG-04 | `ashwagandha-benefits.jpg` | Pack information |
| Yograj Guggul | IMG-05 | `yograj-guggul-front.jpg` | Card and main PDP image |
| Yograj Guggul | IMG-06 | `yograj-guggul-benefits.jpg` | Pack information |
| Yograj Guggul | IMG-07 | `yograj-guggul-pack-facts.jpg` | Pack details |
| Herbal Nutrient Capsule | IMG-09 | `herbal-nutrient-front.jpg` | Card and main PDP image |
| Herbal Nutrient Capsule | IMG-08 | `herbal-nutrient-front-alt.jpg` | Alternate front |
| Herbal Nutrient Capsule | IMG-10 | `herbal-nutrient-pack-facts.jpg` | Pack details |
| Herbal Nutrient Capsule | IMG-11 | `herbal-nutrient-ingredients.jpg` | Ingredient panel |
| Lip-O-Gen Capsule | IMG-12 | `lip-o-gen-front.jpg` | Card and main PDP image |
| Lip-O-Gen Capsule | IMG-13 | `lip-o-gen-pack-facts.jpg` | Pack details |
| Lip-O-Gen Capsule | IMG-14 | `lip-o-gen-ingredients.jpg` | Ingredient and use panel |
| Ortho Gen Relax Pain Relief Oil | IMG-15 | `ortho-gen-relax-oil-front.jpg` | Card and main PDP image |
| Ortho Gen Relax Pain Relief Oil | IMG-17 | `ortho-gen-relax-oil-pack-facts.jpg` | Pack details |
| Ortho Gen Relax Pain Relief Oil | IMG-16 | `ortho-gen-relax-oil-ingredients.jpg` | Ingredient and direction panel |
| Moringa Capsules | IMG-18 | `moringa-front.jpg` | Card and main PDP image |
| Moringa Capsules | IMG-19 | `moringa-pack-facts.jpg` | Pack details |
| Moringa Capsules | IMG-20 | `moringa-benefits.jpg` | Pack information |
| Livi Kare Syrup | IMG-21 | `livi-kare-front.jpg` | Card and main PDP image |
| Livi Kare Syrup | IMG-22 | `livi-kare-pack-facts.jpg` | Pack details |
| Livi Kare Syrup | IMG-23 | `livi-kare-ingredients.jpg` | Ingredient panel |
| Ayur Nutri MORE | IMG-24 | `nutri-more-front.jpg` | Card and main PDP image |
| Ayur Nutri MORE | IMG-25 | `nutri-more-pack-facts.jpg` | Pack details |
| Ayur Nutri MORE | IMG-26 | `nutri-more-supplement-facts.jpg` | Supplement facts panel |
| Ortho Gen Roll-On | IMG-27 | `ortho-gen-roll-on-front.jpg` | Card and main PDP image |
| Ortho Gen Roll-On | IMG-28 | `ortho-gen-roll-on-pack-facts.jpg` | Pack details |
| B-Safe Syrup | IMG-29 | `b-safe-front.jpg` | Card and main PDP image |
| B-Safe Syrup | IMG-30 | `b-safe-front-alt.jpg` | Alternate front |
| B-Safe Syrup | IMG-32 | `b-safe-pack-facts.jpg` | Preferred pack details |
| B-Safe Syrup | IMG-31 | `b-safe-pack-facts-alt.jpg` | Alternate pack details |
| B-Safe Syrup | IMG-33 | `b-safe-ingredients.jpg` | Ingredient panel |
| Slim Tea | IMG-34 | `slim-tea-front.jpg` | Card and main PDP image |
| Slim Tea | IMG-35 | `slim-tea-composition.jpg` | Composition panel |
| Slim Tea | IMG-36 | `slim-tea-pack-facts.jpg` | Pack details |

All images are served through `next/image`; no source image was upscaled beyond its native width. Cards use a 4:5 crop around the pack rather than stretching the 715 × 1600 sources.

---

## 8. WhatsApp and contact flows

| Entry point | Prepared message |
|---|---|
| Header, footer, floating button, mobile menu | General product enquiry |
| Product card “Enquire” | Product name + confirmed MRP + request for availability/details |
| Product detail page | Product name + confirmed MRP + availability/details request |
| Contact form | Customer name, chosen product and MRP, custom message, optional phone number |
| Phone links | `tel:+919848878029` |
| Email links | `mailto:omayurvedah@gmail.com` |
| Address | Google Maps search URL built from the central address |

Verified in-browser: the Ashwagandha PDP link decodes to a message containing **“Ashwagandha Capsules”** and **“₹999”**, and the contact form message includes the customer name, product, MRP, phone and typed question.

The website is enquiry-only. It does not take orders, payments, shipping details or store customer information.

---

## 9. Technical structure

```
website/
├─ public/
│  ├─ images/brand/            # original logo copy + generated derivatives
│  └─ images/products/         # 36 byte-identical product photo copies
├─ screenshots/                # 11 full-page verification screenshots
├─ scripts/
│  ├─ prepare-assets.mjs       # copies photos; generates logo/favicon derivatives
│  └─ verify-ui.mjs            # responsive + functional + screenshot verification
├─ src/
│  ├─ app/                     # App Router pages, metadata routes, loading/error states
│  ├─ components/
│  │  ├─ contact/              # WhatsApp enquiry form
│  │  ├─ home/                 # homepage sections
│  │  ├─ layout/               # header, footer, floating WhatsApp
│  │  ├─ motion/               # reduced-motion-aware reveal wrapper
│  │  ├─ products/             # product card, catalogue browser, gallery
│  │  └─ ui/                   # button, heading, breadcrumb, notes, logo
│  ├─ config/site.ts           # central business/contact/navigation config
│  ├─ data/                    # 11 products and four collections
│  ├─ lib/                     # price formatting, class helper, WhatsApp builders
│  └─ types/catalogue.ts       # serialisable Product/Category interfaces
├─ next.config.ts
├─ tailwind.config.ts
├─ package.json
└─ .env.example
```

### Notable implementation decisions

- **Fontsource local fonts** — no runtime network font request or layout shift from Google Fonts.
- **Client filtering with URL deep links** — `/products?category=…` initialises the correct chip; no backend needed.
- **Static product records** — no runtime database dependency in Phase 2, keeping build and hosting simple.
- **No dark sections** — footer and announcement bar are light; forest is used for text, buttons and accents.
- **Announcement bar corrected to a light sage surface** during visual review, keeping the page header airy and consistent with the brief.
- **Content visible before motion** — reveal animations animate position only, so content cannot remain invisible if scripts fail.
- **Floating WhatsApp clearance** — extra mobile footer padding prevents the floating action from covering the final footer links.

### Supabase readiness

The frontend is prepared without connecting a backend:

- `Product`, `ProductImage`, `Ingredient`, `Category` and `CategorySlug` interfaces are plain, serialisable types in `src/types/catalogue.ts`.
- All components receive products/categories through props or import from the data layer; no business data is embedded inside presentation components.
- Contact, manufacturer, navigation and policy text are centralised in `src/config/site.ts`.
- Image fields are URL strings, so Supabase Storage URLs can replace local paths without component changes.
- No Supabase client, credentials, table assumptions or fake admin screens were added.

A future phase can map database rows into the existing `Product` shape, replace `src/data/products.ts` with server-side queries, and add caching/revalidation. The public site needs no client-side Supabase key.

---

## 10. Verification performed

### Commands and results

| Command | Result |
|---|---|
| `npm install` | Completed; 393 packages; 0 vulnerabilities reported at install time |
| `npm run lint` | **Passed** — no ESLint output |
| `npm run typecheck` (`npx tsc --noEmit`) | **Passed** — TypeScript clean |
| `npm run assets` | **Passed** — copied 36 photos; generated `logo.png`, `logo-mark.png`, original copy and `src/app/icon.png` |
| `npm run build` | **Passed** — compiled, type-checked, generated 22 static/SSG pages; no warnings |
| `npm run verify:ui` | **ALL CHECKS PASSED** |

### Browser environment

- Windows, headless **Google Chrome 158.0.8127.108**
- `playwright-core 1.66.0`
- Production build served at `http://127.0.0.1:3100`

### Responsive matrix

**17 routes × 5 widths = 85 full-page checks.**

Routes tested: homepage, catalogue, all 11 product pages, About, Contact, Privacy and Terms.  
Widths tested: **375, 430, 768, 1366 and 1920 px**.

Results:

- No horizontal overflow at document or body level on any route/width.
- Every route returned HTTP 200.
- Every route has exactly one `<h1>`.
- Every route has a document title.
- Every product page contains a WhatsApp enquiry link.
- No browser console errors, page errors or same-origin network/image failures.

### Functional checks (18 passed)

- Requested homepage headline is present.
- Mobile menu trigger is visible at 375 px.
- Mobile menu opens and closes fully.
- Catalogue renders all 11 products.
- Syrups filter narrows to 2 products.
- Search combines correctly with the active category filter.
- Ingredient/product search returns Moringa.
- Live result count updates.
- Clearing search restores all 11 products.
- Category deep link initialises the correct filter.
- PDP WhatsApp link includes the product name and confirmed ₹999 price.
- PDP renders the printed ingredient table.
- Roll-On displays the required suggested-use placeholder.
- Slim Tea displays the required suggested-use placeholder.
- Enquiry form prepares a complete WhatsApp message.
- No horizontal overflow (all routes/widths).
- No console/network errors.
- Screenshot pass completed.

The full verification log is at `website/verify-report.txt`; the test script is `website/scripts/verify-ui.mjs`.

### Content/hash checks

- 36 source product images mapped.
- 36 local derivative copies present.
- 36/36 SHA-256 hashes match the originals.
- Logo copy hash matches the original.
- No batch or expiry data rendered on public pages.
- No unverified certification badges rendered.

### Visual inspection

All 11 screenshots were inspected. Adjustments made during review:

- Light announcement bar for better alignment with the “no dark backgrounds” direction.
- Strengthened muted-text contrast.
- Ensured reveal content is visible without JavaScript.
- Removed a duplicated consultation sentence from product pages.
- Added floating WhatsApp clearance at the mobile footer.

---

## 11. Screenshots

Stored in `website/screenshots/` (full-page PNGs, captured after the final build).

| File | Viewport | Page |
|---|---|---|
| `home-375.png` | 375 px | Homepage |
| `home-430.png` | 430 px | Homepage |
| `home-768.png` | 768 px | Homepage |
| `home-1366.png` | 1366 px | Homepage |
| `home-1920.png` | 1920 px | Homepage |
| `products-375.png` | 375 px | Catalogue |
| `products-1366.png` | 1366 px | Catalogue |
| `pdp-375.png` | 375 px | Ashwagandha product page |
| `pdp-1366.png` | 1366 px | Ashwagandha product page |
| `about-1366.png` | 1366 px | About |
| `contact-375.png` | 375 px | Contact |

Representative views:

<img src="website/screenshots/home-1366.png" alt="Homepage at 1366 pixels" width="720" />

<img src="website/screenshots/home-375.png" alt="Homepage at 375 pixels" width="280" /> <img src="website/screenshots/pdp-375.png" alt="Product page at 375 pixels" width="280" />

Open any file directly in a browser or image viewer for a closer look. These are full-page screenshots; fixed elements such as the floating WhatsApp button can appear at an arbitrary vertical position in the stitched image.

---

## 12. How to preview

### Local development

```powershell
cd "C:\Users\vishv\OneDrive\Desktop\omayuvervedaherbals\website"
npm install
npm run dev
```

Open **http://localhost:3000**.

### Production preview locally

```powershell
cd "C:\Users\vishv\OneDrive\Desktop\omayuvervedaherbals\website"
npm run build
npm run start
```

Open **http://localhost:3000**.

### Environment configuration

The canonical site URL drives metadata, Open Graph URLs, the sitemap and robots file. For local work the fallback `http://localhost:3000` is used. Before deployment:

```powershell
Copy-Item .env.example .env.local
```

Then set the real domain in `.env.local`:

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Rebuild after changing it, because metadata and the sitemap are generated at build time.

### Re-running the UI verification

The verification script expects a production server on port 3100 and installed Google Chrome:

```powershell
# Terminal 1
cd "C:\Users\vishv\OneDrive\Desktop\omayuvervedaherbals\website"
npm run build
npm run start -- --port 3100

# Terminal 2
cd "C:\Users\vishv\OneDrive\Desktop\omayuvervedaherbals\website"
$env:BASE_URL = "http://127.0.0.1:3100"
npm run verify:ui
```

If Chrome is installed somewhere else, set `CHROME_PATH` before running. The script refreshes all screenshots and writes the log to the terminal. To save the log again:

```powershell
$env:BASE_URL = "http://127.0.0.1:3100"
npm run verify:ui 2>&1 | Tee-Object -FilePath verify-report.txt
```

### Regenerating the web assets

```powershell
cd "C:\Users\vishv\OneDrive\Desktop\omayuvervedaherbals\website"
npm run assets
```

This reads the 37 originals in the parent folder and overwrites only the copies under `website/public/images/` and the generated favicon. It never writes to the original assets. The script expects the original filenames to remain unchanged.

---

## 13. Remaining issues and launch checklist

### Before public launch — required

- [ ] **Confirm business details, prices and availability** with the owner. Prices are transcribed from packs, not maintained in a live price list.
- [ ] **Complete pending product content:** Roll-On ingredients and suggested use; Slim Tea suggested use.
- [ ] **Verify every ingredient transcription** against the physical packs, especially quantities, spelling and per-unit basis.
- [ ] **Legal/regulatory review** of all product copy and any claims implied by the packs, including AYUSH / Drugs and Magic Remedies requirements.
- [ ] **Finalise Privacy Policy and Terms & Disclaimer** with the business/legal adviser, add an effective date, and align them with the final hosting and analytics setup.
- [ ] **Confirm the Slim Tea brand relationship** and permission to present it in the main range.
- [ ] **Set `NEXT_PUBLIC_SITE_URL`** to the production domain and rebuild.
- [ ] **Supply social URLs** or remove the “Profiles coming soon” icons before launch.
- [ ] **Provide a vector/transparent logo master** and ideally a reversed version. The current site uses the supplied raster JPEG and generated derivatives without altering the artwork.

### Recommended before launch

- [ ] Run a cross-browser pass (Safari, Firefox, Edge, iOS/Android Chrome).
- [ ] Run an axe/manual accessibility audit, including screen-reader navigation, zoom to 200% and keyboard-only form use.
- [ ] Test all WhatsApp, phone, email and map links on a real phone.
- [ ] Provide higher-resolution straight-on packshots and a wide hero image if a more photo-led homepage is wanted later.
- [ ] Replace the logo-based Open Graph image with a purpose-built 1200 × 630 social card if desired.
- [ ] Add only verified certificate/licence badges with issuing-body evidence; do not publish icons visible on packs without proof.
- [ ] Decide whether analytics/cookie consent is required; update the privacy draft if added.

### Known limitations / by design

- No online checkout, cart, payment, shipping or order management.
- No customer accounts or stored enquiries.
- No admin dashboard, CMS or Supabase connection in Phase 2.
- No published batch or expiry data, because it changes by production run.
- No therapeutic, certification or testimonial claims have been created for the site.
- The catalogue route is server-rendered and filters run client-side; with 11 products this is fast, but a future Supabase catalogue should add server-side pagination if the range grows substantially.
- Automated verification covers Chromium only and is not a substitute for a full accessibility or cross-browser audit.

---

## 14. Phase 2 acceptance checklist

- [x] Assets audited and original files preserved.
- [x] Dedicated `website` subdirectory used.
- [x] Premium cream/sage/gold/red visual system implemented.
- [x] Homepage sections and exact hero headline implemented.
- [x] All 11 products and 36 photos used.
- [x] Responsive catalogue with search, filters and deep links.
- [x] Product detail pages with gallery, ingredients, specifications and manufacturer details.
- [x] Pending-content placeholders where evidence is missing.
- [x] WhatsApp enquiries prepared with product name and confirmed MRP.
- [x] Centralised business information.
- [x] Accessible navigation, focus states, skip link and semantic structure.
- [x] SEO metadata, sitemap, robots and favicon.
- [x] Loading, error and 404 states.
- [x] Frontend prepared for a future Supabase data source.
- [x] No fake admin functionality.
- [x] Lint, typecheck and production build pass.
- [x] 17 routes verified at 375/430/768/1366/1920 px with no horizontal overflow.
- [x] No console or same-origin network errors in verification.
- [x] Screenshots captured and inspected.
- [x] Implementation report completed.

**Phase 2 implementation is complete. Deployment, content verification, legal review and any Phase 3 admin/backend work remain outside this scope.**
