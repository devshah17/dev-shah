import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { engagementProcess, services } from "@/lib/data/services";
import { coreExpertiseAreas } from "@/lib/data/site";
import { ServiceIcon } from "@/components/shared/service-icon";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export const metadata: Metadata = {
  title: "Services & Consulting",
  description:
    "Custom web platforms, product UI, backend APIs, AI solutions, cloud delivery, and technology consulting for businesses and product teams.",
  alternates: { canonical: "/expertise" },
};

export default function ExpertisePage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border bg-paper-glow py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <p className="font-hand text-3xl font-semibold text-brand-ink">
            services &amp; capabilities
          </p>
          <h1 className="mt-2 max-w-3xl font-editorial text-5xl font-bold leading-[1.02] text-foreground sm:text-6xl">
            From rough idea to{" "}
            <span className="text-brand">finished software.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
            Whether you&apos;re launching a new product, modernizing an existing
            platform, or adding dependable AI automation—every engagement is
            tailored around measurable outcomes.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-brand-border hover:text-brand"
              >
                {service.shortTitle}
              </a>
            ))}
          </div>

          <div className="mt-10 rounded-[24px] border border-border bg-card/85 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              10 Core Areas of Expertise
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {coreExpertiseAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-brand-border/70 bg-brand-soft/75 px-3.5 py-1.5 text-xs font-medium text-brand"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] space-y-8 px-5 sm:px-8">
          {services.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 0.03}>
              <article
                id={service.id}
                className="scroll-mt-24 rounded-[28px] border border-border bg-card p-7 sm:p-10"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3.5">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                        <ServiceIcon icon={service.icon} className="size-5" />
                      </span>
                      <span className="font-editorial text-2xl italic text-brass">
                        {service.index}
                      </span>
                    </div>

                    <h2 className="mt-5 font-editorial text-3xl leading-tight text-foreground sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                      {service.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="mt-6 text-xs text-ink-muted">
                      Typical format:{" "}
                      <span className="font-medium text-foreground">
                        {service.engagementModel}
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                    <div className="rounded-2xl border border-border bg-surface/60 p-6">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                        What&apos;s Included
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-ink-secondary"
                          >
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-5">
                      <div className="rounded-2xl border border-border bg-surface/60 p-5">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                          Best Fit For
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                          {service.idealFor.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl border border-border bg-surface/60 p-5">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                          Expected Outcomes
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                          {service.outcomes.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-surface/50 py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                How We Work Together
              </p>
              <h2 className="mt-3 font-editorial text-4xl leading-[1.08] text-foreground sm:text-5xl">
                Simple, transparent <em className="italic text-brand">from kickoff to launch.</em>
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engagementProcess.map((stage) => (
              <div
                key={stage.step}
                className="rounded-[22px] border border-border bg-card p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-3xl italic text-brass">
                    {stage.step}
                  </span>
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-medium text-brand">
                    {stage.duration}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[28px] border border-border bg-card p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-editorial text-3xl text-foreground">
                Have a project or role in mind?
              </h3>
              <p className="mt-1.5 text-sm text-ink-secondary">
                Share a brief outline and we&apos;ll map the clearest next step together.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-brand px-7 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-92"
            >
              Start a Conversation
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
