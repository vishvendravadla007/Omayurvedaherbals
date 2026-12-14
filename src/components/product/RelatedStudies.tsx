import { CatalogueCard } from "@/components/catalogue/CatalogueCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  catalogueContent,
  getRelatedStudies,
  type CatalogueStudy,
} from "@/content/catalogue";

const { detail } = catalogueContent;

export function RelatedStudies({ study }: { study: CatalogueStudy }) {
  const related = getRelatedStudies(study, 3);

  return (
    <section
      aria-labelledby="related-heading"
      className="bg-cream-light py-section"
    >
      <div className="container-site">
        <div className="max-w-xl">
          <SectionLabel>{detail.related.eyebrow}</SectionLabel>
          <h2
            id="related-heading"
            className="mt-3 text-display-xs text-forest-deep"
          >
            More from the collection
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {detail.related.body}
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((relatedStudy) => (
            <CatalogueCard key={relatedStudy.id} study={relatedStudy} />
          ))}
        </div>
      </div>
    </section>
  );
}
