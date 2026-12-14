"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { ArrowUpRight } from "lucide-react";

import { catalogueTones } from "@/components/catalogue/tones";
import { Reveal } from "@/components/motion/Reveal";
import {
  formatPrice,
  getCategoryName,
  type CatalogueStudy,
} from "@/content/catalogue";
import { cn } from "@/lib/utils";

const ASPECTS = [
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[5/6]",
  "aspect-[4/5]",
  "aspect-[3/4]",
] as const;

/** Slow, opposing drift per card so the grid feels alive without motion sickness. */
const PARALLAX = [-18, 30, -10] as const;

type GalleryMasonryProps = {
  studies: CatalogueStudy[];
};

/**
 * Masonry gallery of the supplied front-of-pack photography.
 *
 * The masonry itself is CSS multi-column (balanced at every width). GSAP
 * ScrollTrigger adds a gentle scrub parallax inside each revealed card, and is
 * skipped entirely for reduced-motion visitors.
 */
export function GalleryMasonry({ studies }: GalleryMasonryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // GSAP + ScrollTrigger are loaded on demand so the gallery's initial
    // payload stays light; the masonry renders and reads fine without them.
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const cards = Array.from(
          section.querySelectorAll<HTMLElement>("[data-gallery-card]"),
        );

        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { y: 0 },
            {
              y: PARALLAX[index % PARALLAX.length],
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        });
      }, section);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="columns-2 gap-4 sm:gap-5 lg:columns-3 lg:gap-6"
    >
      {studies.map((study, index) => {
        const tone = catalogueTones[study.tone];
        const aspect = ASPECTS[index % ASPECTS.length];

        return (
          <div
            key={study.id}
            className="mb-4 break-inside-avoid sm:mb-5 lg:mb-6"
          >
            <Reveal delay={(index % 3) * 0.06} duration={0.8}>
              <div data-gallery-card>
                <Link
                  href={`/products/${study.slug}`}
                  className="group block overflow-hidden rounded-[1.5rem] border border-forest/10 bg-cream-light shadow-[0_18px_44px_-38px_rgba(4,31,25,0.55)] transition-all duration-500 ease-silk hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_28px_60px_-34px_rgba(4,31,25,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
                >
                  <div
                    className={cn(
                      "relative w-full overflow-hidden",
                      aspect,
                      tone.surface,
                    )}
                  >
                    <Image
                      src={study.image.src}
                      alt={study.image.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 44vw"
                      className="object-contain p-5 pb-9 transition-transform duration-1000 ease-silk group-hover:scale-[1.06] sm:p-6 sm:pb-10"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between border-t border-forest-deep/15 pt-2"
                    >
                      <span className="text-[0.4375rem] font-semibold uppercase tracking-[0.16em] text-forest-deep/80">
                        {getCategoryName(study.categoryId)} · {study.format}
                      </span>
                      <span className="font-display text-sm leading-none text-gold-dark">
                        {formatPrice(study.price)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-5">
                    <div>
                      <p className="text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                        Ref. {study.reference}
                      </p>
                      <h3 className="mt-1 font-display text-lg leading-tight text-forest-deep transition-colors duration-300 group-hover:text-gold-dark">
                        {study.name}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-forest/15 text-forest/70 transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-deep"
                    >
                      <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                    </span>
                  </div>
                </Link>
              </div>
            </Reveal>
          </div>
        );
      })}
    </div>
  );
}
