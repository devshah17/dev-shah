"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  source: "home" | "insights" | "footer" | "article";
  compact?: boolean;
  className?: string;
}

export function NewsletterForm({
  source,
  compact = false,
  className,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setMessage(payload.error ?? "Please enter a valid email address.");
        return;
      }

      setStatus("success");
      setMessage(
        payload.message ??
          "Thank you for subscribing. I'll share occasional practical essays on product engineering and technology.",
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Unable to submit right now. Please try again in a moment.");
    }
  }

  return (
    <div className={cn("w-full", className)}>
      <form
        onSubmit={handleSubmit}
        className={cn(
          "flex gap-2.5",
          compact ? "flex-col sm:flex-row" : "flex-col sm:flex-row",
        )}
        noValidate
      >
        <label className="relative flex-1">
          <span className="sr-only">Email address</span>
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="you@company.com"
            className="h-11 w-full rounded-full border border-input bg-background pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/20"
          />
        </label>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-foreground bg-brand px-5 text-sm font-bold text-brand-foreground transition-all hover:-translate-y-0.5 disabled:opacity-60 dark:border-[#F6F2EA]"
        >
          {status === "submitting" ? "Joining..." : "Subscribe"}
          <ArrowRight className="size-3.5" />
        </button>
      </form>

      {status === "success" ? (
        <p className="mt-3 flex items-start gap-2 text-xs text-brand">
          <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" />
          <span>{message}</span>
        </p>
      ) : null}

      {status === "error" ? (
        <p className="mt-2.5 text-xs text-destructive">{message}</p>
      ) : null}

      {status === "idle" ? (
        <p className="mt-2.5 text-xs text-ink-muted">
          Thoughtful essays on building better software. Zero spam, unsubscribe anytime.
        </p>
      ) : null}
    </div>
  );
}
