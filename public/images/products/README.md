# Product photography

Web-ready, transparent front-of-pack cut-outs used by the catalogue, homepage
and product pages.

The eleven files here were produced from the client-supplied WhatsApp photos:

- background removed with local segmentation
- trimmed, with the original ground shadow and grass fringe cropped away
- padded with a small transparent margin
- exported as WebP (quality 94, alpha preserved)

Original JPEGs — including all back-of-pack shots — are preserved outside the
public folder at `assets/product-photography/source/`. Never publish the backs
until the phone number, email and MRP printed on them are approved for the site.

To replace a packshot:

1. Keep the original file in `assets/product-photography/source/`.
2. Produce a transparent or clean-background image on the same 4:5-ish vertical
   axis, with a little breathing room around the pack.
3. Export at roughly 900 × 1300 px or larger and save with the same filename.
4. Update the alt text in `src/content/catalogue.ts` if the packaging changes.

The site renders these images with `object-contain` on sage, parchment or forest
tone surfaces, so transparent backgrounds work best.
