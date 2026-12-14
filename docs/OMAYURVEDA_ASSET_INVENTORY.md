# OMAYURVEDA HERBALS — Digital Asset Inventory

**Inspection date:** 14 December 2026  
**Assets folder:** `C:\Users\vishv\OneDrive\Desktop\omayuvervedaherbals`  
**Inspection type:** Read-only audit. No original file was renamed, moved, edited, recompressed, or deleted.  
**Report created:** `OMAYURVEDA_ASSET_INVENTORY.md` (new file; the only file added to the folder)

---

## Snapshot

| Metric | Result |
|---|---|
| Files inspected | **37** |
| Total size | **5.99 MB** (6,277,709 bytes) |
| Subfolders | 1 (`logo/`) |
| Logo assets | **1** |
| Product photographs | **36** |
| Distinct products identified | **11** |
| Banners / promotional graphics | **0** |
| Text, description or business documents | **0** |
| Website source files | **0** |
| Image formats | JPEG only |
| Integrity check | All 37 files open and decode successfully |

**Key findings**

1. **The original company logo is** `logo/WhatsApp Image 2026-12-11 at 8.46.07 AM.jpeg` — a 1024 × 1024 JPEG on a white background. It is the only dedicated logo file and the same mark appears on 10 of the 11 product labels; Slim Tea carries separate "slim tea" branding on its front.
2. **All 36 product photos are loose WhatsApp images in the root folder.** There are no product subfolders and no descriptive filenames.
3. **There are no banners, promotional graphics, lifestyle photos, or designed social media creatives.** The 36 images are raw pack shots on an artificial-grass backdrop.
4. **There are no text files, product descriptions, catalogues, price lists, or policy documents.** All product names, prices, and business details exist only inside the photographs of the packaging.
5. **There is no existing website source code.** No HTML, CSS, JS, JSON, package manifest, or repository was found.
6. **Every product photo is portrait-only** (700–771 px wide × 1,370–1,600 px tall). This is enough for product cards and detail pages, but not for full-width hero banners.

**Abbreviations used below:** PDP = product detail page; MRP = maximum retail price as printed on the pack; KB = 1,024 bytes.

---

## 1. Original Company Logo

### 1.1 Identification

| ID | File name | File type | File size | Dimensions | Asset category | Recommended usage |
|---|---|---|---|---|---|---|
| **L-01** | `logo/WhatsApp Image 2026-12-11 at 8.46.07 AM.jpeg` | JPEG | 34.2 KB (35,067 bytes) | 1024 × 1024 | **Brand identity — original company logo** | Header brand mark; footer only on a white/cream background or after an approved reversed version exists; source for favicon and social avatar; packaging and invoice reference. |

**This is the original company logo.** Evidence:

- It is the only image in the dedicated `logo/` folder.
- It contains the full brand lockup: Om symbol, green lotus/leaf mark, orange arc, red "AYURVEDA" wordmark, and green "HERBALS" wordmark.
- The identical Om/leaf mark and "AYURVEDA HERBALS" wordmark are printed on 10 of the 11 product packs (all except the Slim Tea front, which uses separate "slim tea" branding).

### 1.2 Logo condition and limitations

| Attribute | Assessment |
|---|---|
| Format | JPEG — raster, no transparency channel |
| Background | Pure white |
| Canvas usage | The artwork occupies roughly the central 40% of the square; there is a large white margin that should be trimmed in a **derivative**, never in the original |
| Edge quality | Acceptable at header size, but JPEG edges are slightly soft; not suitable for large-format print |
| Artifacts | A very faint compression smudge exists in the lower-right white area, outside the logo mark; trimming removes it |
| Vector master | **Not present** (no AI, EPS, SVG, PDF, or transparent PNG) |
| Reversed/white version | **Not present** — the logo cannot be placed on a dark green footer without a new approved export |
| Brand-name mismatch | The logo wordmark reads **"AYURVEDA HERBALS"**, while the packaging entity is **"OM AYURVEDA HERBALS"**. Use the full company name in text and keep the logo artwork unaltered. |
| Folder-name typo | The folder is spelled `omayuvervedaherbals` (extra "r"). Do not rename it during this phase; use the correct slug `om-ayurveda-herbals` for the future website project. |

**Safe interim web treatment**

- Place the logo on a white header bar at 40–56 px height. Trim the white canvas first in a generated derivative so the mark is legible at that size.
- On a cream background, CSS `mix-blend-mode: multiply` can hide the white JPEG box, but this is a workaround, not a substitute for a transparent asset.
- Do **not** stretch, recolor, outline, or upscale the logo. Do **not** generate a replacement logo.
- Request the original vector or a transparent PNG export from the brand owner/designer before the final design freeze.

---

## 2. Product Photographs

### 2.1 Overview

| Photo role | Count | Notes |
|---|---|---|
| Front / primary or alternate pack shot | 14 | Best candidates for catalogue cards |
| Back / pack-facts panel | 12 | Legible MRP, batch, licence, address |
| Ingredient / benefits / dosing panel | 10 | Text-heavy; better in PDP accordions than thumbnails |
| **Total** | **36** | 11 products |

All product images are JPEG, portrait orientation, and carry WhatsApp filenames dated 11 December 2026. EXIF metadata has been stripped by WhatsApp; only orientation/resolution tags remain. They are standard RGB JPEGs at 96 DPI metadata, with no usable embedded colour profile for print work.

### 2.2 Product-to-image index

| Product | Photo IDs | Primary image |
|---|---|---|
| Ashwagandha Capsules | IMG-01 to IMG-04 | IMG-01 |
| Yograj Guggul | IMG-05 to IMG-07 | IMG-05 |
| Herbal Nutrient Capsule | IMG-08 to IMG-11 | IMG-09 |
| Lip-O-Gen Capsule | IMG-12 to IMG-14 | IMG-12 |
| Ortho Gen Relax Pain Relief Oil | IMG-15 to IMG-17 | IMG-15 |
| Moringa Capsules | IMG-18 to IMG-20 | IMG-18 |
| Livi Kare Syrup | IMG-21 to IMG-23 | IMG-21 |
| Ayur Nutri MORE Energy Booster Powder | IMG-24 to IMG-26 | IMG-24 |
| Ortho Gen Deep Pain Relief Roll-On | IMG-27 to IMG-28 | IMG-27 |
| B-Safe Syrup | IMG-29 to IMG-33 | IMG-29 |
| Slim Tea | IMG-34 to IMG-36 | IMG-34 |

---

### 2.3 Ashwagandha Capsules — 4 photos

**Label information:** 60 capsules · MRP ₹999 (incl. taxes) · Batch AG-27 · Mfg 11/2026 · Exp 10/2029 · Mfg. Lic. T-1962/AYUR · "Ashwagandha Capsules" with root illustration.

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-01** | `WhatsApp Image 2026-12-11 at 8.43.30 AM.jpeg` | JPEG | 182.2 KB | 715 × 1600 | Product photo — front / primary | **Primary product-card image and PDP main image.** Cleanest, straightest shot; crop 4:5 around the bottle. |
| **IMG-02** | `WhatsApp Image 2026-12-11 at 8.43.32 AM.jpeg` | JPEG | 173.7 KB | 771 × 1582 | Product photo — front / alternate (sealed) | PDP gallery second image or social post; widest source among all product photos. The shrink wrap reflects light, so keep it secondary. |
| **IMG-03** | `WhatsApp Image 2026-12-11 at 8.43.30 AM (1).jpeg` | JPEG | 184.2 KB | 715 × 1600 | Product photo — pack facts | PDP "Pack details" accordion and label-transparency section. Shows MRP, batch, licence, manufacturer and contact details. |
| **IMG-04** | `WhatsApp Image 2026-12-11 at 8.43.30 AM (2).jpeg` | JPEG | 172.9 KB | 715 × 1600 | Product photo — benefits panel | PDP benefits/dosage section as a supporting image; text-heavy, so do not use as a thumbnail. |

---

### 2.4 Yograj Guggul — 3 photos

**Label information:** 60 granules · MRP ₹999 · Batch AG-34 · Mfg 11/2026 · Exp 10/2029 · "Vata Balancing Formula For The Joints, Nerves & Muscles."

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-05** | `WhatsApp Image 2026-12-11 at 8.43.31 AM.jpeg` | JPEG | 183.9 KB | 715 × 1600 | Product photo — front / primary | **Primary catalogue card and PDP hero image.** Strong label legibility; crop 4:5. |
| **IMG-06** | `WhatsApp Image 2026-12-11 at 8.43.34 AM.jpeg` | JPEG | 125.0 KB | 700 × 1370 | Product photo — back / benefits & dosing panel | PDP "How it works" and "Dosage" content. Lowest-resolution product image; keep it out of large layouts. |
| **IMG-07** | `WhatsApp Image 2026-12-11 at 8.43.35 AM.jpeg` | JPEG | 188.3 KB | 715 × 1600 | Product photo — back / pack facts | PDP pack-details section and internal verification of batch/licence. |

---

### 2.5 Herbal Nutrient Capsule — 4 photos

**Label information:** 60 capsules · MRP ₹699 · Batch AG-54 · Mfg 08/2025 · Exp 07/2028 · "Immunity and Multivitamin" positioning.

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-08** | `WhatsApp Image 2026-12-11 at 8.43.32 AM (1).jpeg` | JPEG | 167.1 KB | 715 × 1600 | Product photo — front / alternate | PDP gallery alternate and social post; three-quarter angle with good ingredient imagery. |
| **IMG-09** | `WhatsApp Image 2026-12-11 at 8.43.33 AM.jpeg` | JPEG | 163.4 KB | 715 × 1600 | Product photo — front / primary | **Primary card and PDP main image.** Straightest label view, centred bottle, sealed cap. |
| **IMG-10** | `WhatsApp Image 2026-12-11 at 8.43.35 AM (1).jpeg` | JPEG | 162.4 KB | 715 × 1600 | Product photo — pack facts | PDP pack details; MRP, batch, licence and contact block are legible. |
| **IMG-11** | `WhatsApp Image 2026-12-11 at 8.43.36 AM.jpeg` | JPEG | 172.9 KB | 715 × 1600 | Product photo — ingredients panel | PDP ingredients/transparency section; do not use at thumbnail size because the text is dense. |

---

### 2.6 Lip-O-Gen Capsule — 3 photos

**Label information:** 60 capsules · MRP ₹999 · Batch AG-09 · Mfg 09/2026 · Exp 08/2029 · "For Heart Health — Cholesterol Controller."

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-12** | `WhatsApp Image 2026-12-11 at 8.43.36 AM (1).jpeg` | JPEG | 156.3 KB | 715 × 1600 | Product photo — front / primary | **Primary card and PDP main image.** Clear heart icon and product name; crop 4:5. |
| **IMG-13** | `WhatsApp Image 2026-12-11 at 8.43.37 AM.jpeg` | JPEG | 164.6 KB | 715 × 1600 | Product photo — pack facts | PDP pack details; shows MRP ₹999 and batch AG-09. |
| **IMG-14** | `WhatsApp Image 2026-12-11 at 8.43.40 AM.jpeg` | JPEG | 154.0 KB | 715 × 1600 | Product photo — ingredients panel | PDP ingredient list (Arjuna, Lasuna, Vidanga, Sunthi, Pippali, Marica, Agnimantha, Guggulu) and dosage. Requirement: confirm claims before publishing. |

---

### 2.7 Ortho Gen Relax Pain Relief Oil — 3 photos

**Label information:** 100 ml · MRP ₹300 · Batch AG-111 · Mfg 11/2026 · Exp 10/2029 · External use only · "Ortho Gen Relax Pain Relief Oil."

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-15** | `WhatsApp Image 2026-12-11 at 8.43.39 AM.jpeg` | JPEG | 161.9 KB | 715 × 1600 | Product photo — front / three-quarter | **Primary card and PDP main image** (only front-facing shot of this SKU). Plan a straight-on reshoot for a more consistent catalogue grid. |
| **IMG-16** | `WhatsApp Image 2026-12-11 at 8.43.37 AM (1).jpeg` | JPEG | 163.2 KB | 715 × 1600 | Product photo — ingredients panel | PDP ingredients and usage directions; shows key herbal ingredients and application guidance. |
| **IMG-17** | `WhatsApp Image 2026-12-11 at 8.43.37 AM (2).jpeg` | JPEG | 164.6 KB | 715 × 1600 | Product photo — pack facts | PDP pack details; confirms 100 ml, ₹300 and batch AG-111. |

---

### 2.8 Moringa Capsules — 3 photos

**Label information:** 60 capsules · MRP ₹999 · Batch AG-35 · Mfg 11/2026 · Exp 10/2029 · "Moringa — A Complete Healthy Solution."

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-18** | `WhatsApp Image 2026-12-11 at 8.43.40 AM (1).jpeg` | JPEG | 144.5 KB | 715 × 1600 | Product photo — front / primary | **Primary card and PDP main image.** Gold-band label is clean and centred; crop 4:5. |
| **IMG-19** | `WhatsApp Image 2026-12-11 at 8.43.40 AM (2).jpeg` | JPEG | 157.5 KB | 715 × 1600 | Product photo — pack facts | PDP pack details; 60 capsules, ₹999, batch AG-35. |
| **IMG-20** | `WhatsApp Image 2026-12-11 at 8.43.41 AM.jpeg` | JPEG | 153.8 KB | 715 × 1600 | Product photo — benefits panel | PDP benefits section; lists traditional Moringa benefits and dosage. Claims need review. |

---

### 2.9 Livi Kare Syrup — 3 photos

**Label information:** 200 ml · MRP ₹399 · Batch AG-32 · Mfg 11/2026 · Exp 10/2028 · "Livi Kare Syrup" — liver support positioning.

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-21** | `WhatsApp Image 2026-12-11 at 8.43.42 AM.jpeg` | JPEG | 174.7 KB | 715 × 1600 | Product photo — front / primary | **Primary card and PDP main image.** Dark bottle and purple label are legible; crop tightly to reduce glare. |
| **IMG-22** | `WhatsApp Image 2026-12-11 at 8.43.44 AM.jpeg` | JPEG | 147.5 KB | 715 × 1600 | Product photo — pack facts | PDP pack details; 200 ml, ₹399, batch AG-32. |
| **IMG-23** | `WhatsApp Image 2026-12-11 at 8.43.43 AM.jpeg` | JPEG | 153.0 KB | 715 × 1600 | Product photo — ingredients panel | PDP ingredients (Tamalaki, Bhringaraj, Amalaki, Yashtimadhu, Vasa, Katuki, Kalamegha, Nisha, etc.) and dosage. |

---

### 2.10 Ayur Nutri MORE Energy Booster Powder — 3 photos

**Label information:** 200 g · MRP ₹999 · Batch AG-70 · Mfg 08/2026 · Exp 07/2028 · "Ayur Nutri MORE Energy Booster Powder."

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-24** | `WhatsApp Image 2026-12-11 at 8.43.42 AM (2).jpeg` | JPEG | 183.8 KB | 715 × 1600 | Product photo — front / primary | **Primary card and PDP main image.** Black tub with athlete visual; crop 1:1 or 4:5. |
| **IMG-25** | `WhatsApp Image 2026-12-11 at 8.43.42 AM (1).jpeg` | JPEG | 153.7 KB | 715 × 1600 | Product photo — pack facts | PDP pack details; 200 g, ₹999, batch AG-70. |
| **IMG-26** | `WhatsApp Image 2026-12-11 at 8.43.44 AM (1).jpeg` | JPEG | 157.6 KB | 715 × 1600 | Product photo — supplement facts | PDP nutrition/supplement-facts section; includes ingredient quantities and suggested use. |

---

### 2.11 Ortho Gen Deep Pain Relief Roll-On — 2 photos

**Label information:** 9 ml · MRP ₹125 · Batch AG-101 · Mfg 06/2026 · Exp 07/2029 · External use only.

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-27** | `WhatsApp Image 2026-12-11 at 8.43.45 AM.jpeg` | JPEG | 262.2 KB | 715 × 1600 | Product photo — front / primary | **Primary card and PDP main image.** Tall, narrow pack; use a centred portrait crop and consistent card padding. |
| **IMG-28** | `WhatsApp Image 2026-12-11 at 8.43.45 AM (1).jpeg` | JPEG | 249.5 KB | 715 × 1600 | Product photo — pack facts | PDP pack details; confirms 9 ml, ₹125 and batch AG-101. |

---

### 2.12 B-Safe Syrup — 5 photos

**Label information:** 200 ml · MRP ₹500 · Batch AG-31 · Mfg 06/2025 · Exp 05/2027 · "B-Safe Syrup — Blood Purifier."

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-29** | `WhatsApp Image 2026-12-11 at 8.43.47 AM.jpeg` | JPEG | 177.4 KB | 715 × 1600 | Product photo — front / primary | **Primary card and PDP main image.** Brightest, closest front view; green box and logo are clear. |
| **IMG-30** | `WhatsApp Image 2026-12-11 at 8.43.45 AM (2).jpeg` | JPEG | 187.5 KB | 715 × 1600 | Product photo — front / alternate | PDP gallery alternate or social image; full box with more background context. |
| **IMG-31** | `WhatsApp Image 2026-12-11 at 8.43.45 AM (3).jpeg` | JPEG | 164.6 KB | 715 × 1600 | Product photo — pack facts / alternate | Backup for the pack-details section; MRP label is legible. |
| **IMG-32** | `WhatsApp Image 2026-12-11 at 8.43.46 AM.jpeg` | JPEG | 155.4 KB | 715 × 1600 | Product photo — pack facts / primary | Preferred pack-facts image for PDP; closer crop and clearer label than IMG-31. |
| **IMG-33** | `WhatsApp Image 2026-12-11 at 8.43.46 AM (3).jpeg` | JPEG | 197.2 KB | 715 × 1600 | Product photo — ingredients panel | PDP ingredients and suggested-use section; contains a long ingredient list. |

---

### 2.13 Slim Tea — 3 photos

**Label information:** 200 g · MRP ₹1,500 · Batch AG-40 · Mfg 08/2025 · Exp 07/2027 · Front branding is **"slim tea — A Blend of Herbs"**, not the "AYURVEDA HERBALS" logo; the back label states "Marketed by OM AYURVEDA HERBALS."

| ID | File name | Type | Size | Dimensions | Asset category | Recommended website use |
|---|---|---|---|---|---|---|
| **IMG-34** | `WhatsApp Image 2026-12-11 at 8.43.47 AM (1).jpeg` | JPEG | 157.4 KB | 715 × 1600 | Product photo — front / primary | **Primary card and PDP main image**, subject to confirmation that Slim Tea is part of the OM AYURVEDA HERBALS range. The tub does not carry the corporate logo on the front. |
| **IMG-35** | `WhatsApp Image 2026-12-11 at 8.43.46 AM (1).jpeg` | JPEG | 153.4 KB | 715 × 1600 | Product photo — composition panel | PDP ingredients/composition section; lists Chaha, Shunti, Ela, Tulasi, Dalchini, Ashwagandha, Yestimadhu, Kalimirch and Shilajit. |
| **IMG-36** | `WhatsApp Image 2026-12-11 at 8.43.46 AM (2).jpeg` | JPEG | 138.4 KB | 715 × 1600 | Product photo — pack facts | PDP pack details; 200 g, ₹1,500, batch AG-40. |

---

## 3. Banners, Promotional Images and Other Brand Graphics

**Result: none found.**

| Expected asset | Present? | Notes |
|---|---|---|
| Website hero banners | No | No landscape or wide-format images at all |
| Offer/discount banners | No | No text-bearing promotional graphics |
| Social media creatives (feed/story) | No | Only raw pack shots; these can be repurposed later but are not designed creatives |
| Category banners | No | No ingredient, lifestyle, or treatment-category imagery |
| Packaging mockups or flat-lays | No | Only physical packs photographed on artificial grass |
| Brand patterns, icons, illustrations | No | Logo artwork is the only brand graphic |
| Certificate badges / trust seals | No | Small certification icons are visible on labels but are not supplied as clean files |
| Founder, team, facility or manufacturing photos | No | None |
| Videos | No | None |

**Implication:** The homepage hero, promotional strips, category tiles, social templates, favicon, and Open Graph image must be designed from scratch. Do not upscale a 715 px product photo to fill a 1920 px hero; it will look soft. A typographic or split-layout hero using the portrait photos at their native scale is the correct approach for the first release.

---

## 4. Existing Descriptions, Text Files and Business Information

**Result: no text, document, catalogue, or data files were found.** The folder contains images only.

| Checked type | Found |
|---|---|
| `.txt`, `.md`, `.doc`, `.docx`, `.pdf` | None |
| `.csv`, `.xlsx`, `.json`, product data | None |
| Website copy, about-us, policies | None |
| Price list or catalogue | None |
| Certificates or licence scans | None |
| Social media profile links | None |

### 4.1 Business information extracted from pack labels

This information is a secondary transcription from photographs. It should be confirmed by the owner before it is published.

| Field | Value on labels |
|---|---|
| Brand / marketer | **OM AYURVEDA HERBALS** |
| Address | Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana – 503002 |
| Phone | 98488 78029 |
| Email | omayurvedah@gmail.com |
| Manufacturer | Ayur Gen Herbals, Prasanth Nagar, Kukatpally, Hyderabad – 500 072 |
| Manufacturing licence | T-1962/AYUR |
| Country | India |
| Website / social handles | Not found on any pack or file |

### 4.2 Label claims and compliance notes

- The packs carry therapeutic-style claims: "Cholesterol Controller," "Blood Purifier," "Removes Fatty Liver," "Anti-Inflammatory," "Treats Minor Infections," etc.
- These claims are printed on physical packaging. Website copy must be independently reviewed for AYUSH / Drugs and Magic Remedies compliance before publication.
- Certification icons (ISO, GMP, vegetarian, Made in India, Product of India) are visible but the certificate numbers and issuing bodies are not readable. Do not display trust badges until the owner supplies valid certificates.
- The website must include a practitioner-consultation warning and an appropriate food/medicine disclaimer. No such copy exists yet and must be written from scratch.
- Batch numbers and expiry dates are visible in the photos. Do **not** publish batch or expiry data on the website; it changes with every production run.

---

## 5. Product Names and Prices

| ID | Product name | Category for website | Pack size | MRP (label) | Primary photo | Positioning as printed on pack |
|---|---|---|---|---|---|---|
| P-01 | **Ashwagandha Capsules** | Daily wellness / stress & vitality | 60 capsules | **₹999** | IMG-01 | Ashwagandha root powder; stress, energy, immunity |
| P-02 | **Yograj Guggul** | Joint, nerve & muscle care | 60 granules | **₹999** | IMG-05 | Vata balancing formula for joints, nerves & muscles |
| P-03 | **Herbal Nutrient Capsule** | Daily wellness / immunity & multivitamin | 60 capsules | **₹699** | IMG-09 | Immunity and multivitamin |
| P-04 | **Lip-O-Gen Capsule** | Heart & cholesterol support | 60 capsules | **₹999** | IMG-12 | For heart health; cholesterol controller |
| P-05 | **Ortho Gen Relax Pain Relief Oil** | Joint & muscle care — topical | 100 ml | **₹300** | IMG-15 | Pain relief for joint, back, neck and muscle pain |
| P-06 | **Moringa Capsules** | Daily wellness / nutrition | 60 capsules | **₹999** | IMG-18 | Moringa leaf; complete healthy solution |
| P-07 | **Livi Kare Syrup** | Liver & detox | 200 ml | **₹399** | IMG-21 | Liver support; detox and fat metabolism |
| P-08 | **Ayur Nutri MORE Energy Booster Powder** | Energy & sports nutrition | 200 g | **₹999** | IMG-24 | Energy booster powder with herbs and shilajit |
| P-09 | **Ortho Gen Deep Pain Relief Roll-On** | Joint & muscle care — topical | 9 ml | **₹125** | IMG-27 | Deep pain relief roll-on |
| P-10 | **B-Safe Syrup** | Blood purification / skin & immunity | 200 ml | **₹500** | IMG-29 | Blood purifier |
| P-11 | **Slim Tea** | Weight management / herbal tea | 200 g | **₹1,500** | IMG-34 | A blend of herbs; slimming tea positioning |

**Pricing caveats**

- All prices are MRP **inclusive of all taxes**, as printed on the packs.
- Prices are batch/label evidence, not a maintained price list. Confirm current MRP, discounts, shipping and COD terms with the owner before building checkout or structured data.
- There are no SKU codes other than batch numbers. Create proper product slugs and SKUs in the future data model; do not use batch numbers as SKUs.
- Slim Tea is the only product whose front pack does not show the corporate logo. Confirm whether it belongs in the main catalogue, a sub-brand, or a "distributed products" section.

---

## 6. Existing Website Source Code

**Result: none found.**

| Checked item | Result |
|---|---|
| HTML / CSS / JavaScript / TypeScript | None |
| Framework project (`package.json`, config, lockfile) | None |
| Static site generator or CMS export | None |
| Git repository or version-control metadata | None |
| Database, product JSON, or API schema | None |
| Deployment configuration | None |

The website will be a greenfield build. No existing design system, routes, components, or content structure needs to be preserved.

---

## 7. Technical Assessment of the Image Library

### 7.1 Resolution and suitability

| Use case | Suitable? | Reason |
|---|---|---|
| Catalogue card at 320–360 px wide | **Yes** | 715 px source supports a 2× 357 px card |
| PDP image at 600–700 px wide | **Yes, at 1×** | Native width 700–771 px; no retina headroom above ~700 px |
| Full-width desktop hero (1440–1920 px) | **No** | Would require 2–3× upscaling; visibly soft |
| Full-bleed mobile hero at 390–430 px | **Yes** | Native portrait ratio fits; crop carefully |
| Print or packaging use | **No** | Screen-resolution JPEGs only |
| Zoomable product gallery | **Limited** | Label text is readable at 100%, but zooming past 1× degrades quickly |

### 7.2 Format and aspect ratios

- **Format:** JPEG, no alpha channel, 8-bit RGB.
- **Dominant dimensions:** 715 × 1600 px (34 of 36 product photos). Two exceptions: 771 × 1582 (IMG-02) and 700 × 1370 (IMG-06).
- **Aspect ratio:** approximately 0.45:1 — much taller than the 4:5 (0.8:1) or 1:1 ratios used by most product grids.
- **Implication:** every card image needs a deliberate crop. A centred 4:5 crop of 715 × 1600 yields 715 × 894; this is enough for a 357 × 446 px card at 2×. Do not use `object-fit: cover` without checking each bottle's vertical position, or caps and labels may be clipped.

### 7.3 Visual consistency and quality

| Observation | Impact |
|---|---|
| All products share an artificial-grass backdrop | Strong visual consistency; supports a natural green brand palette |
| Weathered wall visible at the top of many shots | Looks less premium; crop it out where possible |
| Shrink-wrap glare on several caps/boxes | Distracting on hero images; use clean front shots first |
| Lighting varies between shots | Minor; normalise with CSS/background treatment or a future reshoot |
| Bottles are centred at different heights | Card crops must be tuned per product, not batch-processed blindly |
| Label text is sharp at full size | Back/ingredient panels are usable for PDP transparency content |
| No lifestyle context, hands, ingredients, or preparation shots | Homepage will need typographic/brand-led design rather than photo-led storytelling |

### 7.4 Near-duplicates

- **B-Safe:** two front angles (IMG-29, IMG-30) and two pack-fact images (IMG-31, IMG-32).
- **Ashwagandha:** two front shots (IMG-01 unsealed, IMG-02 sealed).
- No accidental duplicates were found beyond these intentional alternate angles.

### 7.5 Preservation status

- No original file was written to during this audit; sizes and timestamps remain unchanged.
- The only new file in the assets folder is this report.
- Recommended preservation practice: copy the entire folder to a read-only `originals/` location with a checksum manifest before any derivative generation. Never overwrite the source files when producing WebP/AVIF or cropped images.

---

## 8. Recommendations

### 8.1 Homepage

**Recommended structure for the first release**

1. **Header** — white or cream bar; trimmed logo at 40–48 px height; navigation: Shop, Our Story, Why Ayurveda, Contact; WhatsApp CTA.
2. **Split hero** — text on the left, portrait product photo on the right in a 4:5 or arched frame. Use IMG-01 (Ashwagandha) or IMG-18 (Moringa). This plays to the native portrait format and avoids upscaling. Suggested palette: deep herbal green, cream/off-white, logo red and gold accents.
3. **Trust strip** — "Made in India", "Mfg. Lic. T-1962/AYUR", "Manufactured by Ayur Gen Herbals, Hyderabad" — only after the owner verifies the wording and certificates.
4. **Shop by concern** — four tiles: Daily Wellness, Heart & Metabolism, Joint & Muscle Care, Liver & Detox. Use tightly cropped product fronts; no category-specific graphics exist.
5. **Bestsellers** — four cards: Ashwagandha, Moringa, Ortho Gen Relax Oil, B-Safe. Show pack size and MRP.
6. **Brand story** — short, factual section about OM AYURVEDA HERBALS in Nizamabad and the Hyderabad manufacturing partner. Do not invent a founding year or heritage claim.
7. **Product spotlight** — Nutri MORE or Slim Tea, depending on which range the owner wants to push.
8. **FAQ / consultation** — copy-only section; no testimonial photos or fake reviews exist.
9. **Footer** — full address, phone, email, WhatsApp, licence line, disclaimers, and policy links.

**What not to do**

- Do not stretch a 715 px image across a 1920 px hero.
- Do not put the white-background logo on a dark green footer until a reversed transparent master exists.
- Do not use label backs with visible MRP in promotional banners if prices may change.
- Do not use stock photography that implies a facility, farm, or team the business cannot substantiate.

### 8.2 Product catalogue

- Launch with **11 products**, grouped into four or five concerns. Avoid a flat 11-item grid with no navigation.
- Use **4:5 cards** at 320–360 px wide, with a consistent cream card background and the bottle centred. The grass background can remain, but crop out the weathered wall and most empty space.
- **PDP gallery order:** primary front → alternate front → pack facts → ingredients/benefits. Keep the label back images in a "What's on the pack" accordion rather than the main gallery.
- Add a **"Pack facts"** block with pack size, MRP, dosage and key ingredients. Do not expose batch/expiry.
- **Product copy must be written from scratch.** No descriptions exist. Create a structured data file with: name, slug, category, pack size, MRP, short description, benefits, ingredients, dosage, warnings, image IDs, alt text.
- For launch, **WhatsApp/phone ordering** is the lowest-risk path and matches the contact details on the packs. Full e-commerce requires GST, shipping, returns, payment gateway and privacy policy work that is not present in this folder.
- Confirm the **Slim Tea** brand relationship before placing it in the main range; its front pack does not carry the corporate logo.
- Legal review is required for all therapeutic claims, especially "cholesterol controller," "blood purifier," and "removes fatty liver."

### 8.3 Asset handling and web pipeline

1. Keep the current folder untouched as the source of truth.
2. Create a separate `assets/originals/` copy and a checksum manifest before derivative work.
3. Produce derivatives with descriptive slugs, for example:
   - `ashwagandha-capsules-front-01.webp`
   - `ashwagandha-capsules-pack-facts-01.webp`
   - `yograj-guggul-front-01.webp`
4. Generate 360 px and native-width (~715–720 px) versions, WebP/AVIF with JPEG fallback, quality 80–85. Strip EXIF/GPS from web derivatives.
5. Never upscale beyond each image's native width (715–771 px); use native dimensions in the `srcset`.
6. Trim the logo's white canvas and create a square Om/leaf favicon in a derivative file; keep the master unchanged.
7. Lazy-load catalogue images; 36 originals total 6.1 MB and should never all load uncompressed on one page.

### 8.4 Missing assets to request before final launch

| Priority | Asset | Why it matters |
|---|---|---|
| High | Vector logo (AI/SVG/PDF) + transparent PNG + reversed white version | Current JPEG has a white box and cannot sit on dark backgrounds |
| High | Higher-resolution straight-on packshots (2000 px+) on a plain cream/white background | 715 px images limit hero and zoom quality |
| High | Approved product descriptions, ingredients, dosage, warnings and price list | No digital copy exists |
| Medium | 2400 × 1350 lifestyle/hero image | Current library has no landscape imagery |
| Medium | Certificate scans (ISO, GMP, FSSAI/AYUSH as applicable) | Trust badges on packs cannot be published without proof |
| Medium | Founder/facility/manufacturing photos | Brand-story page is currently text-only |
| Low | Ingredient macro shots, preparation/lifestyle photos, short product videos | Would make the catalogue more engaging |
| Low | Social profile links and brand guidelines | Needed for footer, SEO and consistent templates |

### 8.5 Suggested next step

Approve this inventory, then request the vector logo and a small reshoot of the 11 packs (front, 45°, back, ingredient flat-lay) at 2000 px or higher. The existing photos are good enough to design and build the entire catalogue and PDP structure without placeholders; the vector logo and one wide hero image are the only true blockers for a polished homepage.

---

## 9. Summary

### What is available

- **1 original company logo:** `logo/WhatsApp Image 2026-12-11 at 8.46.07 AM.jpeg` (1024 × 1024 JPEG, white background).
- **36 product photographs covering all 11 products**, with a usable mix of front, alternate, pack-facts, and ingredient/benefit panels.
- **Complete label evidence** for business details, pack sizes and MRP, including manufacturer, licence, address, phone and email.
- **Consistent visual style:** every product is photographed on the same artificial-grass backdrop, which gives the catalogue a coherent natural-green look.

### What is missing

- No banners, lifestyle imagery, or wide-format hero assets.
- No transparent or vector logo.
- No product descriptions, catalogue data, price list, policies, or certificates in digital form.
- No website code or design system.
- No high-resolution masters; the largest product image is 771 px wide.

### Readiness

The library is **ready for catalogue and PDP development** using a design that embraces portrait packshots, cream/green branding, and typographic layouts. It is **not ready for a photo-led, full-width premium homepage** until a vector logo, a wide hero image, and higher-resolution packshots are supplied. No replacement logo or upscaled imagery should be generated in the meantime.

**Recommended homepage direction:** split hero with a native portrait product image, a cream and deep-green palette drawn from the label artwork, four shop-by-concern tiles, and a bestsellers grid built from the primary images identified above.

**Recommended catalogue direction:** 11 products in four concern-based groups, 4:5 cards, PDP galleries using front → alternate → pack facts → ingredients, WhatsApp-first ordering, and a compliance-reviewed copy deck written from scratch.
