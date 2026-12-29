"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string"
      ? error.digest
      : null;

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[760px] flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
      <p className="font-hand text-3xl font-semibold text-brand-ink">
        something hiccuped
      </p>
      <h1 className="mt-2 font-editorial text-4xl font-bold leading-tight text-foreground sm:text-5xl">
        We hit an unexpected snag.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
        Try reloading this view. If the issue keeps happening, head back home or
        reach out directly.
      </p>
      {digest ? (
        <p className="mt-3 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-ink-muted">
          Ref: {digest}
        </p>
      ) : null}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="btn-brand-shiny inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-semibold transition-all hover:-translate-y-0.5"
        >
          <RotateCcw className="size-4" />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:border-brand-border hover:text-brand-ink"
        >
          <ArrowLeft className="size-4" />
          Back home
        </Link>
      </div>
    </section>
  );
}
