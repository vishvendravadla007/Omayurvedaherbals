import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { StudyArtwork } from "@/components/catalogue/StudyArtwork";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  catalogueContent,
  getCategoryName,
  getRelatedStudies,
  type CatalogueStudy,
} from "@/content/catalogue";

const { detail } = catalogueContent;

export function RelatedStudies({ study }: { study: CatalogueStudy }) {
  const related = getRelatedStudies(study);

  return (
    <section
      aria-labelledby="related-heading"
      className="relative overflow-hidden bg-white py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-48 top-0 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.16),transparent_65%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-forest/15 to-transparent" />
      </div>

      <div className="container-site relative">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel index="02">
              {detail.related.eyebrow}
            </SectionLabel>
            <h2
              id="related-heading"
              className="mt-6 max-w-[12ch] text-display-xs text-forest-deep sm:text-display-sm"
            >
              {detail.related.titleBefore}{" "}
              <span className="font-accent-italic text-gold-dark">
                {detail.related.titleAccent}
              </span>
              {detail.related.titleAfter}
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-md text-sm leading-relaxed text-ink/70">
              {detail.related.body}
            </p>
          </Reveal>
        </div>

        <div className="mt-10 border-t border-forest/10 sm:mt-12">
          {related.map((relatedStudy, index) => (
            <Reveal key={relatedStudy.id} delay={index * 0.05}>
              <Link
                href={`/products/${relatedStudy.slug}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-forest/10 py-5 transition-colors duration-300 hover:bg-cream/60 sm:gap-6 sm:py-6"
              >
                <div className="arch relative block size-16 shrink-0 overflow-hidden border border-forest/10 sm:size-20">
                  <StudyArtwork study={relatedStudy} sizes="80px" compact />
                </div>

                <div className="min-w-0">
                  <span className="block text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-gold-dark/85">
                    {getCategoryName(relatedStudy.categoryId)} ·{" "}
                    {relatedStudy.format} · Ref. {relatedStudy.reference}
                  </span>
                  <span className="mt-1.5 block font-display text-2xl leading-tight text-forest-deep transition-colors duration-300 group-hover:text-forest sm:text-[1.7rem]">
                    {relatedStudy.name}
                  </span>
                  <span className="mt-1 hidden text-[0.75rem] leading-relaxed text-ink/65 sm:block">
                    {relatedStudy.summary}
                  </span>
                </div>

                <span className="flex size-10 items-center justify-center rounded-full border border-forest/20 text-forest/70 transition-colors duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
