# Product Image Enhancement Report

**Project:** OM AYURVEDA HERBALS product photography enhancement and integration
**Date:** 14 December 2026
**Scope:** 11 products · 36 source photographs · 80 new WebP derivatives
**Status:** Complete — integrated, verified and ready for review on `development`

---

## 1. Summary

All 11 products now have:

- a deterministic **enhanced original** (full portrait 2000 × 4476 px and a 4:5 site crop 1600 × 2000 px),
- a premium **studio packshot** (2000 × 2500 px, 4:5) composited from the real photographed packaging,
- a **label close-up** (1600 × 2000 px),
- a **product-card variant** (800 × 1000 px),
- enhanced **4:5 gallery derivatives** of the 25 secondary photographs (pack facts, ingredients, panels).

The enhanced original 4:5 remains the authoritative on-site product image. The studio packshot and
close-up are attached as secondary gallery entries, and the card variant is used on product cards.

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
| Re-verification of public JPGs | 36/36 original flat JPGs byte-identical to backup |
| Source files renamed, moved or deleted | None |
| Original public JPG files | Retained in `public/images/products/` and no longer referenced by the site |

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
   page**; pages use the 4:5, studio, close-up, card and gallery derivatives.

---

## 10. Website integration

### Files

`public/images/products/<slug>/` now contains, for each of the 11 slugs:

```
original-enhanced.webp      full enhanced portrait (2000×4476)
original-enhanced-4x5.webp  enhanced 4:5 site crop (1600×2000)
studio.webp                 studio packshot (2000×2500)
closeup.webp                label close-up (1600×2000)
card.webp                   product-card variant (800×1000)
gallery-<role>.webp         enhanced secondary photographs (1200×1500)
```

Slugs: `ashwagandha`, `yograj-guggul`, `herbal-nutrient`, `lip-o-gen`, `ortho-gen-oil`, `moringa`,
`livi-kare`, `ayur-nutri-more`, `ortho-gen-roll-on`, `b-safe`, `slim-tea`.

### Code changes

| File | Change |
|---|---|
| `src/types/catalogue.ts` | Added optional `cardImage?: string` to `Product` |
| `src/data/products.ts` | All 11 products now reference the new WebP derivatives. Order: enhanced 4:5 front → studio → label detail → enhanced secondary gallery photos. Added `cardImage` per product. |
| `src/components/products/product-card.tsx` | Uses `product.cardImage ?? primaryImage.src`; same 4:5 container and `object-cover` |
| `src/components/home/hero.tsx` | Hero image path → `ashwagandha/original-enhanced-4x5.webp` |
| `src/app/about/page.tsx` | About image path → `moringa/original-enhanced-4x5.webp` |

### Layout and delivery behaviour

- **No layout redesign.** Containers, aspect ratios (`aspect-[4/5]`), classes and component
  structure are unchanged. The gallery thumbnail grid is still 4 columns; because each product now
  has 4–7 images, products with more than four images show a second thumbnail row.
- **No stretching.** All gallery/card frames are 4:5 and all primary sources are 4:5; `object-cover`
  only trims at most the studio image's 4:5 edges (it is also exactly 4:5, so no crop occurs).
- **Responsive sizing.** Every image still goes through `next/image` with its existing `sizes`
  attributes, so responsive `srcset` generation is unchanged.
- **Lazy loading.** Below-the-fold imagery keeps Next.js's default lazy loading; only the existing
  priority images (hero, first PDP gallery image, first cards where already set) are eager.
- **Alt text.** Every new image has descriptive alt text; the 25 secondary images retain their
  previously reviewed alt text. Gallery thumbnails remain decorative (`alt=""`).
- **Old flat JPGs** remain in `public/images/products/` untouched for provenance but are no longer
  referenced anywhere in `src/`.

---

## 11. Verification

Run on 14 December 2026 against the production build:

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass (0 problems) |
| TypeScript | `npx tsc --noEmit` | Pass (0 errors) |
| Production build | `npm run build` | Pass — Next.js 16.5.1, 22/22 static pages generated |
| UI/regression checks | `npm run verify:ui` against `next start -p 3100` | **ALL CHECKS PASSED** |

`verify-ui.mjs` results:

- No horizontal overflow across **17 routes × 5 widths** (375, 430, 768, 1366, 1920 px).
- All 17 routes return HTTP 200; one `<h1>` and a document title on every route.
- Homepage headline, mobile navigation open/close, catalogue count (11 cards), category filter,
  search, reset, clear and `?category=` deep link all pass.
- PDP WhatsApp enquiry link, printed ingredient table, and the required suggested-use placeholders
  for Roll-On and Slim Tea pass.
- Contact enquiry form prepares the expected WhatsApp message.
- No browser console errors and no same-origin network errors (no broken images).
- Screenshots captured for home (375/430/768/1366/1920), products (375/1366), PDP (375/1366), about
  (1366) and contact (375) under `screenshots/` (git-ignored).

**Manual visual review performed on:** home 1366/768/375, products 1366/375, Ashwagandha PDP
1366/375, about 1366; plus contact sheets of all 11 enhanced 4:5 crops, all 11 close-ups, all 11
studio packshots and all 25 secondary gallery crops. Images render at the correct aspect ratio,
labels are intact, and no packaging appears stretched or distorted.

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

Working files (cutouts, full-resolution intermediates, review contact sheets) live outside the
repository at `C:\Users\vishv\AppData\Local\Temp\opencode\om-ayurveda-images\`.

---

## 13. Recommendations

1. **Re-shoot at higher resolution if print or zoom use is planned.** The current 715 × 1600 px
   WhatsApp sources are the hard ceiling on fine statutory text.
2. **Set `NEXT_PUBLIC_SITE_URL` on Vercel** so canonical and Open Graph URLs use the production
   domain (existing project note; unchanged by this work).
3. **Optional manual matte polish** on the three thin-edge products (Herbal Nutrient, B-Safe,
   Roll-On) if the studio images will ever be shown larger than the current 4:5 gallery slots.
4. **Consider an AVIF quality test** in a future performance pass; current WebP sizes for on-page
   derivatives are already modest (69–543 KB each).
5. **Deployment:** changes are committed to `development`; `main` was not modified and production
   will not change until `development` is merged and pushed to `main`.
