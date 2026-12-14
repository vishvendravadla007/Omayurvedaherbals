import Image from "next/image";

import type { CatalogueStudy } from "@/content/catalogue";
import { cn } from "@/lib/utils";

import { catalogueTones } from "./tones";

type StudyArtworkProps = {
  study: CatalogueStudy;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Tighter crop for small thumbnails. */
  compact?: boolean;
};

/**
 * Supplied front-of-pack photography, cut out and staged on the record's tone.
 * Decorative in cards: the product name and link label carry the same meaning.
 */
export function StudyArtwork({
  study,
  className,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw",
  priority = false,
  compact = false,
}: StudyArtworkProps) {
  const tone = catalogueTones[study.tone];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        tone.surface,
        className,
      )}
    >
      <div
        className={cn(
          "absolute left-1/2 top-[7%] size-[70%] -translate-x-1/2 rounded-full border",
          tone.ring,
          compact && "hidden",
        )}
      />
      <div
        className={cn(
          "absolute left-1/2 top-[12%] size-[56%] -translate-x-1/2 rounded-full",
          tone.glow,
          compact && "top-[20%] size-[64%]",
        )}
      />
      <div
        className={cn(
          "absolute left-1/2 top-[14%] size-[48%] -translate-x-1/2 rounded-full border",
          tone.ring,
          compact && "hidden",
        )}
      />

      {!compact ? (
        <span
          className={cn(
            "absolute right-[9%] top-[10%] font-display text-[4.75rem] leading-none tracking-[-0.05em]",
            "text-forest/[0.07]",
          )}
        >
          {study.reference}
        </span>
      ) : null}

      <div
        className={cn(
          "absolute z-10",
          compact
            ? "inset-x-[3%] bottom-[4%] top-[4%]"
            : "inset-x-[7%] bottom-[15%] top-[8%]",
        )}
      >
        <Image
          src={study.image.src}
          alt=""
          fill
          priority={priority}
          sizes={sizes}
          className={cn(
            "object-contain object-bottom transition-transform duration-1000 ease-silk group-hover:scale-[1.06]",
            tone.shadow,
          )}
        />
      </div>

      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t",
          compact ? "h-10" : "h-28",
          tone.bottomFade,
        )}
      />
      <div className="grain-overlay absolute inset-0 opacity-[0.06] mix-blend-soft-light" />
    </div>
  );
}
