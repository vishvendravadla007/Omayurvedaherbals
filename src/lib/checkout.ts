import type { CatalogueProduct } from "@/content/catalogue";

export const MAX_CART_QUANTITY = 99;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type CartItem = {
  slug: string;
  quantity: number;
};

export type PricedCartLine = {
  slug: string;
  name: string;
  pack: string;
  format: string;
  imageSrc: string;
  imageAlt: string;
  quantity: number;
  regularUnitPrice: number;
  unitPrice: number;
  regularLineTotal: number;
  lineTotal: number;
  savings: number;
  offerBadge?: string;
};

export type CartTotals = {
  itemCount: number;
  regularTotal: number;
  discountTotal: number;
  finalTotal: number;
};

export type CheckoutEmailStatus = "sent" | "not_configured" | "failed";

export type CheckoutResponse = {
  ok: true;
  order: {
    id: string;
    placedAt: string;
    customer: {
      name: string;
      email: string;
      phone: string;
      address: string;
    };
    lines: PricedCartLine[];
    totals: CartTotals;
  };
  email: {
    status: CheckoutEmailStatus;
    /** Store inbox that receives the order details. */
    to: string;
    /** Customer address used as Reply-To so the store can respond directly. */
    replyTo: string | null;
    subject: string;
    error?: string;
    text?: string;
  };
};

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

export function getEffectiveUnitPrice(
  product: Pick<CatalogueProduct, "price" | "promotionalPrice">,
): number {
  const promotional = product.promotionalPrice;
  if (
    typeof promotional === "number" &&
    Number.isFinite(promotional) &&
    product.price > 0 &&
    promotional > 0 &&
    promotional < product.price
  ) {
    return promotional;
  }
  return product.price;
}

/**
 * Rebuilds cart lines from the authoritative product catalogue. Client-side
 * totals use the same helper as the checkout API, and the API always passes
 * its own catalogue data so tampered prices or quantities are ignored.
 */
export function priceCartItems(
  products: CatalogueProduct[],
  items: CartItem[],
): { lines: PricedCartLine[]; unavailableSlugs: string[] } {
  const bySlug = new Map(products.map((product) => [product.slug, product]));
  const merged = new Map<string, number>();

  for (const item of items) {
    if (!item || typeof item.slug !== "string" || !SLUG_PATTERN.test(item.slug)) {
      continue;
    }
    const rawQuantity = Number(item.quantity);
    if (!Number.isFinite(rawQuantity) || rawQuantity < 1) continue;
    const quantity = Math.min(MAX_CART_QUANTITY, Math.trunc(rawQuantity));
    const existing = merged.get(item.slug) ?? 0;
    merged.set(item.slug, Math.min(MAX_CART_QUANTITY, existing + quantity));
  }

  const lines: PricedCartLine[] = [];
  const unavailableSlugs: string[] = [];

  for (const [slug, quantity] of merged.entries()) {
    const product = bySlug.get(slug);
    if (
      !product ||
      product.availability === "out_of_stock" ||
      !(product.price > 0)
    ) {
      unavailableSlugs.push(slug);
      continue;
    }

    const unitPrice = getEffectiveUnitPrice(product);
    const regularLineTotal = roundMoney(product.price * quantity);
    const lineTotal = roundMoney(unitPrice * quantity);

    lines.push({
      slug: product.slug,
      name: product.name,
      pack: product.pack,
      format: product.format,
      imageSrc: product.image.src,
      imageAlt: product.image.alt,
      quantity,
      regularUnitPrice: product.price,
      unitPrice,
      regularLineTotal,
      lineTotal,
      savings: roundMoney(regularLineTotal - lineTotal),
      offerBadge: product.offerBadge,
    });
  }

  return { lines, unavailableSlugs };
}

export function calculateCartTotals(lines: PricedCartLine[]): CartTotals {
  let itemCount = 0;
  let regularTotal = 0;
  let finalTotal = 0;

  for (const line of lines) {
    itemCount += line.quantity;
    regularTotal += line.regularLineTotal;
    finalTotal += line.lineTotal;
  }

  regularTotal = roundMoney(regularTotal);
  finalTotal = roundMoney(finalTotal);

  return {
    itemCount,
    regularTotal,
    discountTotal: roundMoney(regularTotal - finalTotal),
    finalTotal,
  };
}

/** Defensive parser for cart data read from localStorage or storage events. */
export function normalizeCartItems(input: unknown): CartItem[] {
  if (!Array.isArray(input)) return [];
  const merged = new Map<string, number>();

  for (const raw of input) {
    if (!raw || typeof raw !== "object") continue;
    const record = raw as Record<string, unknown>;
    const slug = typeof record.slug === "string" ? record.slug.trim() : "";
    if (!SLUG_PATTERN.test(slug)) continue;
    const rawQuantity = Number(record.quantity);
    if (!Number.isFinite(rawQuantity) || rawQuantity < 1) continue;
    const quantity = Math.min(MAX_CART_QUANTITY, Math.trunc(rawQuantity));
    merged.set(slug, Math.min(MAX_CART_QUANTITY, (merged.get(slug) ?? 0) + quantity));
  }

  return [...merged.entries()].map(([slug, quantity]) => ({ slug, quantity }));
}
