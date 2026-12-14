import Image from "next/image";

import type { CatalogueProduct } from "@/content/catalogue";
import { cn } from "@/lib/utils";

type StudyArtworkProps = {
  product: CatalogueProduct;
  className?: string;
  sizes?: string;
  priority?: boolean;
  compact?: boolean;
};

/**
 * Displays the product's front-of-pack photograph inside a clean, neutral
 * stage with consistent padding and zero label distortion.
 */
export function StudyArtwork({
  product,
  className,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 46vw, 92vw",
  priority = false,
  compact = false,
}: StudyArtworkProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-sage-light",
        compact ? "p-2" : "p-5",
        className,
      )}
    >
      <div className="relative h-full w-full">
        <Image
          src={product.image.src}
          alt={compact ? "" : product.image.alt}
          fill
          priority={priority}
          loading={priority ? undefined : "eager"}
          sizes={sizes}
          className="object-contain transition-transform duration-200 group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
