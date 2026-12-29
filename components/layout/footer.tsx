import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { DsMonogram } from "@/components/brand/ds-monogram";
import { navItems } from "@/lib/data/site";
import type { SiteConfig } from "@/lib/types/portfolio";
import { services } from "@/lib/data/services";
import { CopyrightYear } from "./copyright-year";
import {
  BackToTopButton,
  BookMeetButton,
  FooterResumeButton,
} from "./footer-actions";

export function Footer({ siteConfig }: { siteConfig: SiteConfig }) {
  return (
    <footer className="border-t border-border bg-surface/75">
      <div className="mx-auto max-w-[1240px] px-5 pb-12 pt-16 sm:px-8 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-3">
              <DsMonogram />
              <div>
                <p className="font-editorial text-xl font-bold leading-none text-foreground">
                  {siteConfig.name}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{siteConfig.role}</p>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
              Building thoughtful web apps, real-time platforms, and practical AI
              tools—based in India, working happily with teams worldwide.
            </p>
            <span className="font-hand block text-2xl text-brand-ink">
              always happy to chat over a good idea ↗
            </span>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Explore
              </h3>
              <ul className="mt-4 space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink-secondary transition-colors hover:text-brand-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                What I Build
              </h3>
              <ul className="mt-4 space-y-3">
                {services.slice(0, 5).map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/expertise#${service.id}`}
                      className="text-sm text-ink-secondary transition-colors hover:text-brand-ink"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Around the Web
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-semibold text-brand-ink transition-opacity hover:opacity-80"
                  >
                    Say Hello
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </li>
                {siteConfig.contacts.calendly ? (
                  <li>
                    <BookMeetButton label="Book a 30-min Meet" variant="footer" />
                  </li>
                ) : null}
                <li>
                  <FooterResumeButton />
                </li>
                {siteConfig.contacts.linkedin ? (
                  <li>
                    <a
                      href={siteConfig.contacts.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary transition-colors hover:text-brand-ink"
                    >
                      LinkedIn
                    </a>
                  </li>
                ) : null}
                {siteConfig.contacts.github ? (
                  <li>
                    <a
                      href={siteConfig.contacts.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary transition-colors hover:text-brand-ink"
                    >
                      GitHub
                    </a>
                  </li>
                ) : null}
                {siteConfig.contacts.x ? (
                  <li>
                    <a
                      href={siteConfig.contacts.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary transition-colors hover:text-brand-ink"
                    >
                      X (Twitter)
                    </a>
                  </li>
                ) : null}
                {siteConfig.contacts.instagram ? (
                  <li>
                    <a
                      href={siteConfig.contacts.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary transition-colors hover:text-brand-ink"
                    >
                      Instagram
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted">
            &copy;{" "}
            <Suspense fallback={2026}>
              <CopyrightYear />
            </Suspense>{" "}
            {siteConfig.copyrightName} · Built with care in India
          </p>
          <BackToTopButton className="rounded-full px-4" />
        </div>
      </div>
    </footer>
  );
}
