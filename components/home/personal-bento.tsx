import {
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

export function PersonalBento() {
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
      {/* Main personal note — Warm white elevated card */}
      <div className="shadow-soft flex flex-col justify-between rounded-[28px] border border-border bg-card p-8 sm:p-10 md:col-span-7">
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
            India · IST (async-friendly worldwide)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Zap className="size-3.5 text-brand-bright" />
            Direct communicator, zero buzzword fluff
          </span>
        </div>
      </div>

      {/* Soft warm apricot card — luminous & refined */}
      <div className="flex flex-col justify-between rounded-[28px] border border-brand-border bg-gradient-to-br from-[#FFF4EF] via-[#FFF0E8] to-[#FDE4D8] p-8 text-foreground md:col-span-5 dark:border-brand-border dark:from-[#261B16] dark:via-[#221814] dark:to-[#1C1714]">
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

      {/* Working style card */}
      <div className="shadow-soft rounded-[26px] border border-border bg-card p-7 md:col-span-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink">
          <Heart className="size-4" />
          What It&apos;s Like Working With Me
        </div>
        <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-ink-secondary">
          <li>
            <strong className="font-semibold text-foreground">
              Plain English first.
            </strong>{" "}
            Clear milestones and honest trade-offs instead of jargon.
          </li>
          <li>
            <strong className="font-semibold text-foreground">
              End-to-end ownership.
            </strong>{" "}
            UI, APIs, databases, payments, real-time, and deployment together.
          </li>
          <li>
            <strong className="font-semibold text-foreground">
              Built to be proud of.
            </strong>{" "}
            Fast screens, thoughtful details, and maintainable code after launch.
          </li>
        </ul>
      </div>

      {/* Social discovery card */}
      <div className="shadow-soft flex flex-col justify-between rounded-[26px] border border-border bg-card p-7 md:col-span-7">
        <div>
          <p className="font-hand text-2xl font-semibold text-brand-ink">
            come say hi online
          </p>
          <h3 className="mt-1 font-editorial text-2xl font-bold text-foreground sm:text-3xl">
            Public work, updates &amp; everyday life.
          </h3>
          <p className="mt-2 text-sm text-ink-secondary">
            Browse code on GitHub, connect for roles on LinkedIn, or catch
            casual updates on X and Instagram.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/55 px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-brand-border hover:bg-brand-soft/65"
              >
                <span className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-brand-soft text-brand-ink transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                    <Icon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">
                      {social.label}
                    </span>
                    <span className="block text-xs text-ink-muted">
                      {social.handle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="size-4 text-ink-muted transition-colors group-hover:text-brand-ink" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
