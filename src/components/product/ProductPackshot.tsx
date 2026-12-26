"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { getProductImages, type CatalogueProduct } from "@/content/catalogue";
import { cn } from "@/lib/utils";

type ProductPackshotProps = {
  product: CatalogueProduct;
  priority?: boolean;
};

/**
 * Product photograph gallery with consistent 4:5 framing, thumbnail
 * switching when multiple images exist, and click-to-enlarge view.
 */
export function ProductPackshot({
  product,
  priority = true,
}: ProductPackshotProps) {
  const images = getProductImages(product);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const activeImage = images[selectedIndex] ?? images[0];
  // Enhanced product photography fills the 4:5 frame edge to edge; transparent
  // cut-outs and CMS-managed images keep the padded contain presentation.
  const isPhotoGallery = images.every((image) => image.fit === "cover");

  useEffect(() => {
    setSelectedIndex(0);
    setZoomOpen(false);
  }, [product.slug]);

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
      <div className="relative overflow-hidden rounded-lg border border-forest/12 bg-white p-4 sm:p-5">
        <div
          className={cn(
            "relative aspect-[4/5] w-full overflow-hidden rounded-md bg-sage-light",
            !isPhotoGallery && "p-6 sm:p-8",
          )}
        >
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            quality={95}
            priority={priority}
            sizes="(min-width: 1024px) 520px, (min-width: 640px) 560px, 95vw"
            className={isPhotoGallery ? "object-cover" : "object-contain"}
          />
        </div>

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`View larger image of ${product.name}`}
          className="absolute right-6 top-6 inline-flex size-9 items-center justify-center rounded-md border border-forest/15 bg-white/95 text-forest shadow-sm transition-colors hover:border-forest hover:bg-forest hover:text-cream"
        >
          <Maximize2 className="size-4" aria-hidden="true" />
        </button>
      </div>

      {images.length > 1 ? (
        <div
          role="group"
          aria-label="Product gallery thumbnails"
          className="grid grid-cols-4 gap-2.5 sm:grid-cols-5"
        >
          {images.map((img, index) => {
            const active = index === selectedIndex;
            return (
              <button
                key={`${img.src}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Show image ${index + 1} of ${product.name}`}
                aria-pressed={active}
                className={cn(
                  "relative overflow-hidden rounded-md border bg-sage-light transition-colors",
                  isPhotoGallery ? "aspect-[4/5]" : "aspect-square p-1.5",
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
                  className={isPhotoGallery ? "object-cover" : "object-contain p-1"}
                />
              </button>
            );
          })}
        </div>
      ) : null}

      <figcaption className="text-xs text-ink-muted">
        Original OM AYURVEDA HERBALS packaging photograph
      </figcaption>

      {zoomOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} enlarged image`}
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-xl rounded-lg border border-forest/15 bg-white p-5 shadow-xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="font-display text-lg text-forest-deep">
                {product.name}
              </p>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged image"
                className="inline-flex size-9 items-center justify-center rounded-md border border-forest/15 text-ink hover:border-forest hover:text-forest"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div
              className={cn(
                "relative aspect-[4/5] w-full overflow-hidden rounded-md bg-sage-light",
                !isPhotoGallery && "p-6",
              )}
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                quality={95}
                sizes="(min-width: 640px) 640px, 95vw"
                className={isPhotoGallery ? "object-cover" : "object-contain"}
              />
            </div>
          </div>
        </div>
      ) : null}
    </figure>
  );
}
