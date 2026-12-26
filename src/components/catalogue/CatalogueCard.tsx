import Link from "next/link";

import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  catalogueContent,
  formatPrice,
  getCategoryName,
  type CatalogueCategory,
  type CatalogueProduct,
} from "@/content/catalogue";
import { cn } from "@/lib/utils";

import { StudyArtwork } from "./StudyArtwork";

const { browser } = catalogueContent;

type CatalogueCardProps = {
  product: CatalogueProduct;
  categories?: CatalogueCategory[];
  whatsappNumber?: string;
  businessName?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Commercial product card: consistent 4:5 photo container, readable title,
 * regular & active promotional pricing in INR, availability state, and
 * direct WhatsApp order + View Details actions.
 */
export function CatalogueCard({
  product,
  categories,
  whatsappNumber,
  businessName,
  priority = false,
  className,
}: CatalogueCardProps) {
  const href = `/products/${product.slug}`;
  const hasPrice = Number.isFinite(product.price) && product.price > 0;
  const hasPromo =
    hasPrice &&
    typeof product.promotionalPrice === "number" &&
    product.promotionalPrice > 0 &&
    product.promotionalPrice < product.price;
  const effectivePrice = hasPromo ? product.promotionalPrice! : product.price;
  const formattedEffective = hasPrice ? formatPrice(effectivePrice) : "Price on request";
  const formattedRegular = formatPrice(product.price);
  const isOutOfStock = product.availability === "out_of_stock";

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-lg border border-forest/12 bg-white transition-shadow duration-150 hover:border-forest/30 hover:shadow-md",
        className,
      )}
    >
      <Link
        href={href}
        aria-label={`${browser.cardViewLabel}: ${product.name}`}
        className="relative block aspect-[4/5] w-full overflow-hidden border-b border-forest/10 bg-sage-light"
      >
        <StudyArtwork product={product} priority={priority} />
        {isOutOfStock ? (
          <span className="absolute left-3 top-3 rounded-md bg-ink/85 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider text-white">
            Out of Stock
          </span>
        ) : hasPromo && product.offerBadge ? (
          <span className="absolute left-3 top-3 rounded-md bg-[#355B43] px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider text-[#F4E7C3]">
            {product.offerBadge}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-xs font-medium text-gold-dark">
          {product.categoryName ?? getCategoryName(product.categoryId, categories)} ·{" "}
          {product.pack}
        </p>

        <h3 className="mt-1 font-display text-lg font-medium leading-snug text-forest-deep">
          <Link href={href} className="transition-colors hover:text-forest">
            {product.name}
          </Link>
        </h3>

        <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
          <p className="font-sans text-lg font-semibold tracking-tight tabular-nums text-forest">
            <span className="sr-only">Price: </span>
            {formattedEffective}
          </p>
          {hasPromo ? (
            <p className="font-sans text-xs font-medium text-ink-muted line-through tabular-nums">
              {formattedRegular}
            </p>
          ) : null}
        </div>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {product.summary}
        </p>

        <div className="mt-4 flex flex-col gap-2 border-t border-forest/10 pt-3.5">
          {isOutOfStock ? (
            <span className="inline-flex min-h-9 w-full items-center justify-center rounded-md border border-border bg-cream px-3 text-xs font-medium text-ink-muted">
              Currently Out of Stock
            </span>
          ) : (
            <>
              {hasPrice ? (
                <AddToCartButton
                  slug={product.slug}
                  name={product.name}
                  size="sm"
                  className="w-full"
                />
              ) : null}
              <WhatsAppButton
                productName={product.name}
                price={hasPrice ? formattedEffective : undefined}
                whatsappNumber={whatsappNumber}
                businessName={businessName}
                label={hasPrice ? browser.cardOrderLabel : "Enquire on WhatsApp"}
                ariaLabel={`${hasPrice ? browser.cardOrderLabel : "Enquire on WhatsApp"}: ${product.name}`}
                variant="whatsapp"
                size="sm"
                className="w-full"
              />
            </>
          )}
          <Link
            href={href}
            className="inline-flex min-h-9 w-full items-center justify-center rounded-md border border-forest/25 bg-white px-3 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-cream-deep"
          >
            {browser.cardViewLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
