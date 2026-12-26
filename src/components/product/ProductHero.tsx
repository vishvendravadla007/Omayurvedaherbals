import { ChevronRight, Phone } from "lucide-react";
import Link from "next/link";

import { ProductAddToCart } from "@/components/cart/ProductAddToCart";
import { ProductPackshot } from "@/components/product/ProductPackshot";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";
import {
  catalogueContent,
  formatPrice,
  getCategoryName,
  type CatalogueCategory,
  type CatalogueProduct,
} from "@/content/catalogue";
import type { StorefrontBusinessSettings } from "@/lib/data/storefront";

const { detail } = catalogueContent;

export function ProductHero({
  product,
  categories,
  settings,
}: {
  product: CatalogueProduct;
  categories?: CatalogueCategory[];
  settings?: StorefrontBusinessSettings;
}) {
  const category =
    product.categoryName ?? getCategoryName(product.categoryId, categories);
  const hasPrice = Number.isFinite(product.price) && product.price > 0;
  const hasPromo =
    hasPrice &&
    typeof product.promotionalPrice === "number" &&
    product.promotionalPrice > 0 &&
    product.promotionalPrice < product.price;
  const effectivePrice = hasPromo ? product.promotionalPrice! : product.price;
  const formattedEffective = hasPrice ? formatPrice(effectivePrice) : "Price on request";
  const formattedRegular = formatPrice(product.price);
  const isOutOfStock = product.availability === "out_of_stock";

  const phoneDisplay = settings?.phoneDisplay ?? siteConfig.contact.phone.display;
  const phoneHref = settings?.phoneHref ?? siteConfig.contact.phone.href;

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
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  {category} · {product.format}
                </p>
                {hasPromo && product.offerBadge ? (
                  <span className="rounded bg-[#355B43] px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-[#F4E7C3]">
                    {product.offerBadge}
                  </span>
                ) : null}
                {isOutOfStock ? (
                  <span className="rounded bg-ink/85 px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-white">
                    Out of Stock
                  </span>
                ) : null}
              </div>
              <h1
                id="product-heading"
                className="mt-1.5 text-display-sm text-forest-deep"
              >
                {product.name}
              </h1>
            </div>

            <div className="border-y border-forest/12 py-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <p className="font-sans text-3xl font-semibold tracking-tight tabular-nums text-forest">
                  <span className="sr-only">Price: </span>
                  {formattedEffective}
                </p>
                {hasPromo ? (
                  <p className="font-sans text-base font-medium text-ink-muted line-through tabular-nums">
                    {formattedRegular}
                  </p>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                {isOutOfStock
                  ? "This formulation is currently out of stock. Contact us by phone for expected restock timing."
                  : hasPrice
                    ? "Order directly via WhatsApp or phone for current batch availability and shipping details."
                    : "Enquire on WhatsApp or call us to confirm the current selling price, batch availability, and shipping details."}
              </p>
            </div>

            <p className="text-[0.9375rem] leading-relaxed text-ink sm:text-base">
              {product.description || product.summary}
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

            {isOutOfStock ? (
              <div className="pt-1">
                <span className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-cream-deep px-6 text-sm font-medium text-ink-muted">
                  Currently Out of Stock
                </span>
              </div>
            ) : hasPrice ? (
              <div className="pt-1">
                <ProductAddToCart slug={product.slug} name={product.name} />
              </div>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {isOutOfStock ? null : (
                <WhatsAppButton
                  productName={product.name}
                  price={hasPrice ? formattedEffective : undefined}
                  whatsappNumber={settings?.whatsappNumber}
                  businessName={settings?.businessName}
                  label={hasPrice ? detail.whatsappLabel : "Enquire on WhatsApp"}
                  ariaLabel={`${hasPrice ? detail.whatsappLabel : "Enquire on WhatsApp"} for ${product.name}`}
                  variant={hasPrice ? "outline" : "whatsapp"}
                  size="lg"
                />
              )}
              <ButtonLink
                href={phoneHref}
                variant="outline"
                size="lg"
                icon={<Phone className="size-4" />}
              >
                Call {phoneDisplay}
              </ButtonLink>
            </div>

            <p className="text-xs leading-relaxed text-ink-muted">
              Please inspect the printed label on the physical packaging for batch
              details and consult a qualified practitioner before use if you have a
              medical condition.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
