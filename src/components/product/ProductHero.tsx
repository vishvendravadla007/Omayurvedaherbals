import { ChevronRight, Phone } from "lucide-react";
import Link from "next/link";

import { ProductPackshot } from "@/components/product/ProductPackshot";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";
import {
  catalogueContent,
  formatPrice,
  getCategoryName,
  type CatalogueProduct,
} from "@/content/catalogue";

const { detail } = catalogueContent;

export function ProductHero({ product }: { product: CatalogueProduct }) {
  const category = getCategoryName(product.categoryId);
  const formattedPrice = formatPrice(product.price);

  const specs = [
    { label: "Category", value: category },
    { label: "Format", value: product.format },
    { label: "Packaging", value: product.pack },
  ];

  return (
    <section
      aria-labelledby="product-heading"
      className="bg-cream py-8 sm:py-12"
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
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-12">
          <ProductPackshot product={product} />

          <div className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                {category} · {product.format}
              </p>
              <h1
                id="product-heading"
                className="mt-1.5 text-display-sm text-forest-deep"
              >
                {product.name}
              </h1>
            </div>

            <div className="border-y border-forest/12 py-4">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <p className="font-display text-3xl font-semibold text-forest">
                  <span className="sr-only">Price: </span>
                  {formattedPrice}
                </p>
                <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  INR
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                Order directly via WhatsApp or phone for current batch availability and shipping details.
              </p>
            </div>

            <p className="text-[0.9375rem] leading-relaxed text-ink sm:text-base">
              {product.summary}
            </p>

            <dl className="grid grid-cols-3 gap-3">
              {specs.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-forest/10 bg-white px-3.5 py-3"
                >
                  <dt className="text-xs text-ink-muted">{item.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-forest-deep">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <WhatsAppButton
                productName={product.name}
                price={formattedPrice}
                label={detail.whatsappLabel}
                ariaLabel={`${detail.whatsappLabel} for ${product.name}`}
                variant="forest"
                size="lg"
              />
              <ButtonLink
                href={siteConfig.contact.phone.href}
                variant="outline"
                size="lg"
                icon={<Phone className="size-4" />}
              >
                Call {siteConfig.contact.phone.display}
              </ButtonLink>
            </div>

            <p className="text-xs leading-relaxed text-ink-muted">
              Please inspect the printed label on the physical packaging for batch details and consult a qualified practitioner before use if you have a medical condition.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
