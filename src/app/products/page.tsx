import type { Metadata } from "next";

import { CatalogueBrowser } from "@/components/products/catalogue-browser";
import { PageHero } from "@/components/ui/page-hero";
import { isCategorySlug } from "@/data/categories";
import { products } from "@/data/products";
import type { CategoryFilter } from "@/types/catalogue";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Browse all 11 OM AYURVEDA HERBALS products: capsules, granules, oils, a roll-on, syrups, a powder and a herbal tea, with pack prices and photographs.",
  alternates: {
    canonical: "/products",
  },
};

interface ProductsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const requestedCategory = Array.isArray(params.category)
    ? params.category[0]
    : params.category;

  const initialCategory: CategoryFilter = isCategorySlug(requestedCategory)
    ? requestedCategory
    : "all";

  return (
    <>
      <PageHero
        eyebrow="The full range"
        title="Our Products"
        description="Eleven products from the OM AYURVEDA HERBALS range, shown with their pack photographs, MRP and printed details. Search by product, ingredient or format, or browse a collection."
      />

      <section className="container py-10 lg:py-14" aria-label="Product catalogue">
        <CatalogueBrowser
          products={products}
          initialCategory={initialCategory}
        />
      </section>
    </>
  );
}
