# Product Image Enhancement Report

**Project:** OM AYURVEDA HERBALS product photography enhancement and integration
**Date:** 14 December 2026 (image processing) · 17 December 2026 (integration into redesigned `origin/development` storefront)
**Scope:** 11 products · 36 source photographs · 91 WebP files in `public/images/products/` (80 enhanced derivatives + 11 transparent packshots)
**Status:** Complete — integrated into the redesigned storefront (admin portal + Supabase CMS architecture) on `feature/product-images-v2`, verified and ready for review

---

## 1. Summary

All 11 products now have:

- a deterministic **enhanced original** (full portrait 2000 × 4476 px and a 4:5 site crop 1600 × 2000 px),
- a premium **studio packshot** (2000 × 2500 px, 4:5) composited from the real photographed packaging,
- a **label close-up** (1600 × 2000 px),
- a **product-card / social variant** (800 × 1000 px),
- an enhanced **transparent packshot** (RGBA WebP, ~1565 px tall) for the redesigned storefront's
  transparent-on-sage surfaces (homepage hero arch, category strip, product cards, gallery cards),
- enhanced **4:5 gallery derivatives** of the 25 secondary photographs (pack facts, ingredients, panels).

The enhanced original 4:5 remains the authoritative on-site product photograph and leads the
product-detail gallery. The studio packshot, label close-up and enhanced secondary panels follow it
in the gallery. The 800 × 1000 card variant is used for product Open Graph previews, and the
transparent packshot bridges the enhanced pixels onto the redesigned storefront's transparent
hero/card/category surfaces.

No product name, logo, label text, ingredient, dosage, manufacturer detail, licence number or packaging
artwork was regenerated, redrawn, warped or overwritten.

---

## 2. Source protection and backup

| Check | Result |
|---|---|
| Backup location | `product-image-backups/2026-12-14/` (outside `website/`) |
| Backup contents | 36 WhatsApp source photos, 1 logo, 36 original public JPGs, SHA-256 manifest |
| SHA-256 manifest | `product-image-backups/2026-12-14/SHA256_MANIFEST.csv` |
| Re-verification after processing | 36/36 WhatsApp sources byte-identical to backup |
| Re-verification of public JPGs (old branch) | 36/36 original flat JPGs byte-identical to backup |
| Re-verification on redesigned branch (17 Dec 2026) | 36/36 `docs/source-assets/whatsapp/` and 36/36 `assets/product-photography/source/` byte-identical to backup; logo identical |
| Source files renamed, moved or deleted | None |
| Original public JPG files (old branch) | Retained in backup; the redesigned branch ships flat transparent WebP cut-outs instead |
| Legacy flat transparent WebPs (new branch) | 11 files in `public/images/products/*.webp` untouched (not modified, renamed or deleted); enhanced folders added alongside |
| Product photography files modified | None — 91 files added under new per-product folders only |

The pipeline reads sources only from `docs/source-assets/whatsapp/` (and primary cutouts from the
temporary work directory). Every derivative is written to a new path.

---

## 3. Tools used

| Tool | Version / role |
|---|---|
| Python | 3.14.4 |
| Pillow | 13.0.0 — WebP encoding, compositing, geometry |
| OpenCV | 5.0.0 — denoise, white balance, Lab/CLAHE, Lanczos resampling, sharpening |
| NumPy | Array processing and masking |
| rembg | 2.0.92 with `isnet-general-use` — alpha cutouts for the studio set and gallery framing only |

No paid APIs, cloud image services or external uploads were used. No AI upscaler or generative
image model was available (`cv2.dnn_superres` is not built in the installed OpenCV; ImageMagick and
Real-ESRGAN are not installed), and **no AI upscaling or generative enhancement is claimed**. All
pixel improvements are conventional deterministic image processing.

---

## 4. Enhancement method

Applied identically to all 36 photographs:

1. **White balance** — mild neutral-highlight correction (gains clipped to 0.94–1.06) using bright,
   low-saturation pixels (caps, white plastic, label paper).
2. **Denoise** — fast non-local means (`h=3`, `hColor=4`), deliberately mild to protect small print.
3. **Local contrast** — CLAHE blended 45 % with the original lightness channel (`clipLimit=1.2`,
   8 × 8 tiles) to avoid halos and colour shifts.
4. **Exposure / tone** — gentle gain (capped at 1.07) with a soft highlight ceiling, then a tiny
   gamma lift (0.98).
5. **Upscale** — Lanczos 4 to 2000 px wide full image (secondary gallery: 1200 px wide).
6. **Sharpening** — edge-gated unsharp mask (threshold 1.5, strength 0.38) so flat label areas and
   noise are not amplified.

Framing:

- **4:5 site crop** — product-aware crop at 84 % vertical occupancy, centred on the cutout bounding
  box; the product is never stretched. Where a tall pack would require more width than the 715 px
  source provides (Ortho Gen Relax Oil), the sides are extended with a defocused edge sample, not
  mirrored or stretched product pixels.
- **Close-up** — product-specific label region plus 6 % padding, then Lanczos upscale and a light
  second edge-gated sharpening pass (0.32).
- **Card** — the 4:5 crop resized to 800 × 1000.

No perspective warping, reshaping, inpainting, text replacement or logo alteration was applied.

---

## 5. Outputs, dimensions and file sizes

All derivatives are sRGB WebP. Every product folder contains the five core files below plus its
secondary `gallery-*.webp` files.

| Product | Source | Source size | Full enhanced | 4:5 site | Studio | Close-up | Card | Gallery |
|---|---|---|---|---|---|---|---|---|
| ashwagandha | 715×1600 | 182 KB | 2000×4476 / 783 KB | 1600×2000 / 259 KB | 2000×2500 / 94 KB | 1600×2000 / 122 KB | 800×1000 / 104 KB | 3 / 438 KB |
| yograj-guggul | 715×1600 | 184 KB | 2000×4476 / 782 KB | 1600×2000 / 260 KB | 2000×2500 / 102 KB | 1600×2000 / 136 KB | 800×1000 / 104 KB | 2 / 308 KB |
| herbal-nutrient | 715×1600 | 163 KB | 2000×4476 / 652 KB | 1600×2000 / 250 KB | 2000×2500 / 125 KB | 1600×2000 / 180 KB | 800×1000 / 102 KB | 3 / 499 KB |
| lip-o-gen | 715×1600 | 151 KB | 2000×4476 / 607 KB | 1600×2000 / 227 KB | 2000×2500 / 104 KB | 1600×2000 / 135 KB | 800×1000 / 88 KB | 2 / 289 KB |
| ortho-gen-oil | 715×1600 | 162 KB | 2000×4476 / 627 KB | 1600×2000 / 264 KB | 2000×2500 / 102 KB | 1600×2000 / 205 KB | 800×1000 / 106 KB | 2 / 332 KB |
| moringa | 715×1600 | 144 KB | 2000×4476 / 572 KB | 1600×2000 / 204 KB | 2000×2500 / 94 KB | 1600×2000 / 125 KB | 800×1000 / 81 KB | 2 / 281 KB |
| livi-kare | 715×1600 | 175 KB | 2000×4476 / 715 KB | 1600×2000 / 301 KB | 2000×2500 / 124 KB | 1600×2000 / 244 KB | 800×1000 / 123 KB | 2 / 278 KB |
| ayur-nutri-more | 715×1600 | 184 KB | 2000×4476 / 811 KB | 1600×2000 / 178 KB | 2000×2500 / 101 KB | 1600×2000 / 172 KB | 800×1000 / 75 KB | 2 / 326 KB |
| ortho-gen-roll-on | 715×1600 | 262 KB | 2000×4476 / 1306 KB | 1600×2000 / 543 KB | 2000×2500 / 69 KB | 1600×2000 / 248 KB | 800×1000 / 220 KB | 1 / 323 KB |
| b-safe | 715×1600 | 177 KB | 2000×4476 / 738 KB | 1600×2000 / 311 KB | 2000×2500 / 148 KB | 1600×2000 / 292 KB | 800×1000 / 124 KB | 4 / 798 KB |
| slim-tea | 715×1600 | 157 KB | 2000×4476 / 655 KB | 1600×2000 / 215 KB | 2000×2500 / 117 KB | 1600×2000 / 218 KB | 800×1000 / 84 KB | 2 / 255 KB |

**Totals:** 80 WebP files, 19.39 MB (55 core files = 15.36 MB; 25 gallery files = 4.03 MB).
Raw metrics are in `reports/_baseline_metrics.json` and `reports/_enhancement_metrics.json`.

### Enhanced transparent packshots (added for the redesigned storefront)

Generated by `scripts/image-enhancement/packshot.py` from the same cleaned primary cut-outs as the
studio set: mild white balance, denoise, exposure lift and edge-gated sharpening, green-spill
neutralisation, Lanczos upscale to ~1565 px tall, 6 % alpha feather and a tight crop with a 3 %
transparent margin. Saved as RGBA WebP (quality 90, method 6).

| Product | Packshot size | File size |
|---|---|---|
| ashwagandha | 931×1565 | 84 KB |
| yograj-guggul | 937×1565 | 91 KB |
| herbal-nutrient | 903×1565 | 108 KB |
| lip-o-gen | 889×1566 | 87 KB |
| ortho-gen-oil | 639×1566 | 85 KB |
| moringa | 915×1566 | 78 KB |
| livi-kare | 623×1566 | 104 KB |
| ayur-nutri-more | 1328×1564 | 110 KB |
| ortho-gen-roll-on | 410×1566 | 52 KB |
| b-safe | 680×1566 | 116 KB |
| slim-tea | 1326×1565 | 123 KB |

**Packshot totals:** 11 RGBA WebP files, 1.01 MB. On-page transparent packshots carry the same
matte caveats noted for the studio set in §9.

**Grand total in `public/images/products/<slug>/`:** 91 WebP files, 20.40 MB (80 enhanced
derivatives = 19.39 MB + 11 transparent packshots = 1.01 MB).

> The full enhanced originals are portrait 2000 × 4476 px because the sources are 715 × 1600 px
> portrait photographs. Width meets the 2000 px target, height exceeds it, and the full frame is
> preserved without cropping.

---

## 6. Measured improvements

Metrics were computed on the source and on the enhanced full image resized back to the source
dimensions (715 × 1600), so values are directly comparable.

| Product | Sharpness (Laplacian var.) | Noise estimate | Mean luma | Contrast | Colourfulness |
|---|---|---|---|---|---|
| ashwagandha | 259.5 → 288.7 | 7.5 → 1.0 | 111.9 → 117.6 | 61.5 → 63.0 | 55.1 → 53.0 |
| yograj-guggul | 303.5 → 299.9 | 8.0 → 0.9 | 113.5 → 115.4 | 51.3 → 54.4 | 66.4 → 64.2 |
| herbal-nutrient | 184.6 → 215.2 | 6.2 → 0.8 | 105.4 → 113.2 | 56.5 → 59.6 | 61.2 → 58.6 |
| lip-o-gen | 169.7 → 191.8 | 6.3 → 0.7 | 102.1 → 110.4 | 56.8 → 60.1 | 58.5 → 56.4 |
| ortho-gen-oil | 181.3 → 201.6 | 6.4 → 0.8 | 115.2 → 121.0 | 48.9 → 54.3 | 74.2 → 70.5 |
| moringa | 150.7 → 164.1 | 5.9 → 0.7 | 98.7 → 106.0 | 55.5 → 57.8 | 54.6 → 52.3 |
| livi-kare | 320.3 → 372.0 | 8.1 → 1.0 | 118.3 → 126.0 | 56.6 → 62.2 | 68.7 → 65.8 |
| ayur-nutri-more | 372.7 → 439.1 | 8.8 → 1.2 | 131.0 → 137.2 | 62.7 → 64.3 | 54.6 → 53.4 |
| ortho-gen-roll-on | 611.3 → 771.1 | 11.6 → 1.9 | 108.2 → 115.9 | 43.9 → 51.0 | 73.0 → 67.8 |
| b-safe | 430.6 → 526.9 | 8.9 → 1.1 | 134.9 → 146.8 | 60.6 → 65.6 | 73.2 → 70.1 |
| slim-tea | 228.7 → 277.0 | 6.8 → 0.9 | 112.3 → 122.3 | 57.0 → 60.1 | 55.2 → 53.4 |

**Reading the numbers**

- **Exposure** lifted by roughly 5–12 luma points on every product, with highlights retained.
- **Contrast** improved on all 11 products.
- **Noise** fell sharply on every image (the mild NLM pass plus resampling).
- **Sharpness** improved on 10 of 11 products. Yograj Guggul dipped marginally (−3.6, about 1 %)
  because the source had slightly more sensor grain than edge detail; its 4:5, close-up and studio
  derivatives were still sharpened, and its label reads cleanly.
- **Colourfulness** moved slightly toward neutral on every product — intended, as the white balance
  removes green/cyan grass spill and casts rather than boosting saturation.

---

## 7. Label and text preservation

- **No text was rewritten, generated, retouched or typeset.** Every glyph in every output is the
  photographed glyph.
- **Close-up review:** all 11 labels were inspected at full resolution. Product names, the OM
  AYURVEDA HERBALS mark, ingredient panels, pack sizes and the front-of-pack claims present in the
  source remain legible and unaltered. Close-ups were framed to include the complete visible label.
- **Small statutory print:** batch numbers, manufacturing dates, MRP and licence fine print occupy
  very few pixels in the 715 px sources. Enhancement improves their readability but cannot recover
  characters that were never resolved by the camera. Nothing was guessed or filled in — consistent
  with the existing catalogue policy of showing only what is readable on the pack.
- **Geometry:** no perspective correction, warping, stretching or reshaping was applied. All
  resizes preserve aspect ratio.
- **4:5 crops:** trimming affects only background. Every product's full silhouette is visible in its
  4:5 frame and studio packshot.
- **Colour:** white balance and desaturation of grass reflections act globally on lighting, not on
  label content. Label brand colours remain recognisably unchanged on visual review.

---

## 8. Studio packshots

Set and lighting are synthetic; the product is the real enhanced photograph composited through a
cleaned matte.

- **Background:** ivory `#FAF8F1` → warm cream gradient, a very soft sage wash, a subtle floor
  plane and a light vignette.
- **Lighting:** smooth top light wash with no visible hard edge or halo.
- **Shadows:** layered contact shadow (soft ambient ellipse plus tight contact ellipse) and a faint
  derived drop shadow; a low contact ellipse seats the base.
- **Palette used:** warm ivory/cream gradient, a soft sage `#91A58A` wash and green-tinted contact
  shadows. The deeper botanical green `#355B43` and muted gold `#B79A62` are carried by the packs
  and site UI; the studio set itself stays ivory/cream/sage to keep the pack dominant.
- **Fidelity:** labels, text and artwork are untouched. Cleanup was limited to
  (a) neutralising green grass spill on bright low-saturation plastic, and
  (b) removing/neutralising grass blades in front of the base of round packs and fading the last
  1 % of the matte edge. This acts on background-fringe pixels only and was reviewed on every
  product to confirm no label content was affected.

**Per-product studio notes**

| Product | Notes |
|---|---|
| Ashwagandha | Clean cutout; base seated cleanly |
| Yograj Guggul | Clean cutout; base seated cleanly |
| Herbal Nutrient | Slight matte roughness along the ribbed cap top at full zoom; not visible at site size |
| Lip-O-Gen | Clean cutout |
| Ortho Gen Relax Oil | Grass fringe at the base neutralised; full bottle silhouette preserved |
| Moringa | Clean cutout |
| Livi Kare | Ragged dark base shadow removed and reseated on the studio shadow |
| Ayur Nutri MORE | Clean cutout; the original leaflet edge at the left of the label is preserved as photographed |
| Ortho Gen Roll-On | Thin cylindrical pack; minor matte roughness at the cap top at full zoom |
| B-Safe | Carton cutout; grass fringe at bottom-left neutralised; minor roughness at the top-left carton corner at full zoom |
| Slim Tea | White lid halo on the grass background removed; base clipped cleanly into the contact shadow |

Tub formats (Slim Tea and Ayur Nutri MORE) are rendered at 54 % of canvas height instead of 68 % so
their wider proportions do not crowd the frame; Slim Tea's product render is 1129 px wide and stays
fully inside the 2000 px canvas.

---

## 9. Known limitations and failures

1. **No AI upscaling available.** `cv2.dnn_superres` is not built into the installed OpenCV;
   ImageMagick and Real-ESRGAN are not installed. Output detail is therefore the honest Lanczos
   enlargement of 715 px sources plus edge-gated sharpening. No text recovery beyond source detail
   is claimed.
2. **Source resolution ceiling.** Sources are 715 × 1600 WhatsApp JPEGs with no embedded colour
   profile and 96 DPI metadata. Outputs are sRGB; original EXIF/DPI metadata is not carried over.
3. **Alpha matte roughness.** The automatic cutout leaves minor roughness at a few very thin edges
   (Herbal Nutrient cap ribs, B-Safe top-left corner, Roll-On cap top). These are visible only when
   zoomed far beyond the sizes used on the site. Manual pen-tool masks were not available in the
   installed toolchain and were not hand-painted.
4. **Studio recolouring scope.** Green-fringe neutralisation could, in principle, desaturate green
   pixels at the very bottom of a pack; visual review found no affected label text or artwork.
5. **Ortho Gen Oil horizontal framing.** The 4:5 crop is wider than the source at the chosen framing.
   The extra side area uses a blurred, blended edge extension so the product itself is never
   stretched or mirrored.
6. **Yograj Guggul sharpness metric.** Down marginally (see §6). Visual inspection shows no
   regression in legibility.
7. **Full enhanced originals are large.** They total about 8.1 MB across 11 files (up to 1.3 MB for
   the roll-on). They are delivered as the required master files but are **not requested by any
   page**; pages use the packshot, 4:5, studio, close-up, card and gallery derivatives.

---

## 10. Website integration

Integrated on branch `feature/product-images-v2`, created from `origin/development` (`bd309af`) —
the redesigned botanical storefront with admin portal, Supabase CMS and transparent-on-sage
product presentation. The earlier integration against the old storefront architecture is preserved
on branch `feature/product-image-enhancement` (`cd6c55f`) and was not merged.

### Image roles on the redesigned storefront

| Surface | Component / data | Image used | Presentation |
|---|---|---|---|
| Homepage hero arch (3 packs) | `HomeHero` → `product.image` | `<slug>/packshot.webp` | transparent, `object-contain` over forest arch |
| Category strip (5 formats) | `CategoryStrip` → `category.imageSrc` | `<slug>/packshot.webp` | transparent, `object-contain` |
| Product cards & related products | `CatalogueCard` → `StudyArtwork` | `<slug>/packshot.webp` | transparent, `object-contain` on `bg-sage-light` |
| PDP gallery, first image | `ProductPackshot` → `product.images[0]` | `<slug>/original-enhanced-4x5.webp` | `object-cover` in 4:5 frame |
| PDP gallery, studio | `product.images[1]` | `<slug>/studio.webp` | `object-cover` (exactly 4:5) |
| PDP gallery, label detail | `product.images[2]` | `<slug>/closeup.webp` | `object-cover` |
| PDP gallery, secondary panels | `product.images[3..]` | `<slug>/gallery-*.webp` | `object-cover` |
| Product Open Graph / social preview | PDP `generateMetadata` → `product.cardImage` | `<slug>/card.webp` (800×1000) | metadata image |

### Files

`public/images/products/<slug>/` contains, for each of the 11 slugs:

```
packshot.webp               enhanced transparent cut-out (~1565 px tall, RGBA)
original-enhanced.webp      full enhanced portrait (2000×4476 master)
original-enhanced-4x5.webp  enhanced 4:5 site crop (1600×2000)
studio.webp                 studio packshot (2000×2500)
closeup.webp                label close-up (1600×2000)
card.webp                   product-card / social variant (800×1000)
gallery-<role>.webp         enhanced secondary photographs (1200×1500)
```

Slugs: `ashwagandha`, `yograj-guggul`, `herbal-nutrient`, `lip-o-gen`, `ortho-gen-oil`, `moringa`,
`livi-kare`, `ayur-nutri-more`, `ortho-gen-roll-on`, `b-safe`, `slim-tea`.

The 11 pre-existing flat transparent WebPs (`public/images/products/<slug-name>.webp`) remain in
place, untouched; no page requests them directly any more, but they are retained for provenance
and as legacy path keys.

### Code changes

| File | Change |
|---|---|
| `src/content/catalogue.ts` | Added `fit?: "cover" \| "contain"` to `CatalogueImage`, `cardImage?: string` and full `images[]` gallery arrays for all 11 products (enhanced 4:5 → studio → label close-up → enhanced secondary panels). Primary `image` and category `imageSrc` now point at each product's enhanced `packshot.webp`. Added `legacyProductImagePaths` lookup. |
| `src/lib/catalogue-media.ts` (new) | Resolves curated enhanced media for products and categories while stored URLs are local catalogue paths (including the legacy flat WebPs), and never overrides admin-managed external images. |
| `src/lib/data/storefront.ts` | Supabase product mapping returns curated enhanced `image`, `images` and `cardImage` for local-path rows; categories map legacy local paths to enhanced packshots. External CMS uploads pass through unchanged. |
| `src/components/catalogue/StudyArtwork.tsx` | Removed the forced `loading="eager"` so cards below the fold lazy-load (Next.js default). |
| `src/components/product/ProductPackshot.tsx` | Full-bleed `object-cover` 4:5 gallery when all gallery images are enhanced photographs (`fit: "cover"`), with 4:5 thumbnails; transparent cut-outs and CMS-managed galleries keep the original contained/padded presentation. The zoom dialog matches. |
| `src/components/home/HomeHero.tsx` | Default hero-image detection accepts both the legacy flat path and the new `ashwagandha/packshot.webp`, so the three-pack arch collage keeps rendering for existing and re-seeded databases. |
| `src/lib/data/admin.ts` | Default `heroImageUrl` → `/images/products/ashwagandha/packshot.webp`. |
| `src/app/(site)/products/[slug]/page.tsx` | PDP metadata adds Open Graph image using `cardImage` (800×1000) with product alt text. |
| `src/components/admin/ProductForm.tsx`, `CategoryManager.tsx` | Image URL placeholders updated to the enhanced packshot path. |
| `supabase/seed.sql` | Category, product `primary_image_url` and homepage `heroImageUrl` seed values point at the enhanced packshots, with a comment explaining legacy-path read-time mapping. |
| `public/images/products/README.md` | Documents enhanced folders, packshot role, legacy flat files and regeneration steps. |
| `.gitignore` | Ignores Python caches (`__pycache__/`, `*.pyc`) and local verification artefacts (`/screenshots/`, `verify-report.txt`). |
| `tests/cms.test.ts` | Added tests: all 11 products resolve curated media from legacy paths, every referenced curated image exists on disk, and external/admin-managed images are never overridden. |

### Layout and delivery behaviour

- **No layout redesign.** Existing containers, grids, aspect ratios (`aspect-[4/5]` cards, 4:5 PDP
  frame, 4-column thumbnail grid) and component structure are preserved. Products with more than
  four gallery images wrap to a second thumbnail row as before.
- **No stretching.** Transparent `packshot.webp` files render with `object-contain` on the same
  sage/forest surfaces as the flat cut-outs. All enhanced gallery images are 4:5 (1600×2000,
  2000×2500 or 1200×1500) shown in a 4:5 frame with `object-cover`, so nothing is stretched or
  unexpectedly cropped.
- **Responsive sizing.** All images go through `next/image` with existing `sizes` attributes;
  responsive `srcset` and on-demand optimisation handle delivery. Packshots total only 1.01 MB for
  all 11 products.
- **Lazy loading.** Only priority hero images and the first PDP gallery image are eager;
  below-the-fold cards, thumbnails and secondary content use Next.js default lazy loading.
- **Alt text.** Every gallery image uses the previously reviewed descriptive alt text; card/hero
  images keep the existing product alt text.
- **Open Graph.** Product pages emit `og:image` = `card.webp` (800×1000), `og:image:alt` = product
  alt text, and canonical / `og:url` metadata for the product URL.

### Supabase / production data note

- `supabase/seed.sql` updates apply to **new** database seeds only (`on conflict ... do nothing` /
  `coalesce` keep existing rows).
- Existing production Supabase rows that still store legacy flat
  `/images/products/<file>.webp` URLs (in `products.primary_image_url`, `categories.image_url`,
  `homepage_content.heroImageUrl`, or local-path `product_images` rows) render with the enhanced
  packshots, galleries and category images automatically through `src/lib/catalogue-media.ts`.
- Updating those rows to the new `/images/products/<slug>/...` paths is optional for rendering and
  is a separate production database change. **No production Supabase changes were made as part of
  this work.**
- Admin-uploaded external images (for example Cloudinary URLs) continue to take precedence over
  the local curated media.

---

## 11. Verification

Run on 17 December 2026 on branch `feature/product-images-v2` against the production build
(`npm run start -- -p 3100`):

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass (0 problems) |
| TypeScript | `npm run typecheck` | Pass (0 errors) |
| Unit tests | `npm test` | Pass — 8/8 (including 2 new catalogue media tests) |
| Production build | `npm run build` | Pass — Next.js 16.5.1, 30/30 static pages generated; `/products/[slug]` SSG for all 11 products; admin and API routes compiled |
| Original asset integrity | SHA-256 comparison against backup | 36/36 WhatsApp sources in `docs/source-assets/whatsapp/` and `assets/product-photography/source/` byte-identical; logo identical; flat WebPs untouched (`git status`) |
| Image integrity | Script + unit test | 11 curated folders present, 91 WebP files; every catalogue-referenced path exists |
| Browser checks | Playwright (Chromium) across 12 route/viewport combinations | Pass — no horizontal overflow, no broken visible images, no console/page/network errors |
| Open Graph | `og:*` meta tags on `/products/ashwagandha-capsules` | `og:image` = `/images/products/ashwagandha/card.webp`, 800×1000, alt present |

Browser checks covered: home (1440, 820, 390), products (1440, 390), Ashwagandha PDP (1440, 820,
390), Moringa PDP (1440), B-Safe PDP (390), gallery (1440) and about (1440). Each page was scrolled
through every visible image to trigger lazy loading, then checked for zero broken images, zero
horizontal overflow and zero console errors or HTTP ≥ 400 responses. Lazy/eager counts confirmed
only priority hero images are eager; product card and thumbnail imagery is lazy. PDP gallery
thumbnail switching was exercised (enhanced original → studio → label close-up → panel) and the
studio and close-up panels rendered edge-to-edge in the 4:5 frame without distortion.

**Manual visual review performed on:** home 1440/820/390, products grid 1440/390, gallery grid
1440, Ashwagandha PDP 1440/820/390 (including studio, close-up and benefits images), Moringa PDP
1440 and B-Safe PDP 390, plus contact sheets of all 11 packshots on sage, all 11 enhanced 4:5
crops, all 11 close-ups, all 11 studio packshots and all 25 secondary gallery crops. Labels are
intact and no packaging appears stretched or distorted.

**Limitation of local verification:** the working copy has no `.env`/`.env.local`, so local pages
render from the fallback catalogue (the same data shape the Supabase mapper produces). The Supabase
row → curated media mapping is covered by unit tests; live admin-portal and Supabase-backed flows
were not exercised end-to-end against a remote database.

---

## 12. Pipeline scripts

Committed for reproducibility under `scripts/image-enhancement/`:

| Script | Purpose |
|---|---|
| `config.py` | 11-product mapping, source/public mapping, palette, target sizes, paths |
| `segment.py` | rembg cutouts of primary images with alpha cleanup; contact sheets |
| `segment_gallery.py` | Cutout bounds for the 25 secondary photographs |
| `enhance.py` | Enhancement, 4:5 framing, close-up and card generation |
| `enhance_gallery.py` | Enhanced 4:5 derivatives of secondary gallery photographs |
| `studio.py` | Studio packshot compositor |
| `packshot.py` | Enhanced transparent RGBA packshots for the redesigned hero, category and card surfaces |
| `refresh_studio.py` | Rebuilds `packshot.webp`, `studio.webp` and `card.webp` from the 2026-12-17 studio renders |

Working files (cutouts, full-resolution intermediates, review contact sheets) live outside the
repository at `C:\Users\vishv\AppData\Local\Temp\opencode\om-ayurveda-images\`. `packshot.py`
reads the cutouts from that work directory; outputs were copied into
`public/images/products/<slug>/packshot.webp`.

---

## 13. Refreshed studio renders (17 December 2026)

Eleven new square studio renders (1254×1254 PNG, white/grey seamless background, no alpha) were
supplied by the store owner at the workspace root. Exact PNG copies are preserved in
`product-image-backups/2026-12-17/new-product-photos/`; quality-95 WebP reference copies are
committed under `assets/product-photography/source-2026-12-17/`. The pre-refresh public assets
were backed up to `product-image-backups/2026-12-17/public-products/` (103 files).

### What changed

| File | Source | Result |
|---|---|---|
| `<slug>/packshot.webp` | deterministic `rembg` (`isnet-general-use`) cut-out of the new render | RGBA, trimmed, 3% margin, 1662 px tall |
| `<slug>/studio.webp` | centre 4:5 crop of the new render | 1003×1254, now the first PDP gallery image |
| `<slug>/card.webp` | 800×1000 resize of the same render | Open Graph / card variant |

Regenerate with:

```
python scripts/image-enhancement/refresh_studio.py --source-dir assets/product-photography/source-2026-12-17
```

Untouched and hash-verified against the 2026-12-17 backup: every `original-enhanced.webp`,
`original-enhanced-4x5.webp`, `closeup.webp` and `gallery-*.webp`. Gallery order in
`src/content/catalogue.ts` is now refreshed studio first, enhanced original second, close-up and
secondary photographs after. The legacy path resolver and Supabase fallback are unchanged.

### Review notes on the supplied renders

The new renders are clean white-background studio visuals, but several labels differ from the
original packaging photographs:

- **Lip-O-Gen:** front label reads "Cholesterol Controler" (single "l" typo).
- **Ortho Gen Oil:** new bottle reads "PAIN RELIEF OIL" while the storefront product name is
  "Ortho Gen Relax Oil".
- **B-Safe:** carton reads "BLOOD PURIFIER"; original enhanced photo remains second in the gallery.
- **Herbal Nutrient:** side panel text "IMMUNITY AND MULTI VITAMIN".
- **Ayur Nutri More:** tub includes a shirtless male figure; **Slim Tea:** tub includes a woman in a
  green dress.

These were supplied as the desired product photos, so they were integrated as the lead visuals
without editing label text, and the authentic enhanced originals remain in each gallery and on the
product detail pages. Flagged here so the store owner can approve or request corrected renders.

### Verification

- `npm run lint`, `npm run typecheck`, `npm test` (8/8), `npm run build` all pass.
- Playwright check across `/`, `/products`, `/products/ashwagandha-capsules` and
  `/products/slim-tea` at 1440×900 and 390×844: zero failed requests, zero pending/broken images
  after full-page scroll, zero horizontal overflow. Screenshots are in `screenshots/preview/`
  (`photos-*.png`).

---

## 14. Recommendations

1. **Re-shoot at higher resolution if print or zoom use is planned.** The current 715 × 1600 px
   WhatsApp sources are the hard ceiling on fine statutory text.
2. **Optionally update production Supabase image URLs** (`products.primary_image_url`,
   `categories.image_url`, `homepage_content.heroImageUrl`) to the new
   `/images/products/<slug>/...` paths. Rendering already resolves legacy local paths correctly at
   read time, so this is a cleanup step rather than a blocker, and should be done separately with
   approval.
3. **Set `NEXT_PUBLIC_SITE_URL` on Vercel** so canonical and Open Graph URLs use the production
   domain (existing project note; unchanged by this work).
4. **Optional manual matte polish** on the three thin-edge products (Herbal Nutrient, B-Safe,
   Roll-On) if the packshots or studio images will ever be shown larger than the current card and
   4:5 gallery slots.
5. **Consider an AVIF quality test** in a future performance pass; current WebP sizes for on-page
   derivatives are already modest (packshots 52–126 KB each, studio/4:5 images 69–543 KB each).
6. **Deployment:** work is committed to `feature/product-images-v2` and merged into `development`
   only; `main` was not modified and production will not change until `development` is promoted.
