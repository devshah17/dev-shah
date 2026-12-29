import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import {
  getInsightBySlug,
  getRelatedInsights,
  insights,
} from "@/lib/data/insights";
import { ArticleCover } from "@/components/shared/article-cover";
import { CodeBlock } from "@/components/shared/code-block";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import {
  ReadingProgress,
  ShareArticleButton,
} from "@/components/insights/reading-progress";
import { formatDisplayDate } from "@/lib/utils";

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(
  props: PageProps<"/insights/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.seo.title,
    description: article.seo.description,
  };
}

export default async function InsightArticlePage(
  props: PageProps<"/insights/[slug]">,
) {
  const { slug } = await props.params;
  const article = getInsightBySlug(slug);
  if (!article) {
    notFound();
  }

  const headings = article.blocks.filter(
    (block): block is { type: "heading"; id: string; text: string } =>
      block.type === "heading",
  );
  const related = getRelatedInsights(article.slug, article.category, 2);

  return (
    <div className="w-full">
      <ReadingProgress />

      <article className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              All insights
            </Link>

            <div className="mt-7 flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
              <span className="text-brand">{article.category}</span>
              <span>·</span>
              <time dateTime={article.publishedAt}>
                {formatDisplayDate(article.publishedAt)}
              </time>
              <span>·</span>
              <span>{article.readingTime}</span>
            </div>

            <h1 className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {article.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div>
                <p className="text-sm font-medium text-foreground">
                  {article.author.name}
                </p>
                <p className="text-xs text-ink-muted">{article.author.role}</p>
              </div>
              <ShareArticleButton />
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card">
            <ArticleCover
              variant={article.coverVariant}
              category={article.category}
              readingTime={article.readingTime}
              className="border-b-0 sm:aspect-[21/7]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              {article.blocks.map((block, index) => {
                if (block.type === "heading") {
                  return (
                    <h2
                      key={block.id}
                      id={block.id}
                      className="scroll-mt-24 pt-4 font-heading text-2xl font-semibold tracking-tight text-foreground"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === "paragraph") {
                  return (
                    <p
                      key={index}
                      className="text-[15.5px] leading-[1.8] text-ink-secondary"
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "list") {
                  return (
                    <ul
                      key={index}
                      className="space-y-2.5 rounded-2xl border border-border bg-surface/60 p-5 text-sm leading-relaxed text-ink-secondary"
                    >
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === "callout") {
                  return (
                    <div
                      key={index}
                      className="rounded-2xl border border-brand-border/80 bg-brand-soft/55 p-5"
                    >
                      <div className="flex items-start gap-3">
                        <Info className="mt-0.5 size-4 shrink-0 text-brand" />
                        <div>
                          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
                            {block.title}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                            {block.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                }

                if (block.type === "code") {
                  return (
                    <CodeBlock
                      key={index}
                      filename={block.filename}
                      language={block.language}
                      code={block.code}
                    />
                  );
                }

                return null;
              })}

              <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                {headings.length > 0 ? (
                  <nav
                    aria-label="Table of contents"
                    className="rounded-2xl border border-border bg-card p-5"
                  >
                    <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                      On this page
                    </p>
                    <ul className="mt-3 space-y-2 text-sm">
                      {headings.map((heading) => (
                        <li key={heading.id}>
                          <a
                            href={`#${heading.id}`}
                            className="text-ink-secondary transition-colors hover:text-brand"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ) : null}

                <div className="rounded-2xl border border-brand-border/75 bg-brand-soft/50 p-5">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-brand">
                    Stay Updated
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-foreground">
                    Get future architecture notes
                  </p>
                  <div className="mt-3.5">
                    <NewsletterForm source="article" compact />
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-t border-border bg-surface/35 py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Related reading
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-border"
              >
                <div className="flex items-center justify-between font-mono text-[10.5px] text-ink-muted">
                  <span className="text-brand">{item.category}</span>
                  <span>{item.readingTime}</span>
                </div>
                <h3 className="mt-2 font-heading text-xl font-semibold text-foreground transition-colors group-hover:text-brand">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {item.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-foreground group-hover:text-brand">
                  Read article
                  <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
