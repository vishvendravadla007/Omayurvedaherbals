import { ArrowRight, Check, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { productEnquiryUrl } from "@/lib/whatsapp";

export function Spotlight() {
  const product =
    products.find((item) => item.slug === "ashwagandha-capsules") ?? products[0];

  const points = [
    "Ashwagandha root powder, as listed on the printed label.",
    `${product.packSize} per pack, with the label panel shown in the product gallery.`,
    product.dosage
      ? `Suggested use printed on the pack: ${product.dosage}`
      : "Suggested use is printed on the pack and marked for administrator completion.",
    `${formatPrice(product.price)} MRP, inclusive of all taxes.`,
  ];

  return (
    <section className="border-y border-line/60 bg-cream-deep/45">
      <div className="container grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <Reveal className="relative mx-auto w-full max-w-[400px] lg:mx-0">
          <div
            aria-hidden="true"
            className="absolute -left-3 -top-3 hidden h-full w-full rounded-[2.5rem] border border-forest/15 sm:block"
          />
          <figure className="relative overflow-hidden rounded-[2.5rem] border border-line/70 bg-ivory p-2.5 shadow-soft">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sage-light">
              <Image
                src={product.images[0].src}
                alt={product.images[0].alt}
                fill
                quality={85}
                sizes="(min-width: 1024px) 400px, 88vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 px-3 py-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-label text-gold-ink">
                  Product spotlight
                </p>
                <p className="mt-1 font-display text-[1.1rem] text-forest-deep">
                  {product.name}
                </p>
              </div>
              <p className="text-[12px] font-bold text-forest">
                {formatPrice(product.price)}
              </p>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            From the range
          </p>
          <h2 className="mt-4 max-w-lg font-display text-[2.1rem] font-medium leading-[1.1] tracking-[-0.025em] text-forest-deep sm:text-[2.6rem]">
            {product.name}
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
            {product.shortDescription} The front and back of the pack are shown
            on the product page, alongside the printed specification.
          </p>

          <ul className="mt-7 space-y-3.5">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-[13.5px] leading-relaxed text-forest-soft">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                  <Check size={11} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`/products/${product.slug}`}>
              View product
              <ArrowRight size={15} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={productEnquiryUrl(product)}
              external
              variant="secondary"
              ariaLabel={`Enquire about ${product.name} on WhatsApp`}
            >
              <MessageCircle size={15} aria-hidden="true" />
              Enquire on WhatsApp
            </ButtonLink>
          </div>

          <p className="mt-5 text-[11px] leading-relaxed text-muted">
            Pack information is transcribed from the label. It is not medical
            advice. Consult a qualified practitioner before use.{" "}
            <Link
              href={`/products/${product.slug}`}
              className="font-semibold text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink"
            >
              Review the full specification
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
