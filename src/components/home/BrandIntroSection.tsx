import Link from "next/link";

import { homeContent } from "@/content/home";
import type { HomepageCmsContent } from "@/lib/data/admin";

export function BrandIntroSection({
  homepage,
}: {
  homepage?: HomepageCmsContent;
}) {
  const { about } = homeContent;
  const eyebrow = homepage?.brandIntroEyebrow || about.eyebrow;
  const title = homepage?.brandIntroTitle || about.title;
  const body = homepage?.brandIntroBody || about.body;

  return (
    <section
      aria-labelledby="brand-intro-heading"
      className="bg-cream-deep py-section"
    >
      <div className="container-site grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            {eyebrow}
          </p>
          <h2
            id="brand-intro-heading"
            className="mt-1.5 max-w-lg text-display-sm text-forest-deep"
          >
            {title}
          </h2>
          <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-ink-muted">
            {body}
          </p>
          <div className="mt-6">
            <Link
              href={about.cta.href}
              className="inline-flex items-center rounded-md border border-forest/30 bg-white px-5 py-2.5 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-cream"
            >
              {about.cta.label}
            </Link>
          </div>
        </div>

        <div className="divide-y divide-forest/12 rounded-lg border border-forest/12 bg-white p-6">
          {about.highlights.map((item) => (
            <div key={item.title} className="py-4 first:pt-0 last:pb-0">
              <h3 className="font-display text-lg font-medium text-forest-deep">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
