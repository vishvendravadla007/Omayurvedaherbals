import { ButtonLink } from "@/components/ui/Button";

export function NotFoundContent() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="container-site">
        <div className="max-w-lg rounded-2xl border border-forest/12 bg-white p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-label text-gold-dark">
            404 · Page not found
          </p>
          <h1 className="mt-3 text-display-sm text-forest-deep">
            This page could not be found.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            The page you are looking for may have moved or is no longer
            available. Return to the homepage or browse our products.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="forest" size="md">
              Return Home
            </ButtonLink>
            <ButtonLink href="/products" variant="outline" size="md">
              View Products
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
