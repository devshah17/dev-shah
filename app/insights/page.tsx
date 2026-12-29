import type { Metadata } from "next";
import { InsightsBrowser } from "@/components/insights/insights-browser";

export const metadata: Metadata = {
  title: "Insights & Engineering Journal",
  description:
    "Articles on React, Next.js, Node.js, system design, cloud & DevOps, AI engineering, and software architecture.",
};

export default function InsightsPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-grid mask-radial-fade opacity-60"
        />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
            Engineering Publication
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
            Insights &amp; technical notes.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Starter essays illustrating the publication layout and topic taxonomy.
            Manage drafts, publishing, scheduling, and SEO dynamically once the
            Phase 2 Tiptap + MongoDB CMS is connected.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <InsightsBrowser />
        </div>
      </section>
    </div>
  );
}
