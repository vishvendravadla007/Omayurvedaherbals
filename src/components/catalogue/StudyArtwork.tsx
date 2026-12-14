import Image from "next/image";

import type { CatalogueStudy } from "@/content/catalogue";
import { cn } from "@/lib/utils";

type StudyArtworkProps = {
  study: CatalogueStudy;
  className?: string;
  sizes?: string;
  priority?: boolean;
  compact?: boolean;
};

/**
 * Displays the supplied front-of-pack photograph inside a clean, neutral
 * botanical stage with consistent padding and zero label distortion.
 */
export function StudyArtwork({
  study,
  className,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 46vw, 92vw",
  priority = false,
  compact = false,
}: StudyArtworkProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-sage-light",
        compact ? "p-2" : "p-5 sm:p-6",
        className,
      )}
    >
      <div className="relative h-full w-full">
        <Image
          src={study.image.src}
          alt={compact ? "" : study.image.alt}
          fill
          priority={priority}
          loading={priority ? undefined : "eager"}
          sizes={sizes}
          className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
