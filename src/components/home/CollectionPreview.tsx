import { CatalogueCard } from "@/components/catalogue/CatalogueCard";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getStudyBySlug, type CatalogueStudy } from "@/content/catalogue";
import { homeContent } from "@/content/home";

export function CollectionPreview() {
  const { collection } = homeContent;

  const featured = collection.featuredSlugs
    .map((slug) => getStudyBySlug(slug))
    .filter((study): study is CatalogueStudy => Boolean(study));

  return (
    <section
      aria-labelledby="collection-heading"
      className="border-y border-forest/10 bg-cream-light py-section"
    >
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <SectionLabel>{collection.eyebrow}</SectionLabel>
              <h2
                id="collection-heading"
                className="mt-3 text-display-sm text-forest-deep"
              >
                {collection.title}
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
                {collection.body}
              </p>
            </div>

            <ButtonLink
              href={collection.cta.href}
              variant="outline"
              size="md"
              showArrow
              className="w-fit shrink-0"
            >
              {collection.cta.label}
            </ButtonLink>
          </div>
        </Reveal>

        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((study, index) => (
            <StaggerItem key={study.id} className="h-full">
              <CatalogueCard study={study} priority={index < 2} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
