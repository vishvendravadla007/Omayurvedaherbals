import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Factory, MessageCircle, Phone, ShieldCheck } from "lucide-react";

import { ProductCard } from "@/components/products/product-card";
import { ProductGallery } from "@/components/products/product-gallery";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/ui/page-hero";
import { PendingNote } from "@/components/ui/pending-note";
import { fullAddress, siteConfig } from "@/config/site";
import { getCategory } from "@/data/categories";
import { getProductBySlug, products } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { productEnquiryUrl } from "@/lib/whatsapp";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      type: "website",
      title: `${product.name} | OM AYURVEDA HERBALS`,
      description: product.shortDescription,
      url: `/products/${product.slug}`,
      images: [
        {
          url: product.images[0].src,
          alt: product.images[0].alt,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategory(product.category);
  const enquiryHref = productEnquiryUrl(product);
  const related = products
    .filter(
      (item) => item.category === product.category && item.slug !== product.slug,
    )
    .slice(0, 3);
  const isExternalUse =
    product.form === "Massage oil" || product.form === "Roll-on";

  return (
    <div className="container py-8 sm:py-10 lg:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Our Products", href: "/products" },
          { label: product.name },
        ]}
      />

      <div className="mt-7 grid gap-10 lg:grid-cols-[minmax(0,1.03fr)_minmax(0,0.97fr)] lg:gap-14">
        <ProductGallery images={product.images} productName={product.name} />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/products?category=${category.slug}`}
              className="rounded-full border border-forest/15 bg-ivory px-3 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest transition-colors hover:border-forest/40"
            >
              {category.name}
            </Link>
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-muted">
              {product.id}
            </span>
          </div>

          <h1 className="mt-4 font-display text-[2.4rem] font-medium leading-[1.05] tracking-[-0.03em] text-forest-deep sm:text-[3rem]">
            {product.name}
          </h1>
          <p className="mt-2.5 text-[13.5px] text-muted">{product.tagline}</p>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-y border-line/70 py-4">
            <p className="font-display text-[2.05rem] font-medium leading-none text-forest-deep">
              {formatPrice(product.price)}
            </p>
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-muted">
              MRP · inclusive of all taxes
            </p>
          </div>

          <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-muted">
            {product.shortDescription}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <ButtonLink
              href={enquiryHref}
              external
              size="lg"
              ariaLabel={`Enquire about ${product.name} on WhatsApp`}
            >
              <MessageCircle size={16} aria-hidden="true" />
              Enquire on WhatsApp
            </ButtonLink>
            <ButtonLink
              href={`tel:${siteConfig.contact.phoneHref}`}
              variant="secondary"
              size="lg"
            >
              <Phone size={15} aria-hidden="true" />
              Call the business
            </ButtonLink>
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-line/70 bg-ivory p-5">
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.13em] text-gold-ink">
                Pack size
              </dt>
              <dd className="mt-1 text-[13px] font-semibold text-forest-deep">
                {product.packSize}
              </dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.13em] text-gold-ink">
                Format
              </dt>
              <dd className="mt-1 text-[13px] font-semibold text-forest-deep">
                {product.form}
              </dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.13em] text-gold-ink">
                Collection
              </dt>
              <dd className="mt-1 text-[13px] font-semibold text-forest-deep">
                {category.name}
              </dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.13em] text-gold-ink">
                MRP
              </dt>
              <dd className="mt-1 text-[13px] font-semibold text-forest-deep">
                {formatPrice(product.price)} incl. taxes
              </dd>
            </div>
          </dl>

          <p className="mt-4 flex items-start gap-2 text-[10.5px] leading-relaxed text-muted">
            <ShieldCheck
              size={14}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-gold-ink"
            />
            Price and pack details are transcribed from the printed pack.
            Confirm current availability and price before purchase.
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-12 border-t border-line/70 pt-12 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 lg:pt-14">
        <div className="space-y-12">
          <section aria-labelledby="about-product">
            <h2
              id="about-product"
              className="font-display text-[1.75rem] font-medium tracking-[-0.02em] text-forest-deep"
            >
              About this product
            </h2>
            <div className="mt-4 space-y-4 text-[14px] leading-relaxed text-muted">
              {product.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="ingredients">
            <h2
              id="ingredients"
              className="font-display text-[1.75rem] font-medium tracking-[-0.02em] text-forest-deep"
            >
              Ingredients
            </h2>
            <p className="mt-2 text-[12px] text-muted">
              As printed on the {product.name} pack. Amounts are shown only
              where legible on the printed panel.
            </p>

            {product.ingredientsPending ? (
              <div className="mt-5">
                <PendingNote title="Ingredients pending">
                  A clear photograph of the printed ingredient panel is not yet
                  available for this product. The administrator will complete
                  this section once the pack panel has been verified. Please
                  refer to the physical pack in the meantime.
                </PendingNote>
              </div>
            ) : product.ingredients.length > 0 ? (
              <>
                <div className="mt-5 overflow-hidden rounded-2xl border border-line/70 bg-ivory">
                  <table className="w-full border-collapse text-left">
                    <caption className="sr-only">
                      Ingredients listed on the {product.name} pack
                    </caption>
                    <thead className="bg-cream-deep/60">
                      <tr>
                        <th
                          scope="col"
                          className="px-4 py-3 text-[9.5px] font-bold uppercase tracking-[0.12em] text-forest-soft"
                        >
                          Ingredient
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 text-right text-[9.5px] font-bold uppercase tracking-[0.12em] text-forest-soft"
                        >
                          As printed
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line/60">
                      {product.ingredients.map((ingredient) => (
                        <tr key={ingredient.name}>
                          <th
                            scope="row"
                            className="px-4 py-3 text-[13px] font-medium text-forest-soft"
                          >
                            {ingredient.name}
                          </th>
                          <td className="px-4 py-3 text-right text-[12px] text-muted">
                            {ingredient.amount ?? "Listed on pack"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {product.ingredientsNote ? (
                  <p className="mt-3 text-[11px] leading-relaxed text-muted">
                    {product.ingredientsNote}
                  </p>
                ) : null}
              </>
            ) : (
              <p className="mt-5 text-[13px] text-muted">
                Ingredient details are not available for this product.
              </p>
            )}
          </section>

          <section aria-labelledby="suggested-use">
            <h2
              id="suggested-use"
              className="font-display text-[1.75rem] font-medium tracking-[-0.02em] text-forest-deep"
            >
              Suggested use
            </h2>

            {product.dosage ? (
              <>
                <p className="mt-4 rounded-2xl border border-line/70 bg-ivory p-5 text-[14px] leading-relaxed text-forest-soft">
                  {product.dosage}
                </p>
                {product.dosageNote ? (
                  <p className="mt-3 text-[11px] leading-relaxed text-muted">
                    {product.dosageNote}
                  </p>
                ) : null}
              </>
            ) : (
              <div className="mt-5">
                <PendingNote title="Suggested use pending">
                  The printed directions are not yet available for this product.
                  The administrator will add the verified pack directions when
                  they are available. Please refer to the physical pack.
                </PendingNote>
              </div>
            )}

            {isExternalUse ? (
              <p className="mt-4 text-[12px] font-semibold text-brick">
                For external use only.
              </p>
            ) : null}

            <p className="mt-4 text-[11px] leading-relaxed text-muted">
              This information is provided for general reference and is not
              medical advice. Always read the physical pack before use.
            </p>
          </section>

          <section aria-labelledby="specifications">
            <h2
              id="specifications"
              className="font-display text-[1.75rem] font-medium tracking-[-0.02em] text-forest-deep"
            >
              Product specifications
            </h2>
            <dl className="mt-5 divide-y divide-line/60 overflow-hidden rounded-2xl border border-line/70 bg-ivory">
              {[
                { label: "Product", value: product.name },
                { label: "Collection", value: category.name },
                { label: "Format", value: product.form },
                { label: "Pack size", value: product.packSize },
                {
                  label: "MRP",
                  value: `${formatPrice(product.price)} inclusive of all taxes`,
                },
                { label: "Marketed by", value: "OM AYURVEDA HERBALS" },
                {
                  label: "Manufacturer",
                  value: siteConfig.manufacturer.name,
                },
                {
                  label: "Manufacturing licence",
                  value: siteConfig.manufacturer.licence,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 px-4 py-3 sm:grid-cols-[190px_1fr] sm:items-baseline sm:gap-6"
                >
                  <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-gold-ink">
                    {row.label}
                  </dt>
                  <dd className="text-[13px] text-forest-soft">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[10.5px] leading-relaxed text-muted">
              Manufacturing details are taken from the printed pack. Product
              images and labels may change between batches.
            </p>
          </section>

          <section aria-labelledby="manufacturer-details">
            <h2
              id="manufacturer-details"
              className="font-display text-[1.75rem] font-medium tracking-[-0.02em] text-forest-deep"
            >
              Manufacturer details
            </h2>
            <div className="mt-5 rounded-2xl border border-line/70 bg-ivory p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-light text-forest">
                  <Factory size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-forest-deep">
                    {siteConfig.manufacturer.name}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">
                    {siteConfig.manufacturer.address}
                  </p>
                  <p className="mt-1 text-[11px] text-muted">
                    Mfg. Lic. {siteConfig.manufacturer.licence}
                  </p>
                </div>
              </div>
              <div className="mt-4 border-t border-line/60 pt-4 text-[12px] leading-relaxed text-muted">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-gold-ink">
                  Marketed by
                </p>
                <p className="mt-1.5 font-semibold text-forest-soft">
                  OM AYURVEDA HERBALS
                </p>
                <p className="mt-0.5">{fullAddress}</p>
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-line/70 bg-ivory p-6">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
              Product enquiry
            </p>
            <h2 className="mt-2 font-display text-[1.55rem] leading-tight text-forest-deep">
              Ask about this pack
            </h2>
            <p className="mt-2 text-[11.5px] leading-relaxed text-muted">
              The prepared WhatsApp message includes the product name and MRP.
              You can add your own question before sending.
            </p>
            <ButtonLink
              href={enquiryHref}
              external
              className="mt-5 w-full"
              ariaLabel={`Enquire about ${product.name} on WhatsApp`}
            >
              <MessageCircle size={15} aria-hidden="true" />
              Enquire on WhatsApp
            </ButtonLink>
            <a
              href={`tel:${siteConfig.contact.phoneHref}`}
              className="mt-3 flex items-center justify-center gap-2 rounded-full border border-forest/20 px-4 py-2.5 text-[12px] font-semibold text-forest transition-colors hover:border-forest/50 hover:bg-sage-light/60"
            >
              <Phone size={14} aria-hidden="true" />
              {siteConfig.contact.phoneDisplay}
            </a>
          </div>

          <div className="mt-4 rounded-2xl border border-line/70 bg-sage-light/40 p-5">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.13em] text-gold-ink">
              Pack note
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-forest-soft">
              Always read the physical pack before use. Product photographs are
              of the packs supplied for this catalogue and may show an earlier
              or later batch. Any claims printed on a pack are not endorsed as
              medical claims by this website.
            </p>
          </div>
        </aside>
      </div>

      {related.length > 0 ? (
        <section
          aria-labelledby="related-products"
          className="mt-16 border-t border-line/70 pt-12 lg:mt-20"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="related-products"
              className="font-display text-[1.8rem] font-medium tracking-[-0.02em] text-forest-deep"
            >
              More in {category.name}
            </h2>
            <Link
              href={`/products?category=${category.slug}`}
              className="text-[12px] font-bold text-forest transition-colors hover:text-gold-ink"
            >
              View the collection
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
