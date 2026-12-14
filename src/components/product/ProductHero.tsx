import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { ProductPackshot } from "@/components/product/ProductPackshot";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  catalogueContent,
  formatPrice,
  getCategoryName,
  type CatalogueStudy,
} from "@/content/catalogue";

const { detail } = catalogueContent;

export function ProductHero({ study }: { study: CatalogueStudy }) {
  const category = getCategoryName(study.categoryId);

  const specs = [
    { label: "Category", value: category },
    { label: "Format", value: study.format },
    { label: "Packaging", value: study.pack },
    { label: "Reference", value: `Ref. ${study.reference}` },
  ];

  return (
    <section
      aria-labelledby="product-heading"
      className="bg-cream py-8 sm:py-12 lg:py-16"
    >
      <div className="container-site">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-forest">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" strokeWidth={1.75} />
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors hover:text-forest"
              >
                {detail.breadcrumb}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" strokeWidth={1.75} />
            </li>
            <li aria-current="page" className="font-medium text-forest-deep">
              {study.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
          <ProductPackshot study={study} />

          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-label text-gold-dark">
                {category} · {study.format}
              </p>
              <h1
                id="product-heading"
                className="mt-2 text-display-sm text-forest-deep"
              >
                {study.name}
              </h1>
            </div>

            <div className="border-y border-forest/12 py-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <p className="font-display text-3xl font-medium text-forest">
                  <span className="sr-only">Price: </span>
                  {formatPrice(study.price)}
                </p>
                <span className="text-xs font-medium uppercase tracking-label text-ink-muted">
                  INR · Price as supplied
                </span>
              </div>
              <p className="mt-1.5 text-xs text-ink-muted">
                Pack size, applicable taxes, and shipping details are confirmed upon enquiry.
              </p>
            </div>

            <p className="text-[0.9375rem] leading-relaxed text-ink sm:text-base">
              {study.summary}
            </p>

            <dl className="grid grid-cols-2 gap-3 sm:max-w-lg">
              {specs.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-forest/10 bg-white px-4 py-3"
                >
                  <dt className="text-xs font-medium text-ink-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-forest-deep">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <WhatsAppButton
                productName={study.name}
                label={detail.enquiry.whatsappLabel}
                ariaLabel={`${detail.enquiry.whatsappLabel} about ${study.name}`}
                variant="forest"
                size="lg"
              />
              <ButtonLink
                href="/contact?enquiry=product"
                variant="outline"
                size="lg"
              >
                Ask a Question
              </ButtonLink>
            </div>

            <p className="text-xs leading-relaxed text-ink-muted">
              {detail.statusNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
