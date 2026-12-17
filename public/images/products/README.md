# Product photography

Web-ready product imagery for the catalogue, homepage, category strip and
product-detail galleries.

## Enhanced product folders (`<slug>/`)

Each of the eleven products has a folder with the enhanced photography set
produced by the deterministic pipeline in `scripts/image-enhancement/`:

```
<slug>/packshot.webp              transparent enhanced front cut-out (cards, hero, categories)
<slug>/original-enhanced.webp     full enhanced original (2000×4476 master)
<slug>/original-enhanced-4x5.webp enhanced 4:5 site crop (PDP gallery first image)
<slug>/studio.webp                studio packshot on ivory (PDP gallery)
<slug>/closeup.webp               label close-up (PDP gallery)
<slug>/card.webp                  800×1000 card/social variant (Open Graph)
<slug>/gallery-<role>.webp        enhanced 4:5 secondary pack photographs
```

`src/content/catalogue.ts` references these files for all eleven products.
Existing Supabase rows that still store the legacy flat paths below are mapped
to the same enhanced set at read time by `src/lib/catalogue-media.ts`;
admin-managed external (for example Cloudinary) images are never overridden.

## Legacy transparent cut-outs (flat files)

The eleven flat `*.webp` files in this folder are the original transparent
front-of-pack cut-outs:

- background removed with local segmentation
- trimmed, with the original ground shadow and grass fringe cropped away
- padded with a small transparent margin
- exported as WebP (quality 94, alpha preserved)

They are kept untouched for provenance and as the legacy-path lookup in
`src/lib/catalogue-media.ts`; pages resolve them to the enhanced packshots.
Never delete or overwrite them when regenerating imagery.

## Source photographs

Original JPEGs — including all back-of-pack shots — are preserved outside the
public folder at `assets/product-photography/source/` (and
`docs/source-assets/whatsapp/`). Never publish the backs until the phone
number, email and MRP printed on them are approved for the site.

To regenerate imagery:

1. Keep the original files in `assets/product-photography/source/` and
   `docs/source-assets/whatsapp/` untouched.
2. Run the scripts under `scripts/image-enhancement/` (see
   `reports/PRODUCT_IMAGE_ENHANCEMENT_REPORT.md` for the pipeline order).
3. Update the alt text in `src/content/catalogue.ts` if the packaging changes.

The site renders the transparent `packshot.webp` files with `object-contain` on
sage, parchment or forest-tone surfaces, and the 4:5 enhanced photographs with
`object-cover` in the product-detail gallery.
