import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import {
  getDbInsightBySlug,
  getDbInsights,
} from "@/lib/server/portfolio-data";
import { ArticleCover } from "@/components/shared/article-cover";
import { CodeBlock } from "@/components/shared/code-block";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import {
  ReadingProgress,
  ShareArticleButton,
} from "@/components/insights/reading-progress";
import { formatDisplayDate } from "@/lib/utils";

export async function generateStaticParams() {
  const insights = await getDbInsights();
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(
  props: PageProps<"/insights/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = await getDbInsightBySlug(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.seo.title,
    description: article.seo.description,
    alternates: { canonical: `/insights/${article.slug}` },
  };
}

export default function InsightArticlePage(
  props: PageProps<"/insights/[slug]">,
) {
  return (
    <div className="w-full">
      <ReadingProgress />
      <Suspense fallback={<InsightArticleSkeleton />}>
        <InsightArticleContent params={props.params} />
      </Suspense>
    </div>
  );
}

function InsightArticleSkeleton() {
  return (
    <article className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          All Insights
        </Link>
        <div className="mt-7 max-w-3xl animate-pulse space-y-4">
          <div className="h-4 w-48 rounded-full bg-surface" />
          <div className="h-12 w-full rounded-2xl bg-surface" />
          <div className="h-12 w-3/4 rounded-2xl bg-surface" />
          <div className="h-6 w-2/3 rounded-xl bg-surface" />
        </div>
        <div className="mt-10 aspect-[16/9] animate-pulse rounded-[28px] border border-border bg-surface sm:aspect-[21/7]" />
      </div>
    </article>
  );
}

async function InsightArticleContent({
  params,
}: {
  params: PageProps<"/insights/[slug]">["params"];
}) {
  const { slug } = await params;
  const [article, allInsights] = await Promise.all([
    getDbInsightBySlug(slug),
    getDbInsights(),
  ]);
  if (!article) {
    notFound();
  }

  const headings = article.blocks.filter(
    (block): block is { type: "heading"; id: string; text: string } =>
      block.type === "heading",
  );
  const sameCategory = allInsights.filter(
    (item) => item.slug !== article.slug && item.category === article.category,
  );
  const others = allInsights.filter(
    (item) => item.slug !== article.slug && item.category !== article.category,
  );
  const related = [...sameCategory, ...others].slice(0, 2);

  return (
    <>
      <article className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              All Insights
            </Link>

            <div className="mt-7 flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
              <span className="text-brand">{article.category}</span>
              <span>·</span>
              <time dateTime={article.publishedAt}>
                {formatDisplayDate(article.publishedAt)}
              </time>
              <span>·</span>
              <span>{article.readingTime}</span>
            </div>

            <h1 className="mt-3 font-editorial text-4xl leading-[1.06] text-foreground sm:text-5xl lg:text-[58px]">
              {article.title}
            </h1>
            <p className="mt-5 text-base leading-[1.7] text-ink-secondary sm:text-lg">
              {article.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {article.author.name}
                </p>
                <p className="text-xs text-ink-muted">{article.author.role}</p>
              </div>
              <ShareArticleButton />
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-[28px] border border-border bg-card">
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
                      className="scroll-mt-24 pt-4 font-editorial text-3xl text-foreground"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === "paragraph") {
                  return (
                    <p
                      key={index}
                      className="text-[16px] leading-[1.85] text-ink-secondary"
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "list") {
                  return (
                    <ul
                      key={index}
                      className="space-y-3 rounded-[22px] border border-border bg-surface/65 p-6 text-[15px] leading-relaxed text-ink-secondary"
                    >
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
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
                      className="rounded-[22px] border border-brand-border/80 bg-brand-soft/65 p-6"
                    >
                      <div className="flex items-start gap-3">
                        <Info className="mt-0.5 size-4 shrink-0 text-brand" />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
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
                    className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                {headings.length > 0 ? (
                  <nav
                    aria-label="Table of contents"
                    className="rounded-[22px] border border-border bg-card p-6"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      In this article
                    </p>
                    <ul className="mt-3.5 space-y-2.5 text-sm">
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

                <div className="rounded-[22px] border border-brand-border/80 bg-brand-soft/60 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                    Stay Updated
                  </p>
                  <p className="mt-1.5 font-editorial text-2xl text-foreground">
                    Enjoyed this essay?
                  </p>
                  <div className="mt-4">
                    <NewsletterForm source="article" compact />
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="border-t border-border bg-surface/50 py-16">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <h2 className="font-editorial text-3xl text-foreground">
            Continue reading
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group rounded-[24px] border border-border bg-card p-7 transition-colors hover:border-brand-border"
              >
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span className="font-semibold text-brand">{item.category}</span>
                  <span>{item.readingTime}</span>
                </div>
                <h3 className="mt-2.5 font-editorial text-2xl text-foreground transition-colors group-hover:text-brand">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-brand">
                  Read article
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
