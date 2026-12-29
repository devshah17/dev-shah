"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  filename: string;
  language?: string;
  code: string;
  caption?: string;
  className?: string;
}

export function CodeBlock({
  filename,
  language,
  code,
  caption,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  }

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-[#0E1015] text-zinc-100",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
          <Terminal className="size-3.5 text-indigo-400" strokeWidth={1.75} />
          <span>{filename}</span>
          {language ? (
            <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-zinc-400">
              {language}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${filename}`}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/10 px-2 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="size-3 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="size-3" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-zinc-200">
        <code>{code}</code>
      </pre>
      {caption ? (
        <figcaption className="border-t border-white/10 bg-white/[0.02] px-4 py-2 text-xs text-zinc-400">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
