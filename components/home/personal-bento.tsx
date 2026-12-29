import { ArrowUpRight, AtSign, Camera, GitBranch, Globe, Heart, MapPin, Sparkles, Zap } from "lucide-react";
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
      {/* Main personal note — Jet Black contrast card */}
      <div className="flex flex-col justify-between rounded-[28px] bg-ink-block p-8 text-[#F6F2EA] md:col-span-7 sm:p-10">
        <div>
          <span className="font-hand text-3xl text-[#FF7A4D]">
            the human behind the code
          </span>
          <h3 className="mt-2 font-editorial text-3xl font-bold leading-[1.08] sm:text-4xl">
            I care about how software <em className="not-italic text-[#FF6A3D]">feels</em>, not just that it compiles.
          </h3>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-[#D3CDC1]">
            Most portfolios read like a stiff brochure. Truth is, I just genuinely
            enjoy building useful things from scratch—untangling a tricky backend
            bug, wiring up real-time Socket.IO events, getting payments right with
            Stripe, and polishing the screen until a real user smiles and says
            &ldquo;oh, that&apos;s smooth.&rdquo;
          </p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/12 pt-5 text-xs font-medium text-[#B8B2A6]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-[#FF6A3D]" />
            India · IST (async-friendly worldwide)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Zap className="size-3.5 text-[#FF6A3D]" />
            Direct communicator, zero buzzword fluff
          </span>
        </div>
      </div>

      {/* Bright Signal Orange snapshot card */}
      <div className="flex flex-col justify-between rounded-[28px] border-2 border-foreground bg-brand p-8 text-brand-foreground shadow-[6px_6px_0_0_var(--foreground)] md:col-span-5 dark:border-[#F6F2EA] dark:shadow-[6px_6px_0_0_#F6F2EA]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.14em]">
            Currently Into
          </span>
          <Sparkles className="size-5" />
        </div>
        <div className="my-6 space-y-2.5">
          {[
            "Building AI-powered apps with OpenAI & Gemini",
            "Real-time chat & live location experiences",
            "Scalable cloud systems & clean architecture",
            "Helping founders turn rough concepts into v1",
          ].map((item) => (
            <p
              key={item}
              className="border-b border-black/15 pb-2.5 text-sm font-semibold last:border-b-0 last:pb-0"
            >
              → {item}
            </p>
          ))}
        </div>
        <span className="font-hand text-2xl font-bold">
          always learning something new
        </span>
      </div>

      {/* Working style card */}
      <div className="rounded-[26px] border border-border bg-card p-7 md:col-span-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-ink">
          <Heart className="size-4" />
          What It&apos;s Like Working With Me
        </div>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary">
          <li>
            <strong className="text-foreground">Plain English first.</strong> No
            hiding behind jargon—clear milestones and honest trade-offs.
          </li>
          <li>
            <strong className="text-foreground">End-to-end ownership.</strong>{" "}
            UI, APIs, databases, payments, real-time, and deployment together.
          </li>
          <li>
            <strong className="text-foreground">Built to be proud of.</strong>{" "}
            Fast screens, thoughtful details, and maintainable code after launch.
          </li>
        </ul>
      </div>

      {/* Social discovery card — real human online presence */}
      <div className="flex flex-col justify-between rounded-[26px] border border-border bg-surface/85 p-7 md:col-span-7">
        <div>
          <p className="font-hand text-2xl font-semibold text-brand-ink">
            come say hi online
          </p>
          <h3 className="mt-1 font-editorial text-2xl font-bold text-foreground sm:text-3xl">
            Public work, updates &amp; everyday life.
          </h3>
          <p className="mt-2 text-sm text-ink-secondary">
            Whether you want to browse code on GitHub, connect for roles on
            LinkedIn, or catch casual updates on X and Instagram—I&apos;m right here.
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
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[3px_3px_0_0_var(--brand)]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-brand-soft text-brand-ink transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                    <Icon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-foreground">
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
