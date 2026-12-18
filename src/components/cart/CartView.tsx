"use client";

import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ButtonLink, buttonStyles } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  formatPrice,
  type CatalogueProduct,
} from "@/content/catalogue";
import {
  calculateCartTotals,
  MAX_CART_QUANTITY,
  priceCartItems,
} from "@/lib/checkout";

import { useCart } from "./CartProvider";

export function CartView({
  products,
  whatsappNumber,
  businessName,
}: {
  products: CatalogueProduct[];
  whatsappNumber?: string;
  businessName?: string;
}) {
  const { items, hydrated, setQuantity, removeItem } = useCart();

  if (!hydrated) {
    return (
      <div className="rounded-lg border border-forest/12 bg-white p-8 text-sm text-ink-muted">
        Loading your cart…
      </div>
    );
  }

  const { lines, unavailableSlugs } = priceCartItems(products, items);
  const totals = calculateCartTotals(lines);
  const canCheckout = lines.length > 0 && unavailableSlugs.length === 0;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-forest/12 bg-white px-6 py-12 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-sage-light text-forest">
          <ShoppingBag className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-display text-2xl text-forest-deep">
          Your cart is empty
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          Add products from the catalogue to review your final price and place
          an order request.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/products" variant="forest" size="md" showArrow>
            Browse Products
          </ButtonLink>
          <WhatsAppButton
            context="your Ayurvedic and herbal products"
            whatsappNumber={whatsappNumber}
            businessName={businessName}
            variant="outline"
            size="md"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.45fr_0.85fr] lg:items-start">
      <div className="space-y-4">
        {unavailableSlugs.length > 0 ? (
          <div
            role="alert"
            className="rounded-lg border border-gold/50 bg-cream p-4 text-sm text-ink"
          >
            <p className="font-medium text-forest-deep">
              Some items are no longer available
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              Remove them from your cart to continue to checkout.
            </p>
            <ul className="mt-3 space-y-2">
              {unavailableSlugs.map((slug) => {
                const product = products.find((item) => item.slug === slug);
                return (
                  <li
                    key={slug}
                    className="flex items-center justify-between gap-3 rounded-md border border-forest/10 bg-white px-3 py-2 text-xs"
                  >
                    <span>
                      {product ? product.name : "Unavailable product"}{" "}
                      <span className="text-ink-muted">
                        {product?.availability === "out_of_stock"
                          ? "· Out of stock"
                          : "· No longer listed"}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(slug)}
                      className="font-medium text-forest underline decoration-gold underline-offset-4 hover:text-forest-deep"
                    >
                      Remove
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        <div className="overflow-hidden rounded-lg border border-forest/12 bg-white">
          <div className="hidden grid-cols-[minmax(0,1fr)_auto_auto] gap-4 border-b border-forest/10 bg-cream-deep/60 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-forest sm:grid">
            <span>Product</span>
            <span className="text-center">Quantity</span>
            <span className="min-w-20 text-right">Total</span>
          </div>
          <ul className="divide-y divide-forest/10">
            {lines.map((line) => (
              <li
                key={line.slug}
                className="grid gap-4 px-4 py-5 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center sm:px-5"
              >
                <div className="flex min-w-0 gap-3.5">
                  <Link
                    href={`/products/${line.slug}`}
                    className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md border border-forest/10 bg-sage-light"
                  >
                    <Image
                      src={line.imageSrc}
                      alt={line.imageAlt}
                      fill
                      sizes="80px"
                      className="object-contain p-1.5"
                    />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      href={`/products/${line.slug}`}
                      className="font-display text-base font-medium leading-snug text-forest-deep transition-colors hover:text-forest"
                    >
                      {line.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {line.pack} · {line.format}
                    </p>
                    <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                      <span className="font-sans text-sm font-semibold tabular-nums text-forest">
                        {formatPrice(line.unitPrice)}
                      </span>
                      {line.savings > 0 ? (
                        <span className="font-sans text-xs text-ink-muted line-through tabular-nums">
                          {formatPrice(line.regularUnitPrice)}
                        </span>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.slug)}
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-ink-muted transition-colors hover:text-forest"
                      aria-label={`Remove ${line.name} from cart`}
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-center">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted sm:hidden">
                    Quantity
                  </span>
                  <div className="inline-flex h-9 items-center rounded-md border border-forest/20 bg-white">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${line.name}`}
                      onClick={() =>
                        setQuantity(line.slug, line.quantity - 1)
                      }
                      disabled={line.quantity <= 1}
                      className="inline-flex size-9 items-center justify-center rounded-l-md text-forest transition-colors hover:bg-cream-deep disabled:opacity-40"
                    >
                      <Minus className="size-3.5" aria-hidden="true" />
                    </button>
                    <span
                      aria-live="polite"
                      aria-label={`Quantity of ${line.name}: ${line.quantity}`}
                      className="min-w-8 text-center text-sm font-semibold tabular-nums text-forest-deep"
                    >
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${line.name}`}
                      onClick={() =>
                        setQuantity(line.slug, line.quantity + 1)
                      }
                      disabled={line.quantity >= MAX_CART_QUANTITY}
                      className="inline-flex size-9 items-center justify-center rounded-r-md text-forest transition-colors hover:bg-cream-deep disabled:opacity-40"
                    >
                      <Plus className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-3 sm:block sm:min-w-20 sm:text-right">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted sm:hidden">
                    Line total
                  </span>
                  <span className="font-sans text-base font-semibold tabular-nums text-forest-deep">
                    {formatPrice(line.lineTotal)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside
        aria-labelledby="cart-summary-heading"
        className="rounded-lg border border-forest/12 bg-white p-6 sm:p-8 lg:sticky lg:top-28"
      >
        <h2
          id="cart-summary-heading"
          className="font-display text-2xl text-forest-deep"
        >
          Order Summary
        </h2>

        <dl className="mt-5 space-y-2.5 border-t border-forest/10 pt-4 text-sm">
          {totals.discountTotal > 0 ? (
            <>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-muted">
                  Subtotal ({totals.itemCount}{" "}
                  {totals.itemCount === 1 ? "item" : "items"})
                </dt>
                <dd className="font-sans tabular-nums text-ink">
                  {formatPrice(totals.regularTotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 text-forest">
                <dt>Savings</dt>
                <dd className="font-sans font-medium tabular-nums">
                  −{formatPrice(totals.discountTotal)}
                </dd>
              </div>
            </>
          ) : null}
          <div className="flex items-baseline justify-between gap-4 border-t border-forest/10 pt-3.5">
            <dt className="font-medium text-forest-deep">
              Final total
              {totals.discountTotal === 0 ? (
                <span className="block text-xs font-normal text-ink-muted">
                  {totals.itemCount}{" "}
                  {totals.itemCount === 1 ? "item" : "items"}
                </span>
              ) : null}
            </dt>
            <dd className="font-sans text-2xl font-semibold tracking-tight tabular-nums text-forest">
              {formatPrice(totals.finalTotal)}
            </dd>
          </div>
        </dl>

        <div className="mt-5">
          {canCheckout ? (
            <ButtonLink
              href="/checkout"
              variant="forest"
              size="lg"
              className="w-full"
              icon={<ArrowRight aria-hidden="true" />}
            >
              Proceed to Checkout
            </ButtonLink>
          ) : (
            <span
              aria-disabled="true"
              className={buttonStyles({
                variant: "forest",
                size: "lg",
                className: "w-full cursor-not-allowed opacity-50",
              })}
            >
              Proceed to Checkout
            </span>
          )}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-ink-muted">
          No online payment is collected. Shipping and batch availability are
          confirmed by our team after you place the order.
        </p>

        <div className="mt-5 border-t border-forest/10 pt-4">
          <Link
            href="/products"
            className="text-xs font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-forest-deep"
          >
            Continue shopping
          </Link>
        </div>
      </aside>
    </div>
  );
}
