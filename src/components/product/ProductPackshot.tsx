import Image from "next/image";

import { LeafGlyph } from "@/components/brand/Botanical";
import { catalogueTones } from "@/components/catalogue/tones";
import { Tilt } from "@/components/motion/Tilt";
import { catalogueContent, type CatalogueStudy } from "@/content/catalogue";
import { cn } from "@/lib/utils";

const { packshot } = catalogueContent.detail;

type ProductPackshotProps = {
  study: CatalogueStudy;
  priority?: boolean;
};

/**
 * The supplied front-of-pack photograph, staged in the same arch language as
 * the rest of the house. No label or packaging detail is recreated.
 */
export function ProductPackshot({
  study,
  priority = true,
}: ProductPackshotProps) {
  const tone = catalogueTones[study.tone];

  return (
    <figure className="relative">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <p className="flex items-center gap-2 text-[0.5rem] font-semibold uppercase tracking-[0.22em] text-gold-dark">
            <span className="lime-signal size-1 shrink-0 rounded-full" />
            {packshot.title}
          </p>
          <p className="mt-1.5 font-display text-xl leading-none text-forest-deep">
            {packshot.label}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-forest/15 bg-cream-light px-3 py-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.12em] text-forest-deep/80">
            {packshot.badge}
          </span>
          <span className="rounded-full border border-forest/15 bg-cream-light px-3 py-1.5 font-mono text-[0.5rem] tracking-[0.08em] text-ink/65">
            Ref. {study.reference}
          </span>
        </div>
      </div>

      <Tilt max={3.2} className="relative">
        <div
          aria-hidden="true"
          className="arch pointer-events-none absolute -inset-x-5 -top-5 bottom-5 border border-gold/25"
        />

        <div
          className={cn(
            "arch relative aspect-[4/5.05] overflow-hidden border border-forest/10 shadow-lux",
            tone.surface,
          )}
        >
          <div
            aria-hidden="true"
            className={cn(
              "absolute left-1/2 top-[7%] size-[70%] -translate-x-1/2 rounded-full border",
              tone.ring,
            )}
          />
          <div
            aria-hidden="true"
            className={cn(
              "absolute left-1/2 top-[12%] size-[56%] -translate-x-1/2 rounded-full",
              tone.glow,
            )}
          />
          <div
            aria-hidden="true"
            className={cn(
              "absolute left-1/2 top-[14%] size-[48%] -translate-x-1/2 rounded-full border",
              tone.ring,
            )}
          />

          <div className="absolute inset-x-[7%] bottom-[16%] top-[8%] z-10">
            <Image
              src={study.image.src}
              alt={study.image.alt}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 44vw, 92vw"
              className={cn("object-contain object-bottom", tone.shadow)}
            />
          </div>

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t",
              tone.bottomFade,
            )}
          />

          <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20">
            <div
              className={cn(
                "flex items-center gap-3 border-t pt-4",
                tone.captionBorder,
              )}
            >
              <LeafGlyph
                className={cn(
                  "size-4 shrink-0",
                  "text-gold-dark",
                )}
              />
              <p
                className={cn(
                  "text-[0.5rem] font-semibold uppercase leading-relaxed tracking-[0.18em]",
                  tone.captionText,
                )}
              >
                {packshot.caption}
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="grain-overlay pointer-events-none absolute inset-0 z-20 opacity-[0.07] mix-blend-soft-light"
          />
        </div>
      </Tilt>

      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
        <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
          {packshot.note}
        </span>
        <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
          {packshot.imageNote}
        </span>
      </figcaption>
    </figure>
  );
}
