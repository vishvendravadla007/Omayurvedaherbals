import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Shared 404 artwork used by both the site route group and the root fallback. */
export function NotFoundContent() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-cream pb-20 pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -right-24 top-0 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.2),transparent_68%)]" />
        <div className="absolute bottom-0 left-1/2 size-[32rem] -translate-x-1/2 rounded-full border border-forest/[0.07]" />
        <div className="absolute -left-32 top-1/3 size-[26rem] rounded-full bg-sage-light/70 blur-3xl" />
      </div>

      <div className="container-site relative">
        <p className="eyebrow text-gold-dark">Page not found</p>
        <p className="mt-8 font-display text-[clamp(6rem,18vw,13rem)] font-light leading-none tracking-[-0.04em] text-forest/25">
          404
        </p>
        <h1 className="mt-2 max-w-xl text-display-xs text-forest-deep">
          This path has grown{" "}
          <span className="font-accent-italic text-gold-dark">quiet.</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70">
          The page you are looking for may have moved, or is still being
          composed. Return to the beginning or explore the collection.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-forest-deep transition-colors hover:text-gold-dark"
          >
            <span className="flex size-9 items-center justify-center rounded-full border border-forest/20 bg-white transition-colors group-hover:border-gold">
              <ArrowLeft
                aria-hidden="true"
                className="size-3.5 transition-transform duration-500 ease-silk group-hover:-translate-x-0.5"
              />
            </span>
            Return home
          </Link>
          <Link
            href="/products"
            className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-forest/75 transition-colors hover:text-gold-dark"
          >
            Our products
          </Link>
        </div>
      </div>
    </section>
  );
}
