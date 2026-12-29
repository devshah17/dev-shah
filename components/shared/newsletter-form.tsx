"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import {
  newsletterSchema,
  type NewsletterFormValues,
  type NewsletterInput,
} from "@/lib/validation/schemas";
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
  const [serverBanner, setServerBanner] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormValues, unknown, NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "", source, website: "" },
    mode: "onSubmit",
  });

  async function onSubmit(values: NewsletterInput) {
    setServerBanner(null);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        const msg = payload.error ?? "Please enter a valid email address.";
        setServerBanner({ type: "error", message: msg });
        toast.error(msg);
        return;
      }

      const successMsg =
        payload.message ??
        "Thank you for subscribing. I'll share occasional practical essays on product engineering and technology.";
      setServerBanner({ type: "success", message: successMsg });
      toast.success("Subscribed!");
      reset({ email: "", source, website: "" });
    } catch {
      const msg = "Unable to submit right now. Please try again in a moment.";
      setServerBanner({ type: "error", message: msg });
      toast.error(msg);
    }
  }

  const errorMessage =
    errors.email?.message ??
    (serverBanner?.type === "error" ? serverBanner.message : null);

  return (
    <div className={cn("w-full", className)}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={cn(
          "flex gap-2.5",
          compact ? "flex-col sm:flex-row" : "flex-col sm:flex-row",
        )}
        noValidate
      >
        {/* Honeypot field hidden from human visitors */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor={`newsletter-website-${source}`}>Website</label>
          <input
            id={`newsletter-website-${source}`}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <label className="relative flex-1">
          <span className="sr-only">Email address</span>
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={
              errorMessage ? `newsletter-error-${source}` : undefined
            }
            className="h-11 w-full rounded-full border border-input bg-background pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/20 aria-invalid:border-destructive"
            {...register("email")}
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-brand-shiny inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-3.5 animate-spin" />
              Joining...
            </>
          ) : (
            <>
              Subscribe
              <ArrowRight className="size-3.5" />
            </>
          )}
        </button>
      </form>

      {serverBanner?.type === "success" ? (
        <p
          role="status"
          className="mt-3 flex items-start gap-2 text-xs text-brand-ink"
        >
          <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" />
          <span>{serverBanner.message}</span>
        </p>
      ) : null}

      {errorMessage ? (
        <p
          id={`newsletter-error-${source}`}
          role="alert"
          className="mt-2.5 text-xs text-destructive"
        >
          {errorMessage}
        </p>
      ) : null}

      {!serverBanner && !errorMessage ? (
        <p className="mt-2.5 text-xs text-ink-muted">
          Thoughtful essays on building better software. Zero spam, unsubscribe anytime.
        </p>
      ) : null}
    </div>
  );
}
