import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductHero } from "@/components/product/ProductHero";
import { ProductPager } from "@/components/product/ProductPager";
import { ProductRecord } from "@/components/product/ProductRecord";
import { RelatedStudies } from "@/components/product/RelatedStudies";
import { ChapterCta } from "@/components/ui/ChapterCta";
import {
  catalogueContent,
  formatPrice,
  getAdjacentStudies,
  getStudyBySlug,
} from "@/content/catalogue";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return catalogueContent.studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getStudyBySlug(slug);

  if (!study) {
    return { title: "Record not found" };
  }

  return {
    title: study.seoTitle ?? study.name,
    description:
      study.seoDescription ??
      `${study.name} from Omayurveda Herbals, listed at ${formatPrice(
        study.price,
      )}. View the product and its packaging; contact the team for current label information.`,
    alternates: {
      canonical: `/products/${study.slug}`,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const study = getStudyBySlug(slug);

  if (!study) notFound();

  const { previous, next } = getAdjacentStudies(study);
  const { enquiry } = catalogueContent.detail;

  return (
    <>
      <article aria-labelledby="product-heading">
        <ProductHero study={study} />
        <ProductRecord study={study} />
        <ProductPager previous={previous} next={next} />
      </article>

      <RelatedStudies study={study} />

      <ChapterCta
        id="product-cta-heading"
        eyebrow={enquiry.eyebrow}
        title={
          <>
            {enquiry.titleBefore}{" "}
            <span className="font-accent-italic text-forest">
              {enquiry.titleAccent}
            </span>
            {enquiry.titleAfter}
          </>
        }
        body={enquiry.body}
        primary={{ label: "Contact Us", href: "/contact?enquiry=product" }}
        secondary={{ label: "All Products", href: "/products" }}
        whatsapp={{
          label: enquiry.whatsappLabel,
          context: `the ${study.name} record`,
          productName: study.name,
        }}
      />
    </>
  );
}
