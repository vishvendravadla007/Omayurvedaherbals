import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { ProductPackshot } from "@/components/product/ProductPackshot";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  catalogueContent,
  formatPrice,
  getCategoryName,
  type CatalogueStudy,
} from "@/content/catalogue";
import { cn } from "@/lib/utils";

const { detail } = catalogueContent;

export function ProductHero({ study }: { study: CatalogueStudy }) {
  const category = getCategoryName(study.categoryId);
  const longName = study.name.length > 30;

  const meta = [
    { label: "Category", value: category },
    { label: "Format", value: study.format },
    { label: "Pack", value: study.pack },
    { label: "Reference", value: `Ref. ${study.reference}` },
  ];

  return (
    <section
      aria-labelledby="product-heading"
      className="relative isolate overflow-hidden bg-cream pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-52 top-10 size-[42rem] rounded-full border border-forest/[0.05]" />
        <div className="absolute -right-36 top-24 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(217,182,111,0.09),transparent_68%)]" />
        <div className="absolute inset-x-0 top-0 hidden h-full max-w-site justify-center border-x border-forest/[0.04] lg:flex" />
      </div>

      <div className="container-site relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
            <li>
              <Link
                href="/"
                className="transition-colors duration-300 hover:text-forest"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight
                className="size-3 text-ink/30"
                strokeWidth={1.5}
              />
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors duration-300 hover:text-forest"
              >
                {detail.breadcrumb}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight
                className="size-3 text-ink/30"
                strokeWidth={1.5}
              />
            </li>
            <li aria-current="page" className="text-ink/75">
              {study.name}
            </li>
          </ol>
        </nav>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 xl:gap-20">
          <Reveal y={30} className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-5 top-24 hidden font-display text-[9rem] leading-none tracking-[-0.06em] text-forest/[0.045] sm:block"
            >
              {study.reference}
            </span>
            <ProductPackshot study={study} />
          </Reveal>

          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  <span className="lime-signal size-1 rounded-full" aria-hidden="true" />
                  {detail.badge}
                </span>
                <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
                  {category}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1
                id="product-heading"
                className={cn(
                  "mt-6 text-forest-deep",
                  longName
                    ? "max-w-[16ch] text-display-xs sm:text-display-sm"
                    : "max-w-[12ch] text-display-sm sm:text-display-md",
                )}
              >
                {study.name}
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                <p className="font-display text-[3rem] leading-none tracking-[-0.02em] text-gold-dark">
                  <span className="sr-only">Price: </span>
                  {formatPrice(study.price)}
                </p>
                <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
                  Price as supplied
                </p>
              </div>
              <p className="mt-2.5 max-w-md text-[0.625rem] leading-relaxed text-ink/65">
                Pack size, taxes and shipping will be confirmed by the team.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 max-w-lg text-[0.9375rem] leading-[1.9] text-ink/70">
                {study.summary}
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <dl className="mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-2xl border border-forest/10 bg-forest/10 sm:max-w-lg">
                {meta.map((item) => (
                  <div
                    key={item.label}
                    className="bg-cream-light px-4 py-3.5"
                  >
                    <dt className="text-[0.4375rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-[0.75rem] font-medium leading-snug text-forest-deep">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <WhatsAppButton
                  productName={study.name}
                  label={detail.enquiry.whatsappLabel}
                  ariaLabel={`${detail.enquiry.whatsappLabel} about ${study.name}`}
                  variant="forest"
                  size="lg"
                />
                <ButtonLink
                  href="/products#catalogue-heading"
                  variant="outline"
                  size="lg"
                >
                  Back to catalogue
                </ButtonLink>
              </div>

              <p className="mt-5 max-w-md text-[0.625rem] leading-relaxed text-ink/65">
                {detail.statusNote}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
