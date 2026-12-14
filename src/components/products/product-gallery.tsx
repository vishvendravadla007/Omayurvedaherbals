"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types/catalogue";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  return (
    <div className="mx-auto w-full max-w-[560px] lg:mx-0">
      <figure>
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line/70 bg-sage-light">
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            priority
            quality={85}
            sizes="(min-width: 1024px) 560px, 92vw"
            className="object-cover object-center"
          />
          <figcaption className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-forest backdrop-blur">
            {activeImage.label}
          </figcaption>
        </div>
      </figure>

      {images.length > 1 ? (
        <div
          className="mt-3 grid grid-cols-4 gap-2.5"
          role="group"
          aria-label={`${productName} image gallery`}
        >
          {images.map((image, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${image.label.toLowerCase()} image`}
                aria-pressed={active}
                className="group text-left"
              >
                <span
                  className={cn(
                    "relative block aspect-square overflow-hidden rounded-xl border bg-sage-light transition-all",
                    active
                      ? "border-forest ring-2 ring-forest/15"
                      : "border-line/70 opacity-80 hover:border-forest/40 hover:opacity-100",
                  )}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    quality={70}
                    sizes="130px"
                    className="object-cover object-center"
                  />
                </span>
                <span
                  className={cn(
                    "mt-1.5 block truncate text-center text-[10px] font-semibold",
                    active ? "text-forest" : "text-muted",
                  )}
                >
                  {image.label}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
