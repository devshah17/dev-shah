import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { DsMonogram } from "@/components/brand/ds-monogram";
import { navItems, siteConfig } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import { CopyrightYear } from "./copyright-year";
import { BackToTopButton, FooterResumeButton } from "./footer-actions";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/65">
      <div className="mx-auto max-w-[1220px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-3">
              <DsMonogram />
              <div>
                <p className="font-editorial text-2xl leading-none text-foreground">
                  {siteConfig.name}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{siteConfig.role}</p>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
              Partnering with founders, businesses, and engineering teams to
              design, architect, and launch dependable digital products.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-border/70 bg-brand-soft px-3.5 py-1.5 text-xs font-medium text-brand">
              <span className="size-1.5 rounded-full bg-brand animate-ds-signal" />
              <span>{siteConfig.availability.label}</span>
            </div>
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
                      className="text-sm text-ink-secondary transition-colors hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Services
              </h3>
              <ul className="mt-4 space-y-3">
                {services.slice(0, 5).map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/expertise#${service.id}`}
                      className="text-sm text-ink-secondary transition-colors hover:text-brand"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Get in Touch
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-medium text-brand transition-opacity hover:opacity-80"
                  >
                    Start a Conversation
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </li>
                <li>
                  <FooterResumeButton />
                </li>
                {siteConfig.contacts.email ? (
                  <li>
                    <a
                      href={`mailto:${siteConfig.contacts.email}`}
                      className="text-ink-secondary transition-colors hover:text-brand"
                    >
                      {siteConfig.contacts.email}
                    </a>
                  </li>
                ) : null}
                {siteConfig.contacts.linkedin ? (
                  <li>
                    <a
                      href={siteConfig.contacts.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary transition-colors hover:text-brand"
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
                      className="text-ink-secondary transition-colors hover:text-brand"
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
                      className="text-ink-secondary transition-colors hover:text-brand"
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
                      className="text-ink-secondary transition-colors hover:text-brand"
                    >
                      Instagram
                    </a>
                  </li>
                ) : null}
                <li className="text-xs text-ink-muted">
                  Based in {siteConfig.location} · Available worldwide
                </li>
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
            {siteConfig.copyrightName}. All rights reserved.
          </p>
          <BackToTopButton className="rounded-full px-4" />
        </div>
      </div>
    </footer>
  );
}
