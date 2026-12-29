"use client";

import { useState } from "react";
import { toast } from "sonner";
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
      toast.success(`Copied ${filename}`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Unable to copy to clipboard.");
    }
  }

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-[#121110] text-[#F6F2EA]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs text-[#D7D1C5]">
          <span className="size-2 rounded-full bg-[#ff8547]" />
          <span className="font-semibold">{filename}</span>
          {language ? (
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#B8B2A6]">
              {language}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${filename}`}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/18 px-3 py-1 text-[11px] font-medium text-[#F5F0E8] transition-colors hover:border-[#ff8547] hover:text-[#ff8a4c]"
        >
          {copied ? (
            <>
              <Check className="size-3 text-[#ff8a4c]" />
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
      <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-[#F2EDE2]">
        <code>{code}</code>
      </pre>
      {caption ? (
        <figcaption className="border-t border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs text-[#A8A296]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
