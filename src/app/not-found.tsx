import { ArrowRight, Leaf } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-cream">
      <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-light text-forest">
          <Leaf size={22} aria-hidden="true" />
        </span>
        <p className="mt-6 text-[10px] font-bold uppercase tracking-label text-gold-ink">
          404 · Not found
        </p>
        <h1 className="mt-3 max-w-xl font-display text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] text-forest-deep sm:text-[3.2rem]">
          This page is not in the pack.
        </h1>
        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
          The page you are looking for may have moved. Browse the product range
          or return to the homepage.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/products">
            View our products
            <ArrowRight size={15} aria-hidden="true" />
          </ButtonLink>
          <Link
            href="/"
            className="inline-flex h-[52px] items-center justify-center rounded-full border border-forest/20 px-6 text-[15px] font-semibold text-forest transition-colors hover:border-forest/50 hover:bg-sage-light/60"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
