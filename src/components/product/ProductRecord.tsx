import { type CatalogueProduct } from "@/content/catalogue";
import { siteConfig } from "@/config/site";
import type { StorefrontBusinessSettings } from "@/lib/data/storefront";

export function ProductRecord({
  product,
  settings,
}: {
  product: CatalogueProduct;
  settings?: StorefrontBusinessSettings;
}) {
  const hasIngredients = Boolean(
    product.ingredients && product.ingredients.length > 0,
  );
  const hasUsage = Boolean(product.usageInstructions?.trim());
  const phoneDisplay = settings?.phoneDisplay ?? siteConfig.contact.phone.display;
  const phoneHref = settings?.phoneHref ?? siteConfig.contact.phone.href;

  if (!hasIngredients && !hasUsage) {
    return (
      <section
        aria-labelledby="record-heading"
        className="border-y border-forest/10 bg-cream-deep py-8"
      >
        <div className="container-site">
          <div className="rounded-lg border border-forest/12 bg-white p-6">
            <h2
              id="record-heading"
              className="font-display text-xl text-forest-deep"
            >
              Pack &amp; Label Information
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
              Complete ingredients, directions for use, net quantity, and batch
              details are printed on the physical {product.name} pack. Contact{" "}
              <a
                href={phoneHref}
                className="font-medium text-forest underline decoration-gold underline-offset-4"
              >
                {phoneDisplay}
              </a>{" "}
              or reach us via our contact page if you would like current label
              photos before ordering.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="record-heading"
      className="border-y border-forest/10 bg-cream-deep py-section"
    >
      <div className="container-site">
        <h2
          id="record-heading"
          className="text-display-xs text-forest-deep"
        >
          Pack &amp; Label Information
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {hasIngredients ? (
            <div className="rounded-lg border border-forest/12 bg-white p-6">
              <h3 className="font-display text-xl text-forest-deep">
                Ingredients
              </h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink">
                {product.ingredients?.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {hasUsage ? (
            <div className="rounded-lg border border-forest/12 bg-white p-6">
              <h3 className="font-display text-xl text-forest-deep">
                Usage Instructions
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                {product.usageInstructions}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
