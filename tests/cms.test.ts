import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import {
  catalogueContent,
  legacyProductImagePaths,
} from "@/content/catalogue";
import {
  resolveCuratedCategoryImage,
  resolveCuratedProductMedia,
} from "@/lib/catalogue-media";
import {
  isAdminHostRequest,
  isLocalHostname,
  mapHostToSafeAdminRedirect,
  normalizeHostname,
} from "@/lib/domains";
import {
  createRateLimiter,
  normalizeSafeNextPath,
  sanitizeCsvCell,
  sanitizePostgrestSearch,
} from "@/lib/security";
import {
  hasValidImageMagicBytes,
  isManagedCloudinaryPublicId,
} from "@/lib/cloudinary-validation";
import {
  buildOrganizationJsonLd,
  buildProductJsonLd,
  cleanProductMetaDescription,
} from "@/lib/seo";
import { categorySchema } from "@/lib/validations/category";
import {
  isOfferActiveAt,
  offerFormSchema,
  resolveProductOfferPrice,
  validateOfferAgainstProducts,
} from "@/lib/validations/offer";
import { productFormSchema, toSlug } from "@/lib/validations/product";
import { enquirySchema } from "@/lib/validations/enquiry";
import { businessSettingsSchema } from "@/lib/validations/settings";

test("dual-domain routing helpers separate customer and admin hosts", () => {
  assert.equal(normalizeHostname("admin.omayurvedaherbals.xyz:443"), "admin.omayurvedaherbals.xyz");
  assert.equal(isAdminHostRequest("admin.omayurvedaherbals.xyz"), true);
  assert.equal(isAdminHostRequest("omayurvedaherbals.xyz"), false);
  assert.equal(isLocalHostname("localhost"), true);
  assert.equal(isLocalHostname("127.0.0.1"), true);
  assert.equal(isLocalHostname("omayurvedaherbals.xyz"), false);
  assert.equal(
    mapHostToSafeAdminRedirect(
      "/admin/products",
      "?status=published",
      "https://admin.omayurvedaherbals.xyz",
    ),
    "https://admin.omayurvedaherbals.xyz/products?status=published",
  );
  assert.equal(normalizeSafeNextPath("/admin/reset-password"), "/admin/reset-password");
  assert.equal(normalizeSafeNextPath("//evil.example/steal"), "/admin");
  assert.equal(normalizeSafeNextPath("/\\evil.example/steal"), "/admin");
  assert.equal(normalizeSafeNextPath("/admin\nLocation: https://evil.example"), "/admin");
  assert.equal(normalizeSafeNextPath("https://evil.example"), "/admin");
  assert.equal(sanitizePostgrestSearch('tea,name.eq.x,(%_)'), "tea name.eq.x \\%\\_");
  assert.equal(isManagedCloudinaryPublicId("omayurveda/products/abc/img1"), true);
  assert.equal(isManagedCloudinaryPublicId("omayurveda/offers/banner"), true);
  assert.equal(isManagedCloudinaryPublicId("other-app/secret"), false);
  assert.equal(isManagedCloudinaryPublicId("omayurveda/products/../secret"), false);
  assert.equal(hasValidImageMagicBytes(Buffer.from("0000ftypisom"), "image/avif"), false);
  assert.equal(hasValidImageMagicBytes(Buffer.from("0000ftypavif"), "image/avif"), true);
});

test("rate limiter enforces limits and resets after window expiration", () => {
  const check = createRateLimiter();
  const base = 1_700_000_000_000;

  assert.equal(check("ip:1", { maxRequests: 2, windowMs: 1000 }, base).allowed, true);
  assert.equal(check("ip:1", { maxRequests: 2, windowMs: 1000 }, base + 100).allowed, true);
  const blocked = check("ip:1", { maxRequests: 2, windowMs: 1000 }, base + 200);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);

  const afterWindow = check("ip:1", { maxRequests: 2, windowMs: 1000 }, base + 1200);
  assert.equal(afterWindow.allowed, true);
});

test("CSV sanitization blocks spreadsheet formula injection", () => {
  assert.equal(sanitizeCsvCell("=CMD('calc')"), "\"'=CMD('calc')\"");
  assert.equal(sanitizeCsvCell("+1+2"), "\"'+1+2\"");
  assert.equal(sanitizeCsvCell("-10"), "\"'-10\"");
  assert.equal(sanitizeCsvCell("@SUM(A1:A2)"), "\"'@SUM(A1:A2)\"");
  assert.equal(sanitizeCsvCell('Normal "quoted" text'), '"Normal ""quoted"" text"');
});

test("product validation enforces discounted price lower than valid regular price", () => {
  const base = {
    name: "Ashwagandha Capsules",
    slug: toSlug("Ashwagandha Capsules"),
    categoryId: "",
    shortDescription: "Ashwagandha capsules in a sealed retail bottle pack.",
    description:
      "Ashwagandha capsules in original OM AYURVEDA HERBALS sealed retail bottle.",
    price: 399,
    discountedPrice: 349,
    availability: "in_stock" as const,
    sortOrder: 10,
    isFeatured: true,
    isPublished: true,
  };

  assert.equal(productFormSchema.safeParse(base).success, true);
  assert.equal(
    productFormSchema.safeParse({ ...base, discountedPrice: 399 }).success,
    false,
  );
  assert.equal(
    productFormSchema.safeParse({ ...base, price: 0, discountedPrice: 50 }).success,
    false,
  );
});

test("offer validation and automatic expiry enforcement behave strictly", () => {
  const validOffer = offerFormSchema.safeParse({
    title: "Seasonal Wellness Offer",
    slug: "seasonal-offer",
    description: "Save 10% across featured capsules.",
    pricingMode: "percentage",
    discountPercentage: 10,
    promoPrice: null,
    startsAt: "2026-12-01T00:00:00Z",
    endsAt: "2026-12-31T23:59:59Z",
    isActive: true,
    productIds: ["550e8400-e29b-41d4-a716-446655440000"],
  });
  assert.equal(validOffer.success, true);

  const invertedDates = offerFormSchema.safeParse({
    title: "Invalid Dates",
    slug: "invalid-dates",
    pricingMode: "percentage",
    discountPercentage: 15,
    promoPrice: null,
    startsAt: "2026-12-31T00:00:00Z",
    endsAt: "2026-12-01T00:00:00Z",
    isActive: true,
    productIds: [],
  });
  assert.equal(invertedDates.success, false);

  // Never allow promo price against zero/missing regular price or higher than regular price.
  assert.ok(
    validateOfferAgainstProducts(
      { pricingMode: "promo_price", promoPrice: 299, discountPercentage: null },
      [{ id: "1", name: "Zero Price Item", price: 0 }],
    ),
  );
  assert.ok(
    validateOfferAgainstProducts(
      { pricingMode: "promo_price", promoPrice: 500, discountPercentage: null },
      [{ id: "2", name: "Capsules", price: 399 }],
    ),
  );
  assert.equal(
    validateOfferAgainstProducts(
      { pricingMode: "promo_price", promoPrice: 349, discountPercentage: null },
      [{ id: "3", name: "Capsules", price: 399 }],
    ),
    null,
  );

  // Expired offer stops applying automatically.
  const expiredDate = new Date("2027-01-15T00:00:00Z");
  const activeDate = new Date("2026-12-15T00:00:00Z");

  const activeOffer = {
    id: "offer-1",
    title: "Winter Care",
    discountPercentage: 20,
    promoPrice: null,
    startsAt: "2026-12-01T00:00:00Z",
    endsAt: "2026-12-31T23:59:59Z",
    isActive: true,
  };

  assert.equal(isOfferActiveAt(activeOffer, activeDate), true);
  assert.equal(isOfferActiveAt(activeOffer, expiredDate), false);

  const resolvedActive = resolveProductOfferPrice(500, [activeOffer], activeDate);
  assert.deepEqual(resolvedActive, {
    promotionalPrice: 400,
    savingsBadge: "20% Off",
    offerTitle: "Winter Care",
  });

  const resolvedExpired = resolveProductOfferPrice(500, [activeOffer], expiredDate);
  assert.equal(resolvedExpired, null);
});

test("enquiry and business settings validation enforce required business rules", () => {
  assert.equal(
    enquirySchema.safeParse({
      name: "Ravi Kumar",
      email: "",
      phone: "",
      productId: "",
      message: "Need details",
      source: "contact_form",
    }).success,
    false,
  );

  assert.equal(
    enquirySchema.safeParse({
      name: "Ravi Kumar",
      email: "",
      phone: "+91 98488 78029",
      productId: "",
      message: "Please share pack pricing.",
      source: "contact_form",
    }).success,
    true,
  );

  assert.equal(
    enquirySchema.safeParse({
      name: "Ravi Kumar",
      email: "",
      phone: "98488780291",
      productId: "",
      message: "Please share pack pricing.",
      source: "contact_form",
    }).success,
    false,
  );

  assert.equal(
    enquirySchema.safeParse({
      name: "Ravi Kumar",
      email: "user..name@example.com",
      phone: "",
      productId: "",
      message: "Please share pack pricing.",
      source: "contact_form",
    }).success,
    false,
  );

  // Empty message must still fail even when prefixed with a topic tag.
  assert.equal(
    enquirySchema.safeParse({
      name: "Ravi Kumar",
      email: "ravi@example.com",
      phone: "",
      productId: "",
      message: "[Order a product] ",
      source: "contact_form",
    }).success,
    false,
  );

  // Honeypot field rejects bot submissions.
  assert.equal(
    enquirySchema.safeParse({
      name: "Ravi Kumar",
      email: "ravi@example.com",
      phone: "",
      productId: "",
      message: "[Order a product] Please call me.",
      source: "contact_form",
      company: "spam",
    }).success,
    false,
  );

  // Unsafe URL schemes rejected across admin-managed settings/category/offer/product schemas.
  assert.equal(
    businessSettingsSchema.safeParse({
      businessName: "OM AYURVEDA HERBALS",
      logoUrl: "javascript:alert(1)",
      phone: "+91 98488 78029",
      email: "omayurvedah@gmail.com",
      address: "Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana - 503002, India.",
      whatsappNumber: "919848878029",
      websiteUrl: "https://omayurvedaherbals.xyz",
      socialLinks: [],
    }).success,
    false,
  );
  assert.equal(
    businessSettingsSchema.safeParse({
      businessName: "OM AYURVEDA HERBALS",
      logoUrl: "/images/logo/omayurveda-logo.png",
      phone: "+91 98488 78029",
      email: "omayurvedah@gmail.com",
      address: "Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana - 503002, India.",
      whatsappNumber: "919848878029",
      websiteUrl: "javascript:alert(1)",
      socialLinks: [],
    }).success,
    false,
  );
  assert.equal(
    categorySchema.safeParse({
      name: "Capsules",
      slug: "capsules",
      imageUrl: "javascript:alert(1)",
    }).success,
    false,
  );
  assert.equal(
    categorySchema.safeParse({
      name: "Capsules",
      slug: "capsules",
      imageUrl: "/images/products/ashwagandha/packshot.webp",
    }).success,
    true,
  );

  const settings = businessSettingsSchema.parse({
    businessName: "OM AYURVEDA HERBALS",
    logoUrl: "/images/logo/omayurveda-logo.png",
    phone: "+91 98488 78029",
    email: "omayurvedah@gmail.com",
    address: "Kanteshwar, Near TRS Bhavan, Nizamabad, Telangana - 503002, India.",
    whatsappNumber: "+91 98488 78029",
    websiteUrl: "https://omayurvedaherbals.xyz",
    socialLinks: [],
  });

  assert.equal(settings.whatsappNumber, "919848878029");
});

test("SEO JSON-LD builders use only real details and clean stale WhatsApp descriptions", () => {
  const org = buildOrganizationJsonLd({
    businessName: "OM AYURVEDA HERBALS",
    url: "https://omayurvedaherbals.xyz",
    logoUrl: "/images/logo/omayurveda-logo.png",
    description: "Ayurvedic and herbal formulations from Nizamabad.",
    phoneDisplay: "+91 98488 78029",
    email: "omayurvedah@gmail.com",
    socialLinks: [],
  });

  assert.equal(org["@type"], "Organization");
  assert.equal(org.url, "https://omayurvedaherbals.xyz");
  assert.equal(org.logo, "https://omayurvedaherbals.xyz/images/logo/omayurveda-logo.png");
  assert.equal("sameAs" in org, false);

  const sampleProduct = {
    ...catalogueContent.products[0],
    price: 999,
    availability: "in_stock" as const,
    seoDescription: "Ashwagandha Capsules from OM AYURVEDA HERBALS (₹999). Order directly on WhatsApp.",
  };

  const cleaned = cleanProductMetaDescription(sampleProduct, "OM AYURVEDA HERBALS");
  assert.equal(/whatsapp/i.test(cleaned), false);
  assert.match(cleaned, /Ashwagandha Capsules/);
  assert.match(cleaned, /₹999/);

  const productSchema = buildProductJsonLd(sampleProduct, {
    businessName: "OM AYURVEDA HERBALS",
    url: "https://omayurvedaherbals.xyz",
  });
  assert.equal(productSchema["@type"], "Product");
  assert.equal("aggregateRating" in productSchema, false);
  assert.equal("review" in productSchema, false);
  const offers = productSchema.offers as {
    priceCurrency: string;
    price: string;
    availability: string;
  };
  assert.equal(offers.priceCurrency, "INR");
  assert.equal(offers.price, "999");
  assert.equal(offers.availability, "https://schema.org/InStock");

  const zeroPriceSchema = buildProductJsonLd(
    { ...sampleProduct, price: 0, seoDescription: undefined },
    { businessName: "OM AYURVEDA HERBALS", url: "https://omayurvedaherbals.xyz" },
  );
  assert.equal("offers" in zeroPriceSchema, false);
});

test("catalogue maps legacy local image paths to enhanced product media", () => {
  const { products, categories } = catalogueContent;
  assert.equal(products.length, 18);

  for (const product of products) {
    const folder = product.image.src.replace(/^\/images\/products\//, "").split("/")[0];
    assert.equal(product.image.src, `/images/products/${folder}/packshot.webp`);

    const legacyPath = legacyProductImagePaths[product.slug];
    if (legacyPath) {
      assert.equal(
        existsSync(path.join(process.cwd(), "public", legacyPath)),
        true,
        `legacy cut-out preserved for ${product.slug}`,
      );

      // Mirrors a Supabase row that still stores the flat local path, with or
      // without product_images rows pointing at the same legacy asset.
      for (const storedImages of [
        [],
        [{ src: legacyPath, alt: product.name }],
      ]) {
        const media = resolveCuratedProductMedia(
          product.slug,
          legacyPath,
          storedImages,
        );
        assert.ok(media, `curated media resolved for ${product.slug}`);
        assert.equal(media.image.src, `/images/products/${folder}/packshot.webp`);
        assert.equal(
          media.images[0]?.src,
          `/images/products/${folder}/studio.webp`,
        );
        assert.equal(media.images[0]?.fit, "cover");
        assert.equal(
          media.images[1]?.src,
          `/images/products/${folder}/original-enhanced-4x5.webp`,
        );
        assert.equal(media.images[1]?.fit, "cover");
        assert.equal(media.cardImage, `/images/products/${folder}/card.webp`);
        assert.ok(
          media.images.some((image) => image.src.endsWith("/closeup.webp")),
          `label close-up in gallery for ${product.slug}`,
        );
      }
    } else {
      const media = resolveCuratedProductMedia(
        product.slug,
        product.image.src,
        [],
      );
      assert.ok(media, `curated media resolved for ${product.slug}`);
      assert.equal(media.image.src, `/images/products/${folder}/packshot.webp`);
      assert.equal(media.images[0]?.src, `/images/products/${folder}/studio.webp`);
      assert.equal(media.images[0]?.fit, "cover");
      assert.equal(
        media.images[1]?.src,
        `/images/products/${folder}/original-enhanced-4x5.webp`,
      );
      assert.equal(media.images[1]?.fit, "cover");
      assert.equal(media.cardImage, `/images/products/${folder}/card.webp`);
    }
  }

  // Every curated image referenced by the catalogue must exist on disk.
  const referenced = new Set<string>();
  for (const product of products) {
    referenced.add(product.image.src);
    if (product.cardImage) referenced.add(product.cardImage);
    for (const image of product.images ?? []) referenced.add(image.src);
  }
  for (const category of categories) referenced.add(category.imageSrc);
  for (const src of referenced) {
    assert.equal(
      existsSync(path.join(process.cwd(), "public", src)),
      true,
      `missing curated image ${src}`,
    );
  }
});

test("admin-managed external images are never overridden by curated media", () => {
  const external = "https://res.cloudinary.com/demo/image/upload/v1/pack.webp";
  assert.equal(
    resolveCuratedProductMedia("ashwagandha-capsules", external, [
      { src: external, alt: "Admin upload" },
    ]),
    null,
  );
  assert.equal(
    resolveCuratedProductMedia("ashwagandha-capsules", external, []),
    null,
  );
  assert.equal(resolveCuratedCategoryImage(external, "/fallback.webp"), external);
  assert.equal(
    resolveCuratedCategoryImage(
      "/images/products/ashwagandha-capsules.webp",
      "/fallback.webp",
    ),
    "/images/products/ashwagandha/packshot.webp",
  );
});
