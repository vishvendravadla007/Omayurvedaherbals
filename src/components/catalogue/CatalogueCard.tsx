import Link from "next/link";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  catalogueContent,
  formatPrice,
  getCategoryName,
  type CatalogueStudy,
} from "@/content/catalogue";
import { cn } from "@/lib/utils";

import { StudyArtwork } from "./StudyArtwork";

const { browser } = catalogueContent;

type CatalogueCardProps = {
  study: CatalogueStudy;
  priority?: boolean;
  className?: string;
};

/**
 * Unified product card shared across Featured Products and the full Catalogue.
 * Consistent 4:5 image container, readable typography, clear price, and
 * direct View Details + WhatsApp enquiry actions.
 */
export function CatalogueCard({
  study,
  priority = false,
  className,
}: CatalogueCardProps) {
  const href = `/products/${study.slug}`;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-forest/12 bg-white transition-shadow duration-200 hover:border-forest/25 hover:shadow-[0_14px_34px_-22px_rgba(53,91,67,0.35)]",
        className,
      )}
    >
      <Link
        href={href}
        aria-label={`${browser.cardViewLabel}: ${study.name}`}
        className="relative block aspect-[4/5] w-full overflow-hidden border-b border-forest/10 bg-sage-light"
      >
        <StudyArtwork study={study} priority={priority} />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-gold-dark">
          {getCategoryName(study.categoryId)} · {study.format}
        </p>

        <h3 className="mt-1.5 font-display text-xl leading-snug text-forest-deep">
          <Link
            href={href}
            className="transition-colors hover:text-forest"
          >
            {study.name}
          </Link>
        </h3>

        <p className="mt-2 font-display text-xl font-medium text-forest">
          <span className="sr-only">Price: </span>
          {formatPrice(study.price)}
          <span className="ml-1.5 font-sans text-xs font-medium uppercase tracking-label text-ink-muted">
            INR
          </span>
        </p>

        <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {study.summary}
        </p>

        <div className="mt-5 flex items-center gap-2 border-t border-forest/10 pt-4">
          <Link
            href={href}
            className="inline-flex min-h-10 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-forest px-3 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-cream transition-colors hover:bg-forest-deep"
          >
            View Details
          </Link>
          <WhatsAppButton
            productName={study.name}
            label={browser.cardAction}
            ariaLabel={`${browser.cardAction} about ${study.name}`}
            variant="outline"
            size="sm"
            className="shrink-0 gap-1.5 whitespace-nowrap px-3 text-[0.6875rem] tracking-[0.08em]"
          />
        </div>
      </div>
    </article>
  );
}
