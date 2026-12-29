import type { Metadata } from "next";
import {
  ArrowUpRight,
  AtSign,
  Briefcase,
  Calendar,
  Camera,
  CheckCircle2,
  GitBranch,
  Globe,
  Mail,
  MessageSquare,
} from "lucide-react";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import {
  BookMeetButton,
  InlineResumeButton,
} from "@/components/layout/footer-actions";
import { getDbSiteConfig } from "@/lib/server/portfolio-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a consulting project, book a 30-min call, or reach out about senior software engineering opportunities.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const siteConfig = await getDbSiteConfig();
  const configuredChannels = [
    siteConfig.contacts.email
      ? {
          label: "Email",
          value: siteConfig.contacts.email,
          href: `mailto:${siteConfig.contacts.email}`,
          icon: Mail,
        }
      : null,
    siteConfig.contacts.linkedin
      ? {
          label: "LinkedIn",
          value: "dev-shah-56ba60218",
          href: siteConfig.contacts.linkedin,
          icon: Globe,
        }
      : null,
    siteConfig.contacts.github
      ? {
          label: "GitHub",
          value: "github.com/devshah17",
          href: siteConfig.contacts.github,
          icon: GitBranch,
        }
      : null,
    siteConfig.contacts.x
      ? {
          label: "X (Twitter)",
          value: "@devsh17_",
          href: siteConfig.contacts.x,
          icon: AtSign,
        }
      : null,
    siteConfig.contacts.instagram
      ? {
          label: "Instagram",
          value: "@itzzzdev_",
          href: siteConfig.contacts.instagram,
          icon: Camera,
        }
      : null,
    siteConfig.contacts.whatsapp
      ? {
          label: "WhatsApp",
          value: "Send a direct message",
          href: siteConfig.contacts.whatsapp,
          icon: MessageSquare,
        }
      : null,
    siteConfig.contacts.calendly
      ? {
          label: "Schedule a Call",
          value: "Pick an available time",
          href: siteConfig.contacts.calendly,
          icon: Calendar,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border bg-paper-glow py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <p className="font-hand text-3xl font-semibold text-brand-ink">
            say hello —
          </p>
          <h1 className="mt-2 max-w-3xl font-editorial text-5xl font-bold leading-[1.02] text-foreground sm:text-6xl">
            Let&apos;s build something <span className="text-brand">worth sharing.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.7] text-ink-secondary">
            Open to new consulting engagements, product partnerships, and senior
            software engineering roles.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              {/* Dedicated 30-min Meet / Calendly card */}
              <div className="shadow-soft rounded-[28px] border border-brand-border bg-brand-soft p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                  <Calendar className="size-4" />
                  Quick Video Call
                </div>
                <h2 className="mt-2 font-editorial text-2xl font-bold text-foreground">
                  Book a 30-min meet with me
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {siteConfig.contacts.calendly
                    ? "Prefer talking live? Pick a 30-minute slot straight on my calendar to discuss your project, architecture, or role."
                    : "Prefer talking live? Drop a note in the form and I'll reply with available 30-minute video call slots."}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <BookMeetButton
                    label="Book a 30-min Meet"
                    variant="primary"
                    className="h-11 px-5 text-xs sm:text-sm"
                  />
                  {siteConfig.contacts.calendly ? (
                    <a
                      href={siteConfig.contacts.calendly}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-1.5 rounded-full border border-brand-border bg-card/90 px-4 text-xs font-semibold text-foreground transition-colors hover:border-brand hover:text-brand-ink"
                    >
                      Open Calendly
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="rounded-[28px] border border-border bg-card p-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-soft px-3.5 py-1.5 text-xs font-medium text-brand-ink">
                  <span className="size-1.5 shrink-0 rounded-full bg-brand animate-ds-signal" />
                  <span>{siteConfig.availability.label}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {siteConfig.availability.detail}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                  {siteConfig.responseTimeNote}
                </p>
              </div>

              <div className="rounded-[28px] border border-border bg-card p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  What You Can Reach Out For
                </p>
                <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                  {[
                    "Custom web applications, SaaS platforms & digital storefronts",
                    "AI assistants, smart workflows & business automation",
                    "Architecture reviews & technology consulting",
                    "Senior Full Stack Software Engineer roles & collaborations",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {configuredChannels.length > 0 ? (
                  <div className="mt-6 space-y-2.5 border-t border-border pt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Direct Channels
                    </p>
                    {configuredChannels.map((channel) => {
                      const Icon = channel.icon;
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
                          className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/55 px-4 py-3 transition-colors hover:border-brand-border hover:bg-brand-soft/45"
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="size-4 text-brand" />
                            <span>
                              <span className="block text-xs font-semibold text-foreground">
                                {channel.label}
                              </span>
                              <span className="block text-xs text-ink-muted">
                                {channel.value}
                              </span>
                            </span>
                          </span>
                          <ArrowUpRight className="size-4 text-ink-muted transition-colors group-hover:text-brand" />
                        </a>
                      );
                    })}
                  </div>
                ) : null}

                <div className="mt-6 space-y-3 border-t border-border pt-6">
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <Briefcase className="size-3.5 text-brass" />
                    <span>Hiring teams &amp; recruiters welcome</span>
                  </div>
                  <InlineResumeButton
                    label="Request Full Resume"
                    className="h-11 w-full"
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
