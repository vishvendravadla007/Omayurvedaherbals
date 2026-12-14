import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { StudyArtwork } from "@/components/catalogue/StudyArtwork";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Tilt } from "@/components/motion/Tilt";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  formatPrice,
  getCategoryName,
  getStudyBySlug,
  type CatalogueStudy,
} from "@/content/catalogue";
import { homeContent } from "@/content/home";

export function CollectionPreview() {
  const { collection } = homeContent;

  const featured = collection.featuredSlugs
    .map((slug) => getStudyBySlug(slug))
    .filter((study): study is CatalogueStudy => Boolean(study));

  return (
    <section
      aria-labelledby="collection-heading"
      className="relative overflow-hidden border-t border-forest/10 bg-cream-light py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 size-[30rem] rounded-full border border-forest/[0.05]"
      />

      <div className="container-site relative">
        <div className="grid gap-8 border-b border-forest/10 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel index="02">The collection</SectionLabel>
            <h2
              id="collection-heading"
              className="mt-6 max-w-[15ch] text-display-xs text-forest-deep sm:text-display-sm lg:text-[clamp(3.4rem,5vw,5rem)] lg:leading-[0.95]"
            >
              {collection.titleBefore}{" "}
              <span className="font-accent-italic text-gold-dark">
                {collection.titleAccent}
              </span>
              {collection.titleAfter}
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-md text-[0.9375rem] leading-[1.9] text-ink/70">
              {collection.body}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-forest-deep/85">
                Eleven products · Five formats
              </span>
            </div>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-8">
          {featured.map((study) => {
            const href = `/products/${study.slug}`;

            return (
              <StaggerItem key={study.id} className="h-full">
                <article className="group h-full">
                  <Tilt max={3.4}>
                    <Link
                      href={href}
                      className="flex h-full flex-col rounded-[2rem] border border-forest/10 bg-white p-3 shadow-[0_28px_64px_-46px_rgba(36,92,56,0.4)] transition-all duration-500 ease-silk hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_38px_80px_-40px_rgba(36,92,56,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-cream-light sm:p-3.5"
                    >
                      <div className="arch relative aspect-[4/5.05] w-full overflow-hidden">
                        <StudyArtwork
                          study={study}
                          priority
                          sizes="(min-width: 640px) 30vw, 92vw"
                        />

                        <div
                          aria-hidden="true"
                          className="absolute inset-x-4 bottom-4 z-20 flex items-center gap-2.5 border-t border-forest/15 pt-3"
                        >
                          <span className="lime-signal size-1 shrink-0 rounded-full" />
                          <span className="text-[0.4375rem] font-semibold uppercase tracking-[0.17em] text-forest-deep/85">
                            {getCategoryName(study.categoryId)} · {study.format}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 items-start justify-between gap-3 px-2 pb-2 pt-5">
                        <div>
                          <p className="text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                            Ref. {study.reference}
                          </p>
                          <h3 className="mt-1.5 font-display text-xl leading-tight text-forest-deep transition-colors duration-300 group-hover:text-forest">
                            {study.name}
                          </h3>
                          <p className="mt-3 inline-flex items-baseline gap-1.5 rounded-full bg-gold px-3.5 py-1.5 shadow-[0_10px_24px_-12px_rgba(229,184,75,0.7)]">
                            <span className="font-display text-[1.1rem] leading-none text-forest-deep">
                              <span className="sr-only">Price: </span>
                              {formatPrice(study.price)}
                            </span>
                            <span className="text-[0.4375rem] font-semibold uppercase tracking-[0.14em] text-forest-deep">
                              INR
                            </span>
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="mt-1.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest/70 transition-colors duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-cream"
                        >
                          <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                        </span>
                      </div>
                    </Link>
                  </Tilt>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal delay={0.05}>
          <div className="mt-12 flex flex-col gap-5 border-t border-forest/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <ButtonLink
              href={collection.cta.href}
              variant="forest"
              size="md"
            >
              {collection.cta.label}
            </ButtonLink>
            <p className="max-w-sm text-[0.6875rem] leading-relaxed text-ink/65">
              {collection.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
