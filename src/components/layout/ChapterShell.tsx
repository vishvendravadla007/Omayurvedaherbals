import Link from "next/link";

import { BotanicalBranch, LeafGlyph } from "@/components/brand/Botanical";

type ChapterShellProps = {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  chapter: string;
  phase: string;
  children?: React.ReactNode;
  backLink?: { label: string; href: string };
};

/**
 * Shared, polished placeholder used for chapters not yet built. Each stub is
 * intentionally honest about its status while still making navigation and the
 * design system fully testable in Phase 1.
 */
export function ChapterShell({
  eyebrow,
  title,
  description,
  chapter,
  phase,
  children,
  backLink = { label: "Back to home", href: "/" },
}: ChapterShellProps) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-cream pb-20 pt-36 sm:pb-24 sm:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -right-32 -top-24 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.2),transparent_68%)]" />
          <div className="absolute -bottom-40 -left-24 size-[30rem] rounded-full border border-forest/[0.06]" />
          <div className="absolute -left-16 top-20 size-[26rem] rounded-full bg-sage-light/70 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />

          <div className="arch absolute right-0 top-28 hidden h-[25rem] w-[18rem] overflow-hidden border border-forest/10 bg-[linear-gradient(155deg,#f8fbf3_0%,#e9f2e1_52%,#d9e8cf_100%)] xl:block">
            <div className="absolute left-1/2 top-[9%] size-[62%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_44%_38%,rgba(229,184,75,0.35),rgba(229,184,75,0.08)_54%,transparent_72%)]" />
            <BotanicalBranch
              className="absolute bottom-[6%] left-1/2 h-[76%] w-[62%] -translate-x-1/2 text-forest/70"
              strokeWidth={1.1}
            />
            <div className="absolute inset-x-6 bottom-5 flex items-center gap-2.5 border-t border-forest/15 pt-3.5">
              <LeafGlyph className="size-3.5 shrink-0 text-gold-dark" />
              <span className="text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-forest-deep/70">
                A botanical study in form
              </span>
            </div>
          </div>
        </div>

        <div className="container-site relative">
          <div className="flex items-center gap-3 text-[0.5625rem] font-semibold uppercase tracking-[0.24em] text-forest/75">
            <span className="text-gold-dark">{chapter}</span>
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="mt-8 max-w-4xl text-display-sm text-forest-deep sm:text-display-md">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
            {description}
          </p>

          <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-forest/15 bg-white px-4 py-2.5 text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-forest/75 shadow-[0_12px_30px_-26px_rgba(36,92,56,0.5)]">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold/60 opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-forest" />
            </span>
            {phase}
          </div>
        </div>
      </section>

      <section className="bg-cream-deep py-section">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow text-forest/65">A note on this chapter</p>
            <h2 className="mt-4 max-w-xs text-display-xs text-forest-deep">
              More is being{" "}
              <span className="font-accent-italic text-gold-dark">prepared</span>.
            </h2>
          </div>

          <div className="rounded-[2rem] border border-forest/10 bg-white p-7 shadow-[0_24px_70px_-54px_rgba(36,92,56,0.4)] sm:p-10">
            {children ?? (
              <p className="max-w-xl text-[0.9375rem] leading-[1.85] text-ink/70">
                This chapter is still being prepared. Explore the collection
                for product details and front-of-pack photography.
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-forest/10 pt-6">
              <Link
                href={backLink.href}
                className="group inline-flex items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-forest transition-colors hover:text-gold-dark"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-5 bg-gold transition-all duration-500 ease-silk group-hover:w-8"
                />
                {backLink.label}
              </Link>
              <Link
                href="/contact"
                className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink/65 transition-colors hover:text-forest"
              >
                Contact the team
              </Link>
              <Link
                href="/products"
                className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink/65 transition-colors hover:text-forest"
              >
                Explore the collection
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
