"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import { CatalogueCard } from "@/components/catalogue/CatalogueCard";
import { LeafGlyph } from "@/components/brand/Botanical";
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
        "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[0.5625rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
        active
          ? "border-forest-deep bg-forest-deep text-cream"
          : "border-forest/15 text-ink/70 hover:border-forest/40 hover:text-forest",
      )}
    >
      {label}
      <span
        className={cn(
          "text-[0.5rem] tabular-nums",
          active ? "text-cream/80" : "text-ink/70",
        )}
      >
        {count}
      </span>
    </button>
  );
}

export function CatalogueBrowser() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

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
      <div className="rounded-[2rem] border border-forest/10 bg-cream-light p-5 shadow-[0_24px_80px_-60px_rgba(4,31,25,0.5)] sm:p-7 lg:p-8">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="max-w-xl"
          >
            <label
              htmlFor="catalogue-search"
              className="eyebrow block text-ink/65"
            >
              {browser.searchLabel}
            </label>
            <div className="relative mt-2.5">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-1/2 size-4 -translate-y-1/2 text-ink/40"
                strokeWidth={1.5}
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
                className="h-14 w-full rounded-full border border-forest/25 bg-cream pl-12 pr-12 text-sm text-ink placeholder:text-ink/65 focus:border-gold focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={browser.clearLabel}
                  className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-ink/60 transition-colors duration-300 hover:bg-forest/5 hover:text-forest"
                >
                  <X aria-hidden="true" className="size-4" strokeWidth={1.5} />
                </button>
              ) : null}
            </div>
          </form>

          <p
            aria-live="polite"
            aria-atomic="true"
            className="text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-ink/65 lg:pb-4 lg:text-right"
          >
            {resultLabel}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-forest/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label={browser.filterLabel}
            className="flex flex-wrap gap-2"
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

          <p className="text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-ink/65">
            {browser.statusNote}
          </p>
        </div>
      </div>

      <div className="mt-10">
        {results.length > 0 ? (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {results.map((study, index) => (
              <CatalogueCard
                key={study.id}
                study={study}
                priority={index < 3}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-forest/10 bg-cream-light px-6 py-16 text-center">
            <span
              aria-hidden="true"
              className="mx-auto flex size-12 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.07] text-gold-dark"
            >
              <LeafGlyph className="size-5" />
            </span>
            <h3 className="mt-5 font-display text-3xl text-forest-deep">
              {browser.emptyTitle}
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/65">
              {browser.emptyBody}
            </p>
            <Button
              type="button"
              variant="outline"
              size="md"
              className="mt-7"
              onClick={reset}
            >
              {browser.resetLabel}
            </Button>
          </div>
        )}
      </div>

      <div className="mt-12 border-t border-forest/10 pt-5">
        <p className="text-[0.625rem] leading-relaxed text-ink/65">
          {browser.note}
        </p>
      </div>
    </div>
  );
}
