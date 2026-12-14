"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";

import { ProductCard } from "@/components/products/product-card";
import { categories, getCategory } from "@/data/categories";
import { cn } from "@/lib/utils";
import type { CategoryFilter, Product } from "@/types/catalogue";

interface CatalogueBrowserProps {
  products: Product[];
  initialCategory: CategoryFilter;
}

export function CatalogueBrowser({
  products,
  initialCategory,
}: CatalogueBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);

  const searchIndex = useMemo(
    () =>
      products.map((product) => ({
        product,
        haystack: [
          product.name,
          product.tagline,
          product.shortDescription,
          product.form,
          product.packSize,
          getCategory(product.category).name,
          ...product.ingredients.map((ingredient) => ingredient.name),
        ]
          .join(" ")
          .toLowerCase(),
      })),
    [products],
  );

  const counts = useMemo(() => {
    const result = new Map<CategoryFilter, number>([["all", products.length]]);
    for (const item of categories) {
      result.set(
        item.slug,
        products.filter((product) => product.category === item.slug).length,
      );
    }
    return result;
  }, [products]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return searchIndex
      .filter(({ product }) => category === "all" || product.category === category)
      .filter(({ haystack }) => !normalizedQuery || haystack.includes(normalizedQuery))
      .map(({ product }) => product);
  }, [category, query, searchIndex]);

  const reset = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-line/70 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <Search
            size={17}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("");
            }}
            placeholder="Search by product, ingredient or format"
            className="h-12 w-full rounded-full border border-line bg-ivory pl-11 pr-11 text-sm text-ink placeholder:text-muted/80 focus:border-forest/40 focus:outline-none focus:ring-2 focus:ring-forest/15"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-sage-light hover:text-forest"
            >
              <X size={14} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <p
          aria-live="polite"
          data-result-count
          className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
        >
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 py-6" role="group" aria-label="Filter products by category">
        <button
          type="button"
          data-filter="all"
          aria-pressed={category === "all"}
          onClick={() => setCategory("all")}
          className={cn(
            "rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors",
            category === "all"
              ? "border-forest bg-forest text-cream"
              : "border-line bg-ivory text-forest-soft hover:border-forest/40 hover:bg-sage-light/50",
          )}
        >
          All products
          <span className="ml-1.5 text-[10px] opacity-70">{counts.get("all")}</span>
        </button>
        {categories.map((item) => {
          const active = category === item.slug;
          return (
            <button
              key={item.slug}
              type="button"
              data-filter={item.slug}
              aria-pressed={active}
              onClick={() => setCategory(item.slug)}
              className={cn(
                "rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors",
                active
                  ? "border-forest bg-forest text-cream"
                  : "border-line bg-ivory text-forest-soft hover:border-forest/40 hover:bg-sage-light/50",
              )}
            >
              {item.name}
              <span className="ml-1.5 text-[10px] opacity-70">
                {counts.get(item.slug)}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="surface flex flex-col items-center px-6 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-light text-forest">
            <Search size={20} aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl text-forest-deep">
            No products match your search
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Try a different product name, ingredient or format, or reset the
            filters to browse the full range.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
