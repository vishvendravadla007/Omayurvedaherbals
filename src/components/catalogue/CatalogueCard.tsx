import Link from "next/link";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  catalogueContent,
  formatPrice,
  getCategoryName,
  type CatalogueProduct,
} from "@/content/catalogue";
import { cn } from "@/lib/utils";

import { StudyArtwork } from "./StudyArtwork";

const { browser } = catalogueContent;

type CatalogueCardProps = {
  product: CatalogueProduct;
  priority?: boolean;
  className?: string;
};

/**
 * Commercial product card: consistent 4:5 photo container, readable title,
 * format & pack subtitle, verified price in INR, concise description, and
 * direct WhatsApp order + View Details actions.
 */
export function CatalogueCard({
  product,
  priority = false,
  className,
}: CatalogueCardProps) {
  const href = `/products/${product.slug}`;
  const formattedPrice = formatPrice(product.price);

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
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-xs font-medium text-gold-dark">
          {getCategoryName(product.categoryId)} · {product.pack}
        </p>

        <h3 className="mt-1 font-display text-lg font-medium leading-snug text-forest-deep">
          <Link href={href} className="transition-colors hover:text-forest">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 font-display text-lg font-semibold text-forest">
          <span className="sr-only">Price: </span>
          {formattedPrice}
          <span className="ml-1 font-sans text-xs font-normal text-ink-muted">
            INR
          </span>
        </p>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {product.summary}
        </p>

        <div className="mt-4 flex flex-col gap-2 border-t border-forest/10 pt-3.5">
          <WhatsAppButton
            productName={product.name}
            price={formattedPrice}
            label={browser.cardOrderLabel}
            ariaLabel={`${browser.cardOrderLabel}: ${product.name}`}
            variant="forest"
            size="sm"
            className="w-full"
          />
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
