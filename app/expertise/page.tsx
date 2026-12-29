import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { engagementProcess, services } from "@/lib/data/services";
import { ServiceIcon } from "@/components/shared/service-icon";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export const metadata: Metadata = {
  title: "Expertise & Services",
  description:
    "Full stack development, frontend architecture, backend & API engineering, cloud infrastructure & DevOps, AI integration, and technical consulting.",
};

export default function ExpertisePage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-grid mask-radial-fade opacity-60"
        />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
            Expertise &amp; Services
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
            From architecture decisions to production delivery.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            Whether joining an engineering team or partnering directly with a
            founder, engagements center on crisp system boundaries, clean code,
            and practical outcomes.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-brand-border hover:text-brand"
              >
                <span className="mr-1.5 font-mono text-[10px] text-ink-muted">
                  {service.index}
                </span>
                {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] space-y-8 px-4 sm:px-6 lg:px-8">
          {services.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 0.03}>
              <article
                id={service.id}
                className="scroll-mt-24 rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 items-center justify-center rounded-xl border border-brand-border bg-brand-soft text-brand">
                        <ServiceIcon icon={service.icon} className="size-5" />
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                        Service {service.index}
                      </span>
                    </div>

                    <h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                      {service.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="mt-6 font-mono text-[11px] text-ink-muted">
                      Fit: <span className="text-foreground">{service.engagementModel}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                    <div className="rounded-2xl border border-border bg-surface/60 p-5">
                      <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
                        Typical Deliverables
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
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

                    <div className="space-y-6">
                      <div className="rounded-2xl border border-border bg-surface/60 p-5">
                        <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                          Ideal For
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                          {service.idealFor.map((item) => (
                            <li key={item}>· {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl border border-border bg-surface/60 p-5">
                        <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                          Target Outcomes
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                          {service.outcomes.map((item) => (
                            <li key={item}>· {item}</li>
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

      {/* Engagement Process */}
      <section className="border-b border-border bg-surface/35 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                Engagement Process
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Structured collaboration without heavy bureaucracy.
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engagementProcess.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-brand">STEP {stage.step}</span>
                  <span className="text-ink-muted">{stage.duration}</span>
                </div>
                <h3 className="mt-3 font-heading text-lg font-semibold text-foreground">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-7">
            <div>
              <h3 className="font-heading text-xl font-semibold text-foreground">
                Have a scope or technical challenge in mind?
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                Share the context and timeline to explore how we can work together.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Discuss your project
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
