"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { insightCategories, insights } from "@/lib/data/insights";
import { ArticleCover } from "@/components/shared/article-cover";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import { cn, formatDisplayDate } from "@/lib/utils";

export function InsightsBrowser() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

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
    selectedCategory === "All" && normalizedQuery === "";
  const gridArticles = showFeaturedBanner
    ? filtered.filter((article) => article.slug !== featured.slug)
    : filtered;

  return (
    <div className="space-y-10">
      {showFeaturedBanner ? (
        <Link
          href={`/insights/${featured.slug}`}
          className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-brand-border lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <ArticleCover
              variant={featured.coverVariant}
              category={featured.category}
              readingTime={featured.readingTime}
              className="h-full border-b lg:border-b-0 lg:border-r"
            />
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                <span className="text-brand">Featured Article</span>
                <span>·</span>
                <time dateTime={featured.publishedAt}>
                  {formatDisplayDate(featured.publishedAt)}
                </time>
              </div>
              <h2 className="mt-3 font-heading text-2xl font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {featured.excerpt}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[10.5px] text-ink-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-border pt-4">
              <span className="text-xs text-ink-secondary">
                By <strong className="font-medium text-foreground">{featured.author.name}</strong>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground group-hover:text-brand">
                Read article
                <ArrowUpRight className="size-3.5" />
              </span>
            </div>
          </div>
        </Link>
      ) : null}

      {/* Filters */}
      <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            Filter by topic
          </p>
          <div className="flex items-center gap-2">
            <label className="relative flex-1 sm:w-60">
              <span className="sr-only">Search articles</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search insights..."
                className="h-9 w-full rounded-lg border border-input bg-background pl-8 pr-3 text-xs text-foreground outline-none placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/25"
              />
            </label>
            {selectedCategory !== "All" || query.trim() !== "" ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-border px-2.5 text-xs text-ink-secondary hover:text-foreground"
              >
                <X className="size-3.5" />
                Reset
              </button>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              selectedCategory === "All"
                ? "border-brand-border bg-brand-soft text-brand"
                : "border-border bg-surface/65 text-ink-secondary hover:border-foreground/25 hover:text-foreground",
            )}
          >
            All ({insights.length})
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
                  "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  active
                    ? "border-brand-border bg-brand-soft text-brand"
                    : "border-border bg-surface/65 text-ink-secondary hover:border-foreground/25 hover:text-foreground",
                )}
              >
                {category}
                {count > 0 ? (
                  <span className="ml-1.5 font-mono text-[10px] opacity-65">
                    {count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Grid */}
      {gridArticles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface/40 px-6 py-16 text-center">
          <p className="font-heading text-lg font-semibold text-foreground">
            No articles published in this topic yet
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Select another category or clear your search to view all current engineering notes.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-brand-border"
            >
              <Link href={`/insights/${article.slug}`} className="block">
                <ArticleCover
                  variant={article.coverVariant}
                  category={article.category}
                  readingTime={article.readingTime}
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <time
                    dateTime={article.publishedAt}
                    className="font-mono text-[10.5px] text-ink-muted"
                  >
                    {formatDisplayDate(article.publishedAt)}
                  </time>
                  <h3 className="mt-2 font-heading text-lg font-semibold leading-snug tracking-tight text-foreground">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="transition-colors group-hover:text-brand"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5">
                  <span className="font-mono text-[10.5px] text-ink-muted">
                    {article.tags.slice(0, 2).join(" · ")}
                  </span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors group-hover:text-brand"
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

      {/* Newsletter Card */}
      <div className="rounded-3xl border border-brand-border/80 bg-brand-soft/55 p-7 sm:p-10">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
              Newsletter
            </p>
            <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-foreground">
              Subscribe to engineering notes &amp; architecture essays.
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Practical lessons on React, Next.js, Node.js, databases, cloud
              delivery, and applied AI—ready to connect with Resend and MongoDB in
              Phase 2.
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
