import Link from "next/link";
import { Suspense } from "react";
import { DsMonogram } from "@/components/brand/ds-monogram";
import { navItems, siteConfig } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import { CopyrightYear } from "./copyright-year";
import { BackToTopButton, FooterResumeButton } from "./footer-actions";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <DsMonogram />
              <div>
                <p className="font-heading text-base font-semibold tracking-tight text-foreground">
                  {siteConfig.name}
                </p>
                <p className="text-xs text-ink-muted">{siteConfig.role}</p>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
              Building scalable applications, architecting digital products, and
              helping teams turn complex requirements into dependable software.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-ink-secondary">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-ds-signal" />
              <span>{siteConfig.availability.label}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink-secondary transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Expertise
              </h3>
              <ul className="mt-4 space-y-2.5">
                {services.slice(0, 5).map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/expertise#${service.id}`}
                      className="text-sm text-ink-secondary transition-colors hover:text-foreground"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/contact"
                    className="text-ink-secondary transition-colors hover:text-foreground"
                  >
                    Project Enquiry
                  </Link>
                </li>
                <li>
                  <FooterResumeButton />
                </li>
                {siteConfig.contacts.linkedin ? (
                  <li>
                    <a
                      href={siteConfig.contacts.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary transition-colors hover:text-foreground"
                    >
                      LinkedIn
                    </a>
                  </li>
                ) : (
                  <li className="text-xs text-ink-muted">
                    LinkedIn · configurable
                  </li>
                )}
                {siteConfig.contacts.github ? (
                  <li>
                    <a
                      href={siteConfig.contacts.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary transition-colors hover:text-foreground"
                    >
                      GitHub
                    </a>
                  </li>
                ) : (
                  <li className="text-xs text-ink-muted">
                    GitHub · configurable
                  </li>
                )}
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
            {siteConfig.copyrightName}. All rights reserved. · {siteConfig.location}
          </p>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[11px] text-ink-muted sm:inline">
              Press ⌘K to navigate
            </span>
            <BackToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
