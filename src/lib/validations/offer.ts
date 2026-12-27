import { z } from "zod";

import { safeAssetUrlSchema } from "@/lib/validations/customer";
import { slugSchema } from "@/lib/validations/product";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const offerFormSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(2, "Offer title must be at least 2 characters.")
      .max(160, "Offer title must be 160 characters or fewer."),
    slug: slugSchema,
    description: z
      .string()
      .trim()
      .max(2000, "Description must be 2,000 characters or fewer.")
      .default(""),
    pricingMode: z.enum(["none", "percentage", "promo_price"]).default("none"),
    discountPercentage: z
      .number()
      .gt(0, "Discount percentage must be greater than 0%.")
      .max(90, "Discount percentage cannot exceed 90%.")
      .nullable(),
    promoPrice: z
      .number()
      .gt(0, "Promotional price must be greater than zero.")
      .max(10000000, "Promotional price is too large.")
      .nullable(),
    bannerUrl: safeAssetUrlSchema.or(z.literal("")).nullable().optional(),
    bannerPublicId: z.string().trim().max(300).nullable().optional(),
    startsAt: z.string().min(1, "Choose a start date and time."),
    endsAt: z.string().nullable().optional(),
    isActive: z.boolean().default(true),
    productIds: z.array(z.string().regex(UUID_PATTERN)).default([]),
  })
  .superRefine((value, context) => {
    if (value.pricingMode === "percentage" && value.discountPercentage === null) {
      context.addIssue({
        code: "custom",
        path: ["discountPercentage"],
        message: "Enter a discount percentage between 1 and 90.",
      });
    }

    if (value.pricingMode === "promo_price") {
      if (value.promoPrice === null) {
        context.addIssue({
          code: "custom",
          path: ["promoPrice"],
          message: "Enter a promotional price.",
        });
      }
      if (value.productIds.length === 0) {
        context.addIssue({
          code: "custom",
          path: ["productIds"],
          message:
            "Select at least one product with a valid regular price when setting a promotional price.",
        });
      }
    }

    const start = new Date(value.startsAt);
    if (Number.isNaN(start.getTime())) {
      context.addIssue({
        code: "custom",
        path: ["startsAt"],
        message: "Start date is invalid.",
      });
    }

    if (value.endsAt) {
      const end = new Date(value.endsAt);
      if (Number.isNaN(end.getTime())) {
        context.addIssue({
          code: "custom",
          path: ["endsAt"],
          message: "Expiry date is invalid.",
        });
      } else if (!Number.isNaN(start.getTime()) && end <= start) {
        context.addIssue({
          code: "custom",
          path: ["endsAt"],
          message: "Expiry date must be later than the start date.",
        });
      }
    }
  });

export type OfferFormValues = z.output<typeof offerFormSchema>;

export type ProductPriceRef = {
  id: string;
  name: string;
  price: number;
};

/**
 * Prevents displaying or saving promotional pricing against a product that lacks
 * a valid underlying price or whose regular price is lower than or equal to the promo price.
 */
export function validateOfferAgainstProducts(
  input: Pick<OfferFormValues, "pricingMode" | "promoPrice" | "discountPercentage">,
  products: ProductPriceRef[],
): string | null {
  if (input.pricingMode === "none") return null;

  for (const product of products) {
    if (!Number.isFinite(product.price) || product.price <= 0) {
      return `Product "${product.name}" must have a valid regular price greater than ₹0 before applying an offer.`;
    }
    if (
      input.pricingMode === "promo_price" &&
      input.promoPrice !== null &&
      input.promoPrice >= product.price
    ) {
      return `Promotional price (₹${input.promoPrice}) must be lower than "${product.name}" regular price (₹${product.price}).`;
    }
  }

  return null;
}

export type ActiveOfferCandidate = {
  id: string;
  title: string;
  discountPercentage: number | null;
  promoPrice: number | null;
  productOverridePrice?: number | null;
  startsAt: string;
  endsAt: string | null;
  isActive: boolean;
};

export function isOfferActiveAt(
  offer: Pick<ActiveOfferCandidate, "isActive" | "startsAt" | "endsAt">,
  now = new Date(),
): boolean {
  if (!offer.isActive) return false;
  const start = new Date(offer.startsAt);
  if (Number.isNaN(start.getTime()) || start > now) return false;
  if (offer.endsAt) {
    const end = new Date(offer.endsAt);
    if (Number.isNaN(end.getTime()) || end <= now) return false;
  }
  return true;
}

export function resolveProductOfferPrice(
  regularPrice: number,
  offers: ActiveOfferCandidate[],
  now = new Date(),
): {
  promotionalPrice: number;
  savingsBadge: string;
  offerTitle: string;
} | null {
  if (!Number.isFinite(regularPrice) || regularPrice <= 0) return null;

  let best: {
    promotionalPrice: number;
    savingsBadge: string;
    offerTitle: string;
  } | null = null;

  for (const offer of offers) {
    if (!isOfferActiveAt(offer, now)) continue;

    let candidatePrice: number | null = null;
    let badge = "";

    const explicit = offer.productOverridePrice ?? offer.promoPrice;
    if (explicit !== null && explicit > 0 && explicit < regularPrice) {
      candidatePrice = Math.round(explicit * 100) / 100;
      const pct = Math.round(((regularPrice - candidatePrice) / regularPrice) * 100);
      badge = pct > 0 ? `Save ${pct}%` : "Offer";
    } else if (
      offer.discountPercentage !== null &&
      offer.discountPercentage > 0 &&
      offer.discountPercentage <= 90
    ) {
      candidatePrice = Math.max(
        1,
        Math.round(regularPrice * (1 - offer.discountPercentage / 100)),
      );
      if (candidatePrice >= regularPrice) continue;
      badge = `${Math.round(offer.discountPercentage)}% Off`;
    }

    if (
      candidatePrice !== null &&
      candidatePrice < regularPrice &&
      (!best || candidatePrice < best.promotionalPrice)
    ) {
      best = {
        promotionalPrice: candidatePrice,
        savingsBadge: badge,
        offerTitle: offer.title,
      };
    }
  }

  return best;
}
