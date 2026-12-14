import { CatalogueCard } from "@/components/catalogue/CatalogueCard";
import {
  catalogueContent,
  getRelatedProducts,
  type CatalogueProduct,
} from "@/content/catalogue";

const { detail } = catalogueContent;

export function RelatedStudies({ product }: { product: CatalogueProduct }) {
  const related = getRelatedProducts(product, 3);

  return (
    <section
      aria-labelledby="related-heading"
      className="bg-cream-light py-section"
    >
      <div className="container-site">
        <div className="max-w-xl">
          <h2
            id="related-heading"
            className="text-display-xs text-forest-deep"
          >
            {detail.relatedTitle}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
            {detail.relatedBody}
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((relatedProduct) => (
            <CatalogueCard key={relatedProduct.id} product={relatedProduct} />
          ))}
        </div>
      </div>
    </section>
  );
}
