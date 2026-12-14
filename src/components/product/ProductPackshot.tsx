"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { getStudyImages, type CatalogueStudy } from "@/content/catalogue";
import { cn } from "@/lib/utils";

type ProductPackshotProps = {
  study: CatalogueStudy;
  priority?: boolean;
};

/**
 * Product photograph gallery with consistent 4:5 staging, thumbnail
 * switching when multiple images exist, and an accessible full-size view.
 */
export function ProductPackshot({
  study,
  priority = true,
}: ProductPackshotProps) {
  const images = getStudyImages(study);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const activeImage = images[selectedIndex] ?? images[0];

  useEffect(() => {
    setSelectedIndex(0);
    setZoomOpen(false);
  }, [study.slug]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomOpen]);

  return (
    <figure className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl border border-forest/12 bg-white p-4 sm:p-6">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-sage-light p-6 sm:p-8">
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 440px, (min-width: 640px) 500px, 92vw"
            className="object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`View larger image of ${study.name}`}
          className="absolute right-7 top-7 inline-flex size-9 items-center justify-center rounded-full border border-forest/15 bg-white/95 text-forest shadow-sm transition-colors hover:border-forest hover:bg-forest hover:text-cream"
        >
          <Maximize2 className="size-4" aria-hidden="true" />
        </button>
      </div>

      {images.length > 1 ? (
        <div
          role="group"
          aria-label="Product gallery thumbnails"
          className="grid grid-cols-4 gap-3 sm:grid-cols-5"
        >
          {images.map((img, index) => {
            const active = index === selectedIndex;
            return (
              <button
                key={`${img.src}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Show image ${index + 1} of ${study.name}`}
                aria-pressed={active}
                className={cn(
                  "relative aspect-square overflow-hidden rounded-xl border bg-sage-light p-2 transition-colors",
                  active
                    ? "border-forest ring-2 ring-forest/20"
                    : "border-forest/15 hover:border-forest/40",
                )}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="96px"
                  className="object-contain p-1"
                />
              </button>
            );
          })}
        </div>
      ) : null}

      <figcaption className="flex items-center justify-between gap-4 text-xs text-ink-muted">
        <span>Original packaging photograph</span>
        <span>Ref. {study.reference}</span>
      </figcaption>

      {zoomOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${study.name} enlarged image`}
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-xl rounded-2xl border border-forest/15 bg-white p-5 shadow-xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="font-display text-lg text-forest-deep">
                {study.name}
              </p>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged image"
                className="inline-flex size-9 items-center justify-center rounded-full border border-forest/15 text-ink hover:border-forest hover:text-forest"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-sage-light p-6">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(min-width: 640px) 540px, 90vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </figure>
  );
}
