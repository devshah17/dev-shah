import { z } from "zod";

export const ENQUIRY_SERVICES = [
  "Full Stack Development",
  "Frontend Architecture",
  "Backend & API Engineering",
  "Cloud Infrastructure & DevOps",
  "AI Integration & Automation",
  "Technical Consulting & Architecture",
  "Engineering Role / Opportunity",
] as const;

export const ENQUIRY_BUDGETS = [
  "Exploring scope / TBD",
  "Not applicable (Full-time / Role)",
  "Under $5k",
  "$5k – $15k",
  "$15k – $40k",
  "$40k+",
] as const;

export const ENQUIRY_TIMELINES = [
  "Immediate / This month",
  "1 – 3 months",
  "3 – 6 months",
  "Flexible / Long-term",
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name is too long."),
  company: z
    .string()
    .trim()
    .max(120, "Company name is too long.")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email is too long."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  service: z.enum(ENQUIRY_SERVICES),
  budget: z.enum(ENQUIRY_BUDGETS),
  timeline: z.enum(ENQUIRY_TIMELINES),
  description: z
    .string()
    .trim()
    .min(20, "Please share at least a brief summary (20+ characters).")
    .max(4000, "Description is too long."),
  // Anti-spam honeypot field — should remain empty for human visitors.
  website: z.string().max(200).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email is too long."),
  source: z
    .enum(["home", "insights", "footer", "article"])
    .optional()
    .default("insights"),
  // Anti-spam honeypot field — should remain empty for human visitors.
  website: z.string().max(200).optional().or(z.literal("")),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type NewsletterFormValues = z.input<typeof newsletterSchema>;

export const assistantQuestionSchema = z.object({
  question: z
    .string()
    .trim()
    .min(1, "Please enter a question.")
    .max(600, "Please keep your question under 600 characters."),
});

export type AssistantQuestionInput = z.infer<typeof assistantQuestionSchema>;
