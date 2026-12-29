"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  ENQUIRY_BUDGETS,
  ENQUIRY_SERVICES,
  ENQUIRY_TIMELINES,
  enquirySchema,
  type EnquiryInput,
} from "@/lib/validation/schemas";
import { cn } from "@/lib/utils";

const INITIAL_VALUES: EnquiryInput = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "Full Stack Development",
  budget: "Exploring scope / TBD",
  timeline: "1 – 3 months",
  description: "",
  website: "",
};

const MAX_DESCRIPTION = 4000;

export function EnquiryForm() {
  const [serverBanner, setServerBanner] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: INITIAL_VALUES,
    mode: "onTouched",
  });

  const descriptionValue = useWatch({ control, name: "description" }) ?? "";

  async function onSubmit(values: EnquiryInput) {
    setServerBanner(null);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fields?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fields) {
          for (const [key, message] of Object.entries(payload.fields)) {
            if (key in INITIAL_VALUES) {
              setError(key as keyof EnquiryInput, {
                type: "server",
                message,
              });
            }
          }
        }
        const errMsg =
          payload.error ?? "Please double-check your details and try again.";
        setServerBanner({ type: "error", message: errMsg });
        toast.error(errMsg);
        return;
      }

      const successMsg =
        payload.message ??
        "Thank you for reaching out. Your enquiry has been received.";
      setServerBanner({ type: "success", message: successMsg });
      toast.success("Enquiry received!");
      reset(INITIAL_VALUES);
    } catch {
      const networkError =
        "We couldn't submit your message just now. Please try again.";
      setServerBanner({ type: "error", message: networkError });
      toast.error(networkError);
    }
  }

  const inputClass =
    "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/20 aria-invalid:border-destructive";
  const labelClass = "mb-1.5 block text-xs font-semibold text-foreground";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-[28px] border border-border bg-card p-7 sm:p-9"
      noValidate
    >
      <div className="border-b border-border pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
          Project or Role Inquiry
        </p>
        <h2 className="mt-1.5 font-editorial text-3xl text-foreground">
          Tell me a little about what you&apos;re building
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          Whether it&apos;s a new product, consulting engagement, or engineering role.
        </p>
      </div>

      {/* Honeypot field hidden from human visitors */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Your Name <span className="text-brand">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            autoComplete="name"
            placeholder="Alex Morgan"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            className={inputClass}
            {...register("name")}
          />
          {errors.name?.message ? (
            <p id="enquiry-name-error" className="mt-1 text-xs text-destructive">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-company" className={labelClass}>
            Company / Team
          </label>
          <input
            id="enquiry-company"
            type="text"
            autoComplete="organization"
            placeholder="Optional"
            aria-invalid={Boolean(errors.company)}
            className={inputClass}
            {...register("company")}
          />
          {errors.company?.message ? (
            <p className="mt-1 text-xs text-destructive">{errors.company.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Work or Personal Email <span className="text-brand">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className={inputClass}
            {...register("email")}
          />
          {errors.email?.message ? (
            <p id="enquiry-email-error" className="mt-1 text-xs text-destructive">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            Phone or WhatsApp
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            autoComplete="tel"
            placeholder="Optional"
            aria-invalid={Boolean(errors.phone)}
            className={inputClass}
            {...register("phone")}
          />
          {errors.phone?.message ? (
            <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="enquiry-service" className={labelClass}>
            How Can I Help? <span className="text-brand">*</span>
          </label>
          <select
            id="enquiry-service"
            className={cn(inputClass, "cursor-pointer")}
            {...register("service")}
          >
            {ENQUIRY_SERVICES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-budget" className={labelClass}>
            Estimated Budget
          </label>
          <select
            id="enquiry-budget"
            className={cn(inputClass, "cursor-pointer")}
            {...register("budget")}
          >
            {ENQUIRY_BUDGETS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-timeline" className={labelClass}>
            Target Timeline
          </label>
          <select
            id="enquiry-timeline"
            className={cn(inputClass, "cursor-pointer")}
            {...register("timeline")}
          >
            {ENQUIRY_TIMELINES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label htmlFor="enquiry-description" className="text-xs font-semibold text-foreground">
            How Can We Work Together? <span className="text-brand">*</span>
          </label>
          <span
            className={cn(
              "text-[11px] tabular-nums",
              descriptionValue.length > MAX_DESCRIPTION
                ? "text-destructive"
                : "text-ink-muted",
            )}
          >
            {descriptionValue.length}/{MAX_DESCRIPTION}
          </span>
        </div>
        <textarea
          id="enquiry-description"
          rows={5}
          placeholder="Share your goals, product stage, role overview, or any context that would help me prepare a useful reply..."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? "enquiry-description-error" : undefined
          }
          className="w-full resize-y rounded-xl border border-input bg-background p-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/20 aria-invalid:border-destructive"
          {...register("description")}
        />
        {errors.description?.message ? (
          <p
            id="enquiry-description-error"
            className="mt-1 text-xs text-destructive"
          >
            {errors.description.message}
          </p>
        ) : null}
      </div>

      {serverBanner?.type === "success" ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-2xl border border-brand-border bg-brand-soft p-4 text-sm leading-relaxed text-brand-ink"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          <span>{serverBanner.message}</span>
        </div>
      ) : null}

      {serverBanner?.type === "error" ? (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-xs text-destructive"
        >
          {serverBanner.message}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-ink-muted">
          Your information stays private and is never shared.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-brand-shiny inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Enquiry
              <ArrowRight className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
