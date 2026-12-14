import Link from "next/link";

import { SectionLabel } from "@/components/ui/SectionLabel";

type ChapterShellProps = {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  chapter: string;
  phase: string;
  children?: React.ReactNode;
  backLink?: { label: string; href: string };
};

export function ChapterShell({
  eyebrow,
  title,
  description,
  phase,
  children,
  backLink = { label: "Back to home", href: "/" },
}: ChapterShellProps) {
  return (
    <>
      <section className="border-b border-forest/10 bg-cream-deep py-12 sm:py-16">
        <div className="container-site">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h1 className="mt-3 max-w-2xl text-display-md text-forest-deep">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-ink-muted sm:text-base">
            {description}
          </p>
          <p className="mt-5 inline-flex rounded-full border border-forest/15 bg-white px-4 py-1.5 text-xs font-medium text-forest">
            {phase}
          </p>
        </div>
      </section>

      <section className="bg-cream py-section">
        <div className="container-site">
          <div className="max-w-2xl rounded-2xl border border-forest/12 bg-white p-6 sm:p-8">
            {children ?? (
              <p className="text-sm leading-relaxed text-ink-muted">
                This section is being prepared. Explore the collection for
                product details and original packaging photography.
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-forest/10 pt-5 text-xs font-semibold uppercase tracking-label">
              <Link href={backLink.href} className="text-forest hover:text-forest-deep">
                {backLink.label}
              </Link>
              <Link href="/products" className="text-ink-muted hover:text-forest">
                Explore Products
              </Link>
              <Link href="/contact" className="text-ink-muted hover:text-forest">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
