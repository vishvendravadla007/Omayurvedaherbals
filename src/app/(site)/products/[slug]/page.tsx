import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductHero } from "@/components/product/ProductHero";
import { ProductPager } from "@/components/product/ProductPager";
import { ProductRecord } from "@/components/product/ProductRecord";
import { RelatedStudies } from "@/components/product/RelatedStudies";
import {
  formatPrice,
  getAdjacentProducts,
  getProductBySlug,
} from "@/content/catalogue";
import {
  getStorefrontBusinessSettings,
  getStorefrontCatalogue,
} from "@/lib/data/storefront";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const catalogue = await getStorefrontCatalogue();
  return catalogue.products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const catalogue = await getStorefrontCatalogue();
  const product = getProductBySlug(slug, catalogue.products);

  if (!product) {
    return { title: "Product not found" };
  }

  const description =
    product.seoDescription ??
    `${product.name} from OM AYURVEDA HERBALS, listed at ${formatPrice(
      product.promotionalPrice ?? product.price,
    )}. View product packaging and order via WhatsApp.`;

  return {
    title: product.seoTitle ?? product.name,
    description,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: product.seoTitle ?? product.name,
      description,
      url: `/products/${product.slug}`,
      type: "website",
      images: [
        {
          url: product.cardImage ?? product.image.src,
          width: product.cardImage ? 800 : undefined,
          height: product.cardImage ? 1000 : undefined,
          alt: product.image.alt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [catalogue, settings] = await Promise.all([
    getStorefrontCatalogue(),
    getStorefrontBusinessSettings(),
  ]);
  const product = getProductBySlug(slug, catalogue.products);

  if (!product) notFound();

  const { previous, next } = getAdjacentProducts(product, catalogue.products);

  return (
    <>
      <article aria-labelledby="product-heading">
        <ProductHero
          product={product}
          categories={catalogue.categories}
          settings={settings}
        />
        <ProductRecord product={product} settings={settings} />
        <ProductPager previous={previous} next={next} />
      </article>

      <RelatedStudies
        product={product}
        products={catalogue.products}
        categories={catalogue.categories}
        settings={settings}
      />
    </>
  );
}
