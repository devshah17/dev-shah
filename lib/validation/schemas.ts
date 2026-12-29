import { z } from "zod";

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name is too long."),
  company: z.string().trim().max(120, "Company name is too long.").optional().or(z.literal("")),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email is too long."),
  phone: z.string().trim().max(40, "Phone number is too long.").optional().or(z.literal("")),
  service: z.enum([
    "Full Stack Development",
    "Frontend Architecture",
    "Backend & API Engineering",
    "Cloud Infrastructure & DevOps",
    "AI Integration & Automation",
    "Technical Consulting & Architecture",
    "Engineering Role / Opportunity",
  ]),
  budget: z.enum([
    "Not applicable (Full-time / Role)",
    "Exploring scope / TBD",
    "Under $5k",
    "$5k – $15k",
    "$15k – $40k",
    "$40k+",
  ]),
  timeline: z.enum([
    "Immediate / This month",
    "1 – 3 months",
    "3 – 6 months",
    "Flexible / Long-term",
  ]),
  description: z
    .string()
    .trim()
    .min(20, "Please share at least a brief summary (20+ characters).")
    .max(4000, "Description is too long."),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email is too long."),
  source: z.enum(["home", "insights", "footer", "article"]).optional().default("insights"),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
