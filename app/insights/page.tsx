import type { Metadata } from "next";
import { InsightsBrowser } from "@/components/insights/insights-browser";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives on product engineering, software architecture, cloud reliability, and practical AI integration.",
};

export default function InsightsPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border bg-paper-glow py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
            Journal &amp; Insights
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-5xl leading-[1.04] text-foreground sm:text-6xl">
            Clear thinking on <em className="italic text-brand">software &amp; strategy.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.7] text-ink-secondary">
            Practical notes written for founders, business leaders, and fellow
            engineers navigating modern product decisions.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <InsightsBrowser />
        </div>
      </section>
    </div>
  );
}
