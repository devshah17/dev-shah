import type { Metadata } from "next";
import { InsightsBrowser } from "@/components/insights/insights-browser";
import { getDbInsights } from "@/lib/server/portfolio-data";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives on product engineering, software architecture, cloud reliability, and practical AI integration.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const insights = await getDbInsights();
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border bg-paper-glow py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <p className="font-hand text-3xl font-semibold text-brand-ink">
            journal &amp; insights
          </p>
          <h1 className="mt-2 max-w-3xl font-editorial text-5xl font-bold leading-[1.02] text-foreground sm:text-6xl">
            Clear thinking on <span className="text-brand">software &amp; craft.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.7] text-ink-secondary">
            Practical notes written for founders, business leaders, and fellow
            engineers navigating modern product decisions.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <InsightsBrowser insights={insights} />
        </div>
      </section>
    </div>
  );
}
