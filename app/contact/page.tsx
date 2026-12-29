import type { Metadata } from "next";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  GitBranch,
  Globe,
  Mail,
  MessageSquare,
} from "lucide-react";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { InlineResumeButton } from "@/components/layout/footer-actions";
import { siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact & Consulting Enquiry",
  description:
    "Start a software engineering, technical architecture, AI integration, or senior full-stack opportunity conversation with Dev Shah.",
};

export default function ContactPage() {
  const channels = [
    {
      label: "Email",
      value: siteConfig.contacts.email ?? siteConfig.contacts.emailPlaceholder,
      href: siteConfig.contacts.email ? `mailto:${siteConfig.contacts.email}` : null,
      icon: Mail,
    },
    {
      label: "LinkedIn",
      value: siteConfig.contacts.linkedin ?? "Configure URL in lib/data/site.ts",
      href: siteConfig.contacts.linkedin,
      icon: Globe,
    },
    {
      label: "GitHub",
      value: siteConfig.contacts.github ?? "Configure URL in lib/data/site.ts",
      href: siteConfig.contacts.github,
      icon: GitBranch,
    },
    {
      label: "WhatsApp",
      value: siteConfig.contacts.whatsapp ?? "Configure number/link in lib/data/site.ts",
      href: siteConfig.contacts.whatsapp,
      icon: MessageSquare,
    },
    {
      label: "Consultation Booking",
      value: siteConfig.contacts.calendly ?? "Connect Calendly URL (Phase 4)",
      href: siteConfig.contacts.calendly,
      icon: Calendar,
    },
  ];

  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-grid mask-radial-fade opacity-60"
        />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
            Contact &amp; Enquiries
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
            Let&apos;s build something together.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Open to senior full-stack engineering opportunities and consulting
            engagements spanning architecture, web platforms, cloud delivery, and
            applied AI integrations.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-border bg-surface/65 p-6 sm:p-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-ds-signal" />
                  <span>{siteConfig.availability.label}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {siteConfig.availability.detail}
                </p>
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-border bg-card p-3.5 text-xs text-ink-muted">
                  <Clock className="mt-0.5 size-3.5 shrink-0 text-brand" />
                  <span>
                    <strong className="font-medium text-foreground">
                      Response expectation:
                    </strong>{" "}
                    {siteConfig.responseTimeNote}
                  </span>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 sm:p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Direct Channels
                </p>
                <div className="mt-4 space-y-2.5">
                  {channels.map((channel) => {
                    const Icon = channel.icon;
                    if (channel.href) {
                      return (
                        <a
                          key={channel.label}
                          href={channel.href}
                          target={channel.href.startsWith("http") ? "_blank" : undefined}
                          rel={
                            channel.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-surface/50 px-4 py-3 transition-colors hover:border-brand-border hover:bg-brand-soft/45"
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <Icon className="size-4 shrink-0 text-brand" />
                            <span className="min-w-0">
                              <span className="block text-xs font-medium text-foreground">
                                {channel.label}
                              </span>
                              <span className="block truncate font-mono text-[11px] text-ink-muted">
                                {channel.value}
                              </span>
                            </span>
                          </span>
                          <ArrowUpRight className="size-4 shrink-0 text-ink-muted transition-colors group-hover:text-brand" />
                        </a>
                      );
                    }
                    return (
                      <div
                        key={channel.label}
                        className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-surface/35 px-4 py-3"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <Icon className="size-4 shrink-0 text-ink-muted" />
                          <span className="min-w-0">
                            <span className="block text-xs font-medium text-foreground">
                              {channel.label}
                            </span>
                            <span className="block truncate font-mono text-[11px] text-ink-muted">
                              {channel.value}
                            </span>
                          </span>
                        </span>
                        <span className="shrink-0 rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                          unset
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 border-t border-border pt-5">
                  <InlineResumeButton
                    label="Open Resume / Profile Summary"
                    className="w-full"
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
