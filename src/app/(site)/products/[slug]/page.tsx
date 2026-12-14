import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductHero } from "@/components/product/ProductHero";
import { ProductPager } from "@/components/product/ProductPager";
import { ProductRecord } from "@/components/product/ProductRecord";
import { RelatedStudies } from "@/components/product/RelatedStudies";
import {
  catalogueContent,
  formatPrice,
  getAdjacentProducts,
  getProductBySlug,
} from "@/content/catalogue";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return catalogueContent.products.map((product) => ({ slug: product.slug }));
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
    title: product.seoTitle ?? product.name,
    description:
      product.seoDescription ??
      `${product.name} from OM AYURVEDA HERBALS, listed at ${formatPrice(
        product.price,
      )}. View product packaging and order via WhatsApp.`,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const { previous, next } = getAdjacentProducts(product);

  return (
    <>
      <article aria-labelledby="product-heading">
        <ProductHero product={product} />
        <ProductRecord product={product} />
        <ProductPager previous={previous} next={next} />
      </article>

      <RelatedStudies product={product} />
    </>
  );
}
