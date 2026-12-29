"use client";

import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { insightCategories } from "@/lib/data/insights";
import type { InsightArticle } from "@/lib/types/portfolio";
import { usePortfolioStore } from "@/lib/stores";
import { ArticleCover } from "@/components/shared/article-cover";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import { cn, formatDisplayDate } from "@/lib/utils";

export function InsightsBrowser({ insights }: { insights: InsightArticle[] }) {
  const selectedCategory = usePortfolioStore((s) => s.insightCategory);
  const query = usePortfolioStore((s) => s.insightQuery);
  const setSelectedCategory = usePortfolioStore((s) => s.setInsightCategory);
  const setQuery = usePortfolioStore((s) => s.setInsightQuery);
  const resetInsightFilters = usePortfolioStore((s) => s.resetInsightFilters);

  const featured = insights.find((item) => item.featured) ?? insights[0];
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = insights.filter((article) => {
    if (selectedCategory !== "All" && article.category !== selectedCategory) {
      return false;
    }
    if (!normalizedQuery) return true;
    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery) ||
      article.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    );
  });

  const showFeaturedBanner =
    Boolean(featured) && selectedCategory === "All" && normalizedQuery === "";
  const gridArticles = showFeaturedBanner && featured
    ? filtered.filter((article) => article.slug !== featured.slug)
    : filtered;

  return (
    <div className="space-y-10">
      {showFeaturedBanner && featured ? (
        <Link
          href={`/insights/${featured.slug}`}
          className="group grid grid-cols-1 overflow-hidden rounded-[28px] border border-border bg-card transition-colors hover:border-brand-border lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <ArticleCover
              variant={featured.coverVariant}
              category={featured.category}
              readingTime={featured.readingTime}
              className="h-full border-b lg:border-b-0 lg:border-r"
            />
          </div>
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-ink-muted">
                <span className="font-semibold text-brand">Featured Essay</span>{" "}
                ·{" "}
                <time dateTime={featured.publishedAt}>
                  {formatDisplayDate(featured.publishedAt)}
                </time>
              </p>
              <h2 className="mt-3 font-editorial text-3xl leading-[1.12] text-foreground transition-colors group-hover:text-brand sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                {featured.excerpt}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-surface px-3 py-0.5 text-xs font-medium text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
              <span className="text-xs text-ink-secondary">
                By <strong className="font-semibold text-foreground">{featured.author.name}</strong>
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-brand">
                Read article
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </div>
        </Link>
      ) : null}

      <div className="space-y-4 rounded-[24px] border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
            Browse by topic
          </p>
          <div className="flex items-center gap-2">
            <label className="relative flex-1 sm:w-60">
              <span className="sr-only">Search articles</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search insights..."
                className="h-10 w-full rounded-full border border-input bg-background pl-9 pr-4 text-xs text-foreground outline-none placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/20"
              />
            </label>
            {selectedCategory !== "All" || query.trim() !== "" ? (
              <button
                type="button"
                onClick={resetInsightFilters}
                className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-full border border-border px-3.5 text-xs font-medium text-ink-secondary hover:text-foreground"
              >
                <X className="size-3.5" />
                Reset
              </button>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={cn(
              "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              selectedCategory === "All"
                ? "border-brand bg-brand text-brand-foreground"
                : "border-border bg-surface/65 text-ink-secondary hover:border-brand-border hover:text-foreground",
            )}
          >
            All Topics ({insights.length})
          </button>
          {insightCategories.map((category) => {
            const count = insights.filter(
              (item) => item.category === category,
            ).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-surface/65 text-ink-secondary hover:border-brand-border hover:text-foreground",
                )}
              >
                {category}
                {count > 0 ? <span className="ml-1.5 opacity-65">{count}</span> : null}
              </button>
            );
          })}
        </div>
      </div>

      {gridArticles.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-border bg-surface/40 px-6 py-16 text-center">
          <p className="font-editorial text-2xl text-foreground">
            No articles match this topic yet
          </p>
          <p className="mt-1.5 text-sm text-ink-muted">
            Select another topic above to keep reading.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {gridArticles.map((article) => (
            <article
              key={article.slug}
              className="shadow-soft group flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-card transition-all hover:border-brand-border"
            >
              <Link href={`/insights/${article.slug}`} className="block">
                <ArticleCover
                  variant={article.coverVariant}
                  category={article.category}
                  readingTime={article.readingTime}
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <time
                    dateTime={article.publishedAt}
                    className="text-xs text-ink-muted"
                  >
                    {formatDisplayDate(article.publishedAt)}
                  </time>
                  <h3 className="mt-2 font-editorial text-[26px] leading-[1.18] text-foreground">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="transition-colors group-hover:text-brand"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs text-ink-muted">
                    {article.tags[0]}
                  </span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors group-hover:text-brand"
                  >
                    Read
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="rounded-[28px] border border-brand-border/80 bg-brand-soft/65 p-8 sm:p-10">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Newsletter
            </p>
            <h2 className="mt-2 font-editorial text-3xl text-foreground sm:text-4xl">
              Practical essays on building lasting software.
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Occasional notes covering architecture decisions, modern web
              products, cloud delivery, and applied AI.
            </p>
          </div>
          <div className="lg:col-span-5">
            <NewsletterForm source="insights" />
          </div>
        </div>
      </div>
    </div>
  );
}
