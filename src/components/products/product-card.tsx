import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { getCategory } from "@/data/categories";
import { formatPrice } from "@/lib/utils";
import { productEnquiryUrl } from "@/lib/whatsapp";
import type { Product } from "@/types/catalogue";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const category = getCategory(product.category);
  const primaryImage = product.images[0];

  return (
    <article
      data-product-card
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line/70 bg-ivory transition-colors duration-300 hover:border-gold/40"
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative block overflow-hidden bg-sage-light"
        aria-label={`View ${product.name}`}
      >
        <span className="relative block aspect-[4/5] w-full">
          <Image
            src={product.cardImage ?? primaryImage.src}
            alt={primaryImage.alt}
            fill
            priority={priority}
            quality={82}
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest backdrop-blur">
          {category.shortName}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-[1.22rem] font-medium leading-[1.2] tracking-[-0.01em] text-forest-deep">
          <Link
            href={`/products/${product.slug}`}
            className="transition-colors hover:text-forest"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
          {product.tagline}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-[15px] font-bold text-forest-deep">
              {formatPrice(product.price)}{" "}
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                MRP
              </span>
            </p>
            <span className="text-[9.5px] uppercase tracking-[0.08em] text-muted">
              Incl. taxes
            </span>
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-line/70 pt-3">
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center gap-1.5 text-[12px] font-bold text-forest transition-colors hover:text-gold-ink"
            >
              View details
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <a
              href={productEnquiryUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 px-2.5 py-1.5 text-[11px] font-bold text-forest-soft transition-colors hover:border-forest/40 hover:bg-sage-light/70 hover:text-forest"
            >
              <MessageCircle size={13} aria-hidden="true" />
              Enquire
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
