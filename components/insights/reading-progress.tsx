"use client";

import { useEffect, useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 right-0 top-16 z-30 h-[2px] bg-transparent"
    >
      <div
        className="h-full bg-brand transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function ShareArticleButton() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures.
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-ink-secondary transition-colors hover:border-foreground/25 hover:text-foreground"
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-emerald-500" />
          Link copied
        </>
      ) : (
        <>
          <Share2 className="size-3.5" />
          Copy link
        </>
      )}
    </button>
  );
}
