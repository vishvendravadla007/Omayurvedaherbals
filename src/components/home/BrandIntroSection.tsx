import Link from "next/link";

import { VisionMissionValues } from "@/components/about/VisionMissionValues";
import { SectionLabel } from "@/components/ui/SectionLabel";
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
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel align="center">{eyebrow}</SectionLabel>
          <h2
            id="brand-intro-heading"
            className="mt-1.5 text-display-sm text-forest-deep"
          >
            {title}
          </h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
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

        <VisionMissionValues className="mt-10" />
      </div>
    </section>
  );
}
