import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductHero } from "@/components/product/ProductHero";
import { ProductPager } from "@/components/product/ProductPager";
import { ProductRecord } from "@/components/product/ProductRecord";
import { RelatedStudies } from "@/components/product/RelatedStudies";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import {
  getAdjacentProducts,
  getProductBySlug,
} from "@/content/catalogue";
import {
  getStorefrontBusinessSettings,
  getStorefrontCatalogue,
} from "@/lib/data/storefront";
import {
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
  cleanProductMetaDescription,
} from "@/lib/seo";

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

  const description = cleanProductMetaDescription(product, siteConfig.name);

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
      locale: "en",
      siteName: siteConfig.name,
      images: [
        {
          url: product.cardImage ?? product.image.src,
          width: product.cardImage ? 800 : undefined,
          height: product.cardImage ? 1000 : undefined,
          alt: product.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.seoTitle ?? product.name} | ${siteConfig.name}`,
      description,
      images: [product.cardImage ?? product.image.src],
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
  const businessInfo = {
    businessName: settings.businessName,
    url: siteConfig.url,
  };
  const productUrl = `${siteConfig.url}/products/${product.slug}`;

  return (
    <>
      <JsonLd data={buildProductJsonLd(product, businessInfo)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", url: siteConfig.url },
          { name: "Products", url: `${siteConfig.url}/products` },
          { name: product.name, url: productUrl },
        ])}
      />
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
      />
    </>
  );
}
