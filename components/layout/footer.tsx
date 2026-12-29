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
    <footer className="bg-ink-block text-ink-block-foreground">
      <div className="mx-auto max-w-[1240px] px-5 pb-12 pt-16 sm:px-8 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-3">
              <DsMonogram className="shadow-none" />
              <div>
                <p className="font-editorial text-2xl font-bold leading-none text-[#F6F2EA]">
                  {siteConfig.name}
                </p>
                <p className="mt-1 text-xs text-[#A6A094]">
                  {siteConfig.role}
                </p>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#CBC5B9]">
              Building fast web apps, real-time platforms, and smart AI tools
              with care—based in India, working happily with teams worldwide.
            </p>
            <span className="font-hand block text-2xl text-[#FF7A4D]">
              always happy to chat over a good idea ↗
            </span>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8F897D]">
                Explore
              </h3>
              <ul className="mt-4 space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#D7D1C5] transition-colors hover:text-[#FF7A4D]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8F897D]">
                What I Build
              </h3>
              <ul className="mt-4 space-y-3">
                {services.slice(0, 5).map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/expertise#${service.id}`}
                      className="text-sm text-[#D7D1C5] transition-colors hover:text-[#FF7A4D]"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#8F897D]">
                Around the Web
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-semibold text-[#FF7A4D] transition-opacity hover:opacity-80"
                  >
                    Say Hello
                    <ArrowUpRight className="size-3.5" />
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
                      className="text-[#D7D1C5] transition-colors hover:text-[#FF7A4D]"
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
                      className="text-[#D7D1C5] transition-colors hover:text-[#FF7A4D]"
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
                      className="text-[#D7D1C5] transition-colors hover:text-[#FF7A4D]"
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
                      className="text-[#D7D1C5] transition-colors hover:text-[#FF7A4D]"
                    >
                      Instagram
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#9C968A]">
            &copy;{" "}
            <Suspense fallback={2026}>
              <CopyrightYear />
            </Suspense>{" "}
            {siteConfig.copyrightName} · Designed &amp; built in India
          </p>
          <BackToTopButton className="rounded-full border-white/18 bg-white/8 px-4 text-[#F6F2EA] hover:border-[#FF7A4D] hover:bg-white/14 hover:text-white" />
        </div>
      </div>
    </footer>
  );
}
