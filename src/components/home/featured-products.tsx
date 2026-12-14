import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ProductCard } from "@/components/products/product-card";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { products } from "@/data/products";

export function FeaturedProducts() {
  const featured = products.filter((product) => product.featured);

  return (
    <section className="border-t border-line/60 bg-ivory">
      <div className="container py-20 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Selected products"
              title="A closer look at the range"
              description="Pack photographs and printed details for a selection of products. Every price shown is the MRP on the pack."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 text-[13px] font-bold text-forest transition-colors hover:text-gold-ink"
            >
              Shop the full range
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, index) => (
            <Reveal
              key={product.id}
              delay={index * 0.05}
              className="h-full"
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
