import Link from "next/link";
import { ArrowLeft, Compass, Mail } from "lucide-react";
import { DsMonogram } from "@/components/brand/ds-monogram";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden bg-paper-glow px-5 py-24">
      <div className="mx-auto w-full max-w-lg text-center">
        <div className="mx-auto flex justify-center">
          <DsMonogram className="size-12 rounded-2xl" />
        </div>
        <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-brass">
          Page Not Found
        </p>
        <h1 className="mt-3 font-editorial text-5xl leading-[1.06] text-foreground sm:text-6xl">
          Let&apos;s get you back <em className="italic text-brand">on track.</em>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
          The page you were looking for may have moved. You can return home or
          explore selected work and consulting services below.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-92"
          >
            <ArrowLeft className="size-4" />
            Return Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            <Compass className="size-4" />
            Selected Work
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            <Mail className="size-4" />
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
