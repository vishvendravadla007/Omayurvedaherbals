"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-cream">
      <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-[10px] font-bold uppercase tracking-label text-gold-ink">
          Something went wrong
        </p>
        <h1 className="mt-3 max-w-xl font-display text-[2.4rem] font-medium leading-[1.05] tracking-[-0.03em] text-forest-deep sm:text-[3rem]">
          We could not load this page.
        </h1>
        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
          Please try again. If the problem continues, return to the homepage or
          contact the business directly.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-forest px-6 text-[15px] font-semibold text-cream transition-colors hover:bg-forest-deep"
          >
            <RotateCcw size={16} aria-hidden="true" />
            Try again
          </button>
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
