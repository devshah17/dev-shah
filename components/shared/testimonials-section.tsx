import { Quote } from "lucide-react";
import type { TestimonialItem } from "@/lib/types/portfolio";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  if (testimonials.length === 0) return null;

  return (
    <section className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="font-hand text-3xl font-semibold leading-none text-brand-ink">
              kind words
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-bold leading-[1.06] text-foreground sm:text-5xl">
              What people I&apos;ve worked with{" "}
              <span className="text-brand">say.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.05}>
              <article className="shadow-soft flex h-full flex-col justify-between rounded-[24px] border border-border bg-card p-7">
                <div>
                  <Quote className="size-6 text-brand-bright" />
                  <p className="mt-4 text-[15px] leading-[1.75] text-ink-secondary">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-foreground">
                    {item.authorName}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {item.authorRole} · {item.company}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
