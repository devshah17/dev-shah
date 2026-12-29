import Link from "next/link";
import { ArrowLeft, Compass, FolderKanban, Mail } from "lucide-react";
import { DsMonogram } from "@/components/brand/ds-monogram";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden px-4 py-20 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid mask-radial-fade opacity-55"
      />
      <div className="relative mx-auto w-full max-w-xl text-center">
        <div className="mx-auto flex justify-center">
          <DsMonogram className="size-12 rounded-xl" />
        </div>

        <p className="mt-7 font-mono text-xs uppercase tracking-[0.2em] text-brand">
          HTTP 404 · Route Not Resolved
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          This endpoint doesn&apos;t exist.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
          The page you requested may have moved or been renamed. Jump back to a
          known route below or press{" "}
          <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px] text-foreground">
            ⌘K
          </kbd>{" "}
          to search the site.
        </p>

        <div className="mx-auto mt-7 max-w-md rounded-xl border border-border bg-[#0E1015] p-4 text-left font-mono text-xs text-zinc-300">
          <p className="text-zinc-500">$ resolve-route --strict</p>
          <p className="mt-1 text-rose-400">
            ERR_NOT_FOUND: no handler matched requested path
          </p>
          <p className="mt-1 text-indigo-300">
            hint: try / · /about · /expertise · /projects · /insights · /contact
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ArrowLeft className="size-4" />
            Back Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <FolderKanban className="size-4" />
            Projects
          </Link>
          <Link
            href="/expertise"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Compass className="size-4" />
            Expertise
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Mail className="size-4" />
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
