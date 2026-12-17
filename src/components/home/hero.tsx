import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function Hero() {
  return (
    <section className="relative">
      <div className="container grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 lg:py-20 xl:py-24">
        <Reveal className="max-w-xl">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            Ayurvedic wellness · Nizamabad
          </p>

          <h1 className="mt-6 font-display text-[2.7rem] font-medium leading-[1.03] tracking-[-0.03em] text-forest-deep sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.35rem]">
            Discover the Essence of Ayurveda
          </h1>

          <p className="mt-6 max-w-lg text-[16px] leading-[1.75] text-muted sm:text-[17px]">
            Explore Ayurvedic products inspired by traditional wellness
            practices and thoughtfully presented for your everyday lifestyle.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/products" size="lg">
              Explore Products
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Contact Us
            </ButtonLink>
          </div>

          <div className="mt-10 border-t border-line/80 pt-6">
            <p className="text-[12px] font-semibold text-forest-soft">
              11 products across 7 formats
            </p>
            <p className="mt-2 flex items-start gap-2 text-[11.5px] leading-relaxed text-muted">
              <ShieldCheck
                size={14}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-gold-ink"
              />
              Manufactured by Ayur Gen Herbals, Hyderabad · Mfg. Lic.
              T-1962/AYUR
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative mx-auto w-full max-w-[420px] lg:mr-0">
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 hidden h-full w-full rounded-[2.7rem] border border-gold/30 sm:block"
          />
          <figure className="relative overflow-hidden rounded-[2.7rem] border border-line/70 bg-ivory p-2.5 shadow-soft">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.15rem] bg-sage-light">
              <Image
                src="/images/products/ashwagandha/original-enhanced-4x5.webp"
                alt="Ashwagandha Capsules pack from OM Ayurveda Herbals, photographed on a grass surface"
                fill
                priority
                quality={85}
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 px-3 py-3.5">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-label text-gold-ink">
                  Featured pack
                </p>
                <p className="mt-1 font-display text-[1.15rem] leading-none text-forest-deep">
                  Ashwagandha Capsules
                </p>
                <p className="mt-1.5 text-[10.5px] text-muted">
                  60 capsules · MRP ₹999
                </p>
              </div>
              <Link
                href="/products/ashwagandha-capsules"
                aria-label="View Ashwagandha Capsules"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
              >
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
