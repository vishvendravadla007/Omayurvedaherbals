import { type CatalogueStudy } from "@/content/catalogue";

export function ProductRecord({ study }: { study: CatalogueStudy }) {
  const hasIngredients = Boolean(study.ingredients && study.ingredients.length > 0);
  const hasUsage = Boolean(study.usageInstructions?.trim());

  return (
    <section
      aria-labelledby="record-heading"
      className="border-y border-forest/10 bg-cream-deep py-section"
    >
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-label text-gold-dark">
            Product Information
          </p>
          <h2
            id="record-heading"
            className="mt-2 text-display-xs text-forest-deep"
          >
            Label &amp; Pack Details
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            We publish only verified product information. Please refer to the physical pack or contact our team for current batch and label details.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-forest/12 bg-white p-6">
            <h3 className="font-display text-xl text-forest-deep">
              Ingredients
            </h3>
            {hasIngredients ? (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
                {study.ingredients?.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Verified ingredient details for {study.name} are being confirmed. Please enquire via WhatsApp or the contact page for the current pack label.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-forest/12 bg-white p-6">
            <h3 className="font-display text-xl text-forest-deep">
              Usage Instructions
            </h3>
            {hasUsage ? (
              <p className="mt-3 text-sm leading-relaxed text-ink">
                {study.usageInstructions}
              </p>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Directions for use are printed on the physical packaging and are being confirmed before website publication. Consult a qualified practitioner if needed.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
