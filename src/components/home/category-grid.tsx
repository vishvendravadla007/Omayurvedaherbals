import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export function CategoryGrid() {
  return (
    <section className="bg-cream">
      <div className="container py-20 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="The collection"
              title="Find the format that fits your routine"
              description="Four collections, from capsule packs and granules to topical oils, syrups, powders and tea."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 text-[13px] font-bold text-forest transition-colors hover:text-gold-ink"
            >
              View all products
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {categories.map((category, index) => {
            const count = products.filter(
              (product) => product.category === category.slug,
            ).length;

            return (
              <Reveal key={category.slug} delay={index * 0.05} className="h-full">
                <Link
                  href={`/products?category=${category.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line/70 bg-ivory transition-colors duration-300 hover:border-gold/45"
                >
                  <div className="relative aspect-square overflow-hidden bg-sage-light">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      quality={82}
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 92vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-cream/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-forest backdrop-blur">
                      {count} {count === 1 ? "product" : "products"}
                    </span>
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-3 p-5">
                    <div>
                      <h3 className="font-display text-[1.28rem] font-medium leading-tight text-forest-deep">
                        {category.name}
                      </h3>
                      <p className="mt-2 hidden text-[12px] leading-relaxed text-muted sm:block">
                        {category.description}
                      </p>
                    </div>
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
