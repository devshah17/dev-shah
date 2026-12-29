"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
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
        "overflow-hidden rounded-2xl border border-border bg-[#17211E] text-[#F2EFE9]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs text-[#C7D1CD]">
          <span className="font-medium">{filename}</span>
          {language ? (
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#B6C2BD]">
              {language}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${filename}`}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-[#E5E0D6] transition-colors hover:bg-white/10"
        >
          {copied ? (
            <>
              <Check className="size-3 text-[#7FD3C4]" />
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
      <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-[#EBE7DF]">
        <code>{code}</code>
      </pre>
      {caption ? (
        <figcaption className="border-t border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs text-[#AEBAB5]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
