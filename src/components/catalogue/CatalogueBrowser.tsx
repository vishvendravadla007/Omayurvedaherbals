"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

import { CatalogueCard } from "@/components/catalogue/CatalogueCard";
import { Button } from "@/components/ui/Button";
import {
  catalogueContent,
  getCategoryName,
} from "@/content/catalogue";
import { cn } from "@/lib/utils";

const { browser, categories, studies } = catalogueContent;

type FilterButtonProps = {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
};

function FilterButton({ label, count, active, onClick }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200",
        active
          ? "border-forest bg-forest text-cream"
          : "border-forest/20 bg-white text-ink hover:border-forest hover:text-forest",
      )}
    >
      <span>{label}</span>
      <span
        className={cn(
          "tabular-nums",
          active ? "text-cream/85" : "text-ink-muted",
        )}
      >
        {count}
      </span>
    </button>
  );
}

export function CatalogueBrowser() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category") ?? "all";
  const isValidInitial =
    initialCategoryParam === "all" ||
    categories.some((category) => category.id === initialCategoryParam);

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(
    isValidInitial ? initialCategoryParam : "all",
  );

  useEffect(() => {
    const param = searchParams.get("category") ?? "all";
    if (
      param === "all" ||
      categories.some((category) => category.id === param)
    ) {
      setActiveCategory(param);
    }
  }, [searchParams]);

  const normalisedQuery = query.trim().toLowerCase();

  const counts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const category of categories) result[category.id] = 0;
    for (const study of studies) {
      result[study.categoryId] = (result[study.categoryId] ?? 0) + 1;
    }
    return result;
  }, []);

  const results = useMemo(() => {
    return studies.filter((study) => {
      if (activeCategory !== "all" && study.categoryId !== activeCategory) {
        return false;
      }
      if (!normalisedQuery) return true;

      const haystack = [
        study.name,
        study.reference,
        study.summary,
        study.format,
        study.pack,
        getCategoryName(study.categoryId),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalisedQuery);
    });
  }, [activeCategory, normalisedQuery]);

  const activeCategoryLabel =
    activeCategory === "all" ? browser.allLabel : getCategoryName(activeCategory);
  const resultLabel = `${results.length} ${
    results.length === 1 ? "product" : "products"
  } · ${activeCategoryLabel}`;

  const reset = () => {
    setQuery("");
    setActiveCategory("all");
  };

  return (
    <div>
      <div className="rounded-2xl border border-forest/12 bg-white p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="max-w-lg"
          >
            <label
              htmlFor="catalogue-search"
              className="block text-xs font-semibold uppercase tracking-label text-forest"
            >
              {browser.searchLabel}
            </label>
            <div className="relative mt-2">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
                strokeWidth={1.75}
              />
              <input
                id="catalogue-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={browser.searchPlaceholder}
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                className="h-11 w-full rounded-full border border-forest/20 bg-cream pl-11 pr-11 text-sm text-ink placeholder:text-ink-muted focus:border-forest focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={browser.clearLabel}
                  className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-cream-deep hover:text-forest"
                >
                  <X aria-hidden="true" className="size-4" strokeWidth={1.75} />
                </button>
              ) : null}
            </div>
          </form>

          <p
            aria-live="polite"
            aria-atomic="true"
            className="text-xs font-medium text-ink-muted md:pb-2.5 md:text-right"
          >
            {resultLabel}
          </p>
        </div>

        <div
          role="group"
          aria-label={browser.filterLabel}
          className="mt-5 flex flex-wrap gap-2 border-t border-forest/10 pt-4"
        >
          <FilterButton
            label={browser.allLabel}
            count={studies.length}
            active={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
          />
          {categories.map((category) => (
            <FilterButton
              key={category.id}
              label={category.name}
              count={counts[category.id] ?? 0}
              active={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            />
          ))}
        </div>
      </div>

      <div className="mt-8">
        {results.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((study, index) => (
              <CatalogueCard
                key={study.id}
                study={study}
                priority={index < 3}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-forest/12 bg-white px-6 py-14 text-center">
            <h2 className="font-display text-2xl text-forest-deep">
              {browser.emptyTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
              {browser.emptyBody}
            </p>
            <Button
              type="button"
              variant="outline"
              size="md"
              className="mt-6"
              onClick={reset}
            >
              {browser.resetLabel}
            </Button>
          </div>
        )}
      </div>

      <p className="mt-8 border-t border-forest/10 pt-5 text-xs leading-relaxed text-ink-muted">
        {browser.note}
      </p>
    </div>
  );
}
