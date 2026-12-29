"use client";

import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Camera,
  GitBranch,
  Globe,
  Heart,
  MapPin,
  Sparkles,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { TiltCard } from "@/components/shared/tilt-card";
import { AiAvatar } from "@/components/shared/ai-avatar";
import { LiveIstClock } from "@/components/home/live-ist-clock";
import { useAppUI } from "@/components/providers/app-providers";

export function PersonalBento() {
  const { openAssistant } = useAppUI();

  const socials = [
    {
      label: "GitHub",
      handle: "@devshah17",
      href: siteConfig.contacts.github,
      icon: GitBranch,
    },
    {
      label: "LinkedIn",
      handle: "Dev Shah",
      href: siteConfig.contacts.linkedin,
      icon: Globe,
    },
    {
      label: "X",
      handle: "@devsh17_",
      href: siteConfig.contacts.x,
      icon: AtSign,
    },
    {
      label: "Instagram",
      handle: "@itzzzdev_",
      href: siteConfig.contacts.instagram,
      icon: Camera,
    },
  ].filter((item): item is typeof item & { href: string } => Boolean(item.href));

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
      {/* Main personal note */}
      <div className="md:col-span-7">
        <TiltCard maxTilt={3} className="rounded-[28px]">
          <div className="shadow-soft flex h-full flex-col justify-between rounded-[28px] border border-border bg-card p-8 sm:p-10">
            <div>
              <span className="font-hand text-3xl text-brand-ink">
                the human behind the code
              </span>
              <h3 className="mt-2 font-editorial text-3xl font-bold leading-[1.1] text-foreground sm:text-4xl">
                I care about how software{" "}
                <span className="text-brand">feels</span>, not just that it compiles.
              </h3>
              <p className="mt-4 max-w-xl text-[15px] leading-[1.78] text-ink-secondary">
                Most portfolios read like a stiff brochure. Truth is, I just
                genuinely enjoy building useful things from scratch—untangling a
                tricky backend bug, wiring up real-time Socket.IO events, getting
                payments right with Stripe, and polishing the screen until a real
                user says &ldquo;oh, that&apos;s smooth.&rdquo;
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-border pt-5 text-xs font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-brand-bright" />
                India · <LiveIstClock className="font-semibold text-foreground" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="size-3.5 text-brand-bright" />
                Direct communicator, zero buzzword fluff
              </span>
            </div>
          </div>
        </TiltCard>
      </div>

      {/* Currently Into luminous card */}
      <div className="md:col-span-5">
        <TiltCard maxTilt={4} className="rounded-[28px]">
          <div className="flex h-full flex-col justify-between rounded-[28px] border border-brand-border bg-gradient-to-br from-[#FFF4EF] via-[#FFF0E8] to-[#FDE4D8] p-8 text-foreground dark:border-[#ff8a4c]/38 dark:from-[#2e1c13] dark:via-[#241712] dark:to-[#1b1512]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                Currently Into
              </span>
              <Sparkles className="size-4 text-brand-ink" />
            </div>
            <div className="my-6 space-y-3">
              {[
                "Building AI-powered apps with OpenAI & Gemini",
                "Real-time chat & live location experiences",
                "Scalable cloud systems & clean architecture",
                "Helping founders turn rough concepts into v1",
              ].map((item) => (
                <p
                  key={item}
                  className="flex items-start gap-2.5 border-b border-brand-border/55 pb-3 text-sm font-medium text-foreground/90 last:border-b-0 last:pb-0"
                >
                  <span className="mt-0.5 text-brand-ink">→</span>
                  <span>{item}</span>
                </p>
              ))}
            </div>
            <span className="font-hand text-2xl font-semibold text-brand-ink">
              always learning something new
            </span>
          </div>
        </TiltCard>
      </div>

      {/* Interactive AI Avatar card */}
      <div className="md:col-span-4">
        <TiltCard maxTilt={5} className="rounded-[26px]">
          <button
            type="button"
            onClick={openAssistant}
            className="shadow-soft group flex h-full w-full cursor-pointer flex-col items-start justify-between rounded-[26px] border border-brand-border/80 bg-card p-7 text-left transition-colors hover:border-brand-bright"
          >
            <AiAvatar state="idle" size="lg" />
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink">
                Interactive AI Avatar
              </p>
              <h3 className="mt-1.5 font-editorial text-2xl font-bold text-foreground">
                Have a quick question?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                Chat with my portfolio guide to ask about my skills, projects, or
                availability in seconds.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink">
                Start chatting
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </button>
        </TiltCard>
      </div>

      {/* Working style card */}
      <div className="md:col-span-4">
        <TiltCard maxTilt={3.5} className="rounded-[26px]">
          <div className="shadow-soft flex h-full flex-col justify-between rounded-[26px] border border-border bg-card p-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink">
                <Heart className="size-4" />
                Working With Me
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-secondary">
                <li>
                  <strong className="font-semibold text-foreground">
                    Plain English first.
                  </strong>{" "}
                  Clear milestones and honest trade-offs.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    End-to-end ownership.
                  </strong>{" "}
                  UI, APIs, DB, payments, real-time &amp; cloud.
                </li>
                <li>
                  <strong className="font-semibold text-foreground">
                    Built to last.
                  </strong>{" "}
                  Clean, maintainable code after launch.
                </li>
              </ul>
            </div>
          </div>
        </TiltCard>
      </div>

      {/* Social discovery card */}
      <div className="md:col-span-4">
        <TiltCard maxTilt={3.5} className="rounded-[26px]">
          <div className="shadow-soft flex h-full flex-col justify-between rounded-[26px] border border-border bg-card p-7">
            <div>
              <p className="font-hand text-2xl font-semibold text-brand-ink">
                come say hi online
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                Follow my code, role updates, and everyday posts.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-surface/55 px-3 py-2.5 transition-colors hover:border-brand-border hover:bg-brand-soft/65"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex size-7 items-center justify-center rounded-lg bg-brand-soft text-brand-ink transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                        <Icon className="size-3.5" />
                      </span>
                      <span className="text-xs font-semibold text-foreground">
                        {social.label}
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        {social.handle}
                      </span>
                    </span>
                    <ArrowUpRight className="size-3.5 text-ink-muted transition-colors group-hover:text-brand-ink" />
                  </a>
                );
              })}
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
  );
}
