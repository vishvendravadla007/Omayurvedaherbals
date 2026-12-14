import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const projectRoot = process.cwd();
const sourceRoot = path.resolve(projectRoot, "..");
const publicRoot = path.join(projectRoot, "public", "images");
const productRoot = path.join(publicRoot, "products");
const brandRoot = path.join(publicRoot, "brand");

const images = {
  "ashwagandha-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.30 AM.jpeg",
  "ashwagandha-front-sealed.jpg": "WhatsApp Image 2026-12-11 at 8.43.32 AM.jpeg",
  "ashwagandha-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.30 AM (1).jpeg",
  "ashwagandha-benefits.jpg": "WhatsApp Image 2026-12-11 at 8.43.30 AM (2).jpeg",
  "yograj-guggul-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.31 AM.jpeg",
  "yograj-guggul-benefits.jpg": "WhatsApp Image 2026-12-11 at 8.43.34 AM.jpeg",
  "yograj-guggul-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.35 AM.jpeg",
  "herbal-nutrient-front-alt.jpg": "WhatsApp Image 2026-12-11 at 8.43.32 AM (1).jpeg",
  "herbal-nutrient-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.33 AM.jpeg",
  "herbal-nutrient-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.35 AM (1).jpeg",
  "herbal-nutrient-ingredients.jpg": "WhatsApp Image 2026-12-11 at 8.43.36 AM.jpeg",
  "lip-o-gen-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.36 AM (1).jpeg",
  "lip-o-gen-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.37 AM.jpeg",
  "lip-o-gen-ingredients.jpg": "WhatsApp Image 2026-12-11 at 8.43.40 AM.jpeg",
  "ortho-gen-relax-oil-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.39 AM.jpeg",
  "ortho-gen-relax-oil-ingredients.jpg": "WhatsApp Image 2026-12-11 at 8.43.37 AM (1).jpeg",
  "ortho-gen-relax-oil-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.37 AM (2).jpeg",
  "moringa-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.40 AM (1).jpeg",
  "moringa-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.40 AM (2).jpeg",
  "moringa-benefits.jpg": "WhatsApp Image 2026-12-11 at 8.43.41 AM.jpeg",
  "livi-kare-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.42 AM.jpeg",
  "livi-kare-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.44 AM.jpeg",
  "livi-kare-ingredients.jpg": "WhatsApp Image 2026-12-11 at 8.43.43 AM.jpeg",
  "nutri-more-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.42 AM (2).jpeg",
  "nutri-more-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.42 AM (1).jpeg",
  "nutri-more-supplement-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.44 AM (1).jpeg",
  "ortho-gen-roll-on-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.45 AM.jpeg",
  "ortho-gen-roll-on-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.45 AM (1).jpeg",
  "b-safe-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.47 AM.jpeg",
  "b-safe-front-alt.jpg": "WhatsApp Image 2026-12-11 at 8.43.45 AM (2).jpeg",
  "b-safe-pack-facts-alt.jpg": "WhatsApp Image 2026-12-11 at 8.43.45 AM (3).jpeg",
  "b-safe-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.46 AM.jpeg",
  "b-safe-ingredients.jpg": "WhatsApp Image 2026-12-11 at 8.43.46 AM (3).jpeg",
  "slim-tea-front.jpg": "WhatsApp Image 2026-12-11 at 8.43.47 AM (1).jpeg",
  "slim-tea-composition.jpg": "WhatsApp Image 2026-12-11 at 8.43.46 AM (1).jpeg",
  "slim-tea-pack-facts.jpg": "WhatsApp Image 2026-12-11 at 8.43.46 AM (2).jpeg",
};

const logoSource = path.join(
  sourceRoot,
  "logo",
  "WhatsApp Image 2026-12-11 at 8.46.07 AM.jpeg",
);

async function copyProductImages() {
  await fs.mkdir(productRoot, { recursive: true });
  const copied = [];
  for (const [destination, source] of Object.entries(images)) {
    const sourcePath = path.join(sourceRoot, source);
    const destinationPath = path.join(productRoot, destination);
    await fs.copyFile(sourcePath, destinationPath);
    copied.push(destination);
  }
  return copied;
}

async function buildLogoDerivatives() {
  await fs.mkdir(brandRoot, { recursive: true });

  const { data, info } = await sharp(logoSource)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let minX = info.width;
  let minY = info.height;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < info.height; y += 1) {
    for (let x = 0; x < info.width; x += 1) {
      const index = (y * info.width + x) * 4;
      const r = data[index];
      const g = data[index + 1];
      const b = data[index + 2];
      const a = data[index + 3];
      const isInk = a > 10 && (r < 247 || g < 247 || b < 247);
      if (isInk) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }

  const contentWidth = maxX - minX + 1;
  const contentHeight = maxY - minY + 1;
  const padding = Math.round(Math.max(contentWidth, contentHeight) * 0.06);

  const trimmed = await sharp(logoSource)
    .extract({
      left: minX,
      top: minY,
      width: contentWidth,
      height: contentHeight,
    })
    .extend({
      top: padding,
      bottom: padding,
      left: padding,
      right: padding,
      background: "#FFFFFF",
    })
    .png()
    .toFile(path.join(brandRoot, "logo.png"));

  // The favicon uses the Om/leaf mark only. Find the clear gap between the
  // mark and the "AYURVEDA HERBALS" wordmark so the icon stays legible at 32px.
  const rowInk = new Array(contentHeight).fill(0);
  for (let y = 0; y < contentHeight; y += 1) {
    for (let x = 0; x < contentWidth; x += 1) {
      const index = ((y + minY) * info.width + (x + minX)) * 4;
      const r = data[index];
      const g = data[index + 1];
      const b = data[index + 2];
      if (r < 247 || g < 247 || b < 247) {
        rowInk[y] += 1;
      }
    }
  }

  let bestGapStart = Math.round(contentHeight * 0.62);
  let bestGapLength = 0;
  let gapStart = -1;

  for (let y = Math.round(contentHeight * 0.45); y < contentHeight; y += 1) {
    if (rowInk[y] === 0) {
      if (gapStart === -1) gapStart = y;
    } else if (gapStart !== -1) {
      const gapLength = y - gapStart;
      if (gapLength > bestGapLength) {
        bestGapLength = gapLength;
        bestGapStart = gapStart;
      }
      gapStart = -1;
    }
  }

  const markHeight = Math.max(
    Math.round(contentHeight * 0.55),
    Math.min(bestGapStart, Math.round(contentHeight * 0.8)),
  );

  const mark = await sharp(logoSource)
    .extract({
      left: minX,
      top: minY,
      width: contentWidth,
      height: markHeight,
    })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 3,
      background: "#FFFFFF",
    },
  })
    .composite([
      {
        input: await sharp(mark)
          .resize({ width: 400, height: 400, fit: "inside", withoutEnlargement: false })
          .png()
          .toBuffer(),
        gravity: "center",
      },
    ])
    .png()
    .toFile(path.join(projectRoot, "src", "app", "icon.png"));

  await sharp(mark)
    .resize({ width: 360, height: 360, fit: "inside" })
    .extend({
      top: 36,
      bottom: 36,
      left: 36,
      right: 36,
      background: "#FFFFFF",
    })
    .png()
    .toFile(path.join(brandRoot, "logo-mark.png"));

  await fs.copyFile(logoSource, path.join(brandRoot, "logo-original.jpg"));

  return { ...trimmed, markHeight };
}

async function main() {
  const copied = await copyProductImages();
  const logo = await buildLogoDerivatives();
  console.log(`Copied ${copied.length} product images to public/images/products.`);
  console.log(`Prepared trimmed logo: ${logo.width}x${logo.height}px.`);
  console.log("Prepared logo-mark.png and src/app/icon.png.");
  console.log("Original asset files were only read, never modified.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
