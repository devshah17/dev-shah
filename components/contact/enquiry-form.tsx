"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { enquirySchema, type EnquiryInput } from "@/lib/validation/schemas";

const SERVICE_OPTIONS: EnquiryInput["service"][] = [
  "Full Stack Development",
  "Frontend Architecture",
  "Backend & API Engineering",
  "Cloud Infrastructure & DevOps",
  "AI Integration & Automation",
  "Technical Consulting & Architecture",
  "Engineering Role / Opportunity",
];

const BUDGET_OPTIONS: EnquiryInput["budget"][] = [
  "Exploring scope / TBD",
  "Not applicable (Full-time / Role)",
  "Under $5k",
  "$5k – $15k",
  "$15k – $40k",
  "$40k+",
];

const TIMELINE_OPTIONS: EnquiryInput["timeline"][] = [
  "Immediate / This month",
  "1 – 3 months",
  "3 – 6 months",
  "Flexible / Long-term",
];

const INITIAL_FORM: EnquiryInput = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "Full Stack Development",
  budget: "Exploring scope / TBD",
  timeline: "1 – 3 months",
  description: "",
};

export function EnquiryForm() {
  const [form, setForm] = useState<EnquiryInput>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  function updateField<K extends keyof EnquiryInput>(
    key: K,
    value: EnquiryInput[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage("");

    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "");
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields below.");
      return;
    }

    setStatus("submitting");
    setFieldErrors({});

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
        referenceId?: string;
        fields?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setFieldErrors(payload.fields ?? {});
        setServerMessage(payload.error ?? "Unable to submit enquiry right now.");
        return;
      }

      setStatus("success");
      setServerMessage(
        payload.message ??
          "Enquiry payload validated successfully. Connect MongoDB + Resend in Phase 2 to persist leads and dispatch email notifications.",
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setServerMessage("Network error while validating enquiry. Please try again.");
    }
  }

  const inputClass =
    "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/25";
  const labelClass = "mb-1.5 block text-xs font-medium text-foreground";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-8"
      noValidate
    >
      <div className="border-b border-border pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
          Consulting &amp; Opportunity Intake
        </p>
        <h2 className="mt-1.5 font-heading text-2xl font-semibold tracking-tight text-foreground">
          Share your project or role details
        </h2>
        <p className="mt-1 text-xs text-ink-muted">
          Validated client- and server-side with Zod. Phase 2 wires MongoDB lead
          storage and Resend email alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Name <span className="text-brand">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
          {fieldErrors.name ? (
            <p className="mt-1 text-xs text-destructive">{fieldErrors.name}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-company" className={labelClass}>
            Company / Organization
          </label>
          <input
            id="enquiry-company"
            type="text"
            value={form.company}
            onChange={(event) => updateField("company", event.target.value)}
            placeholder="Optional"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Email <span className="text-brand">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
          {fieldErrors.email ? (
            <p className="mt-1 text-xs text-destructive">{fieldErrors.email}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            Phone / WhatsApp
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="Optional (with country code)"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <label htmlFor="enquiry-service" className={labelClass}>
            Service / Topic <span className="text-brand">*</span>
          </label>
          <select
            id="enquiry-service"
            value={form.service}
            onChange={(event) =>
              updateField("service", event.target.value as EnquiryInput["service"])
            }
            className={`${inputClass} cursor-pointer`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-budget" className={labelClass}>
            Budget Range
          </label>
          <select
            id="enquiry-budget"
            value={form.budget}
            onChange={(event) =>
              updateField("budget", event.target.value as EnquiryInput["budget"])
            }
            className={`${inputClass} cursor-pointer`}
          >
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-timeline" className={labelClass}>
            Timeline
          </label>
          <select
            id="enquiry-timeline"
            value={form.timeline}
            onChange={(event) =>
              updateField("timeline", event.target.value as EnquiryInput["timeline"])
            }
            className={`${inputClass} cursor-pointer`}
          >
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-description" className={labelClass}>
          Project / Role Description <span className="text-brand">*</span>
        </label>
        <textarea
          id="enquiry-description"
          rows={5}
          required
          value={form.description}
          onChange={(event) => updateField("description", event.target.value)}
          placeholder="Outline your goals, current stack or product stage, key deliverables, or role details..."
          className="w-full resize-y rounded-lg border border-input bg-background p-3 text-sm text-foreground outline-none transition-colors placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/25"
        />
        {fieldErrors.description ? (
          <p className="mt-1 text-xs text-destructive">
            {fieldErrors.description}
          </p>
        ) : null}
      </div>

      {status === "success" ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-800 dark:text-emerald-300">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          <span>{serverMessage}</span>
        </div>
      ) : null}

      {status === "error" && serverMessage ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-xs text-destructive">
          {serverMessage}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="text-[11px] text-ink-muted">
          Endpoint: <code className="font-mono">POST /api/enquiries</code>
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          <Send className="size-4" />
          {status === "submitting" ? "Sending..." : "Submit Enquiry"}
        </button>
      </div>
    </form>
  );
}
