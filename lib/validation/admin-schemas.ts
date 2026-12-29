import { z } from "zod";

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter a valid admin email."),
  password: z.string().min(1, "Enter your admin password.").max(200),
});

export const adminEnquiryUpdateSchema = z.object({
  status: z
    .enum(["new", "contacted", "in_discussion", "converted", "rejected"])
    .optional(),
  internalNotes: z.string().max(4000).optional(),
});

export const adminSubscriberUpdateSchema = z.object({
  active: z.boolean(),
});

export const adminSettingsSchema = z.object({
  name: z.string().trim().min(1).max(100),
  role: z.string().trim().min(1).max(200),
  headline: z.string().trim().min(1).max(240),
  location: z.string().trim().min(1).max(120),
  availabilityMode: z.enum([
    "consulting_and_roles",
    "consulting_only",
    "open_to_roles",
    "booked",
  ]),
  availabilityLabel: z.string().trim().min(1).max(160),
  experienceDisplayValue: z.string().trim().min(1).max(60),
  email: z.string().trim().max(180).nullable().optional(),
  linkedin: z.string().trim().max(300).nullable().optional(),
  github: z.string().trim().max(300).nullable().optional(),
  instagram: z.string().trim().max(300).nullable().optional(),
  x: z.string().trim().max(300).nullable().optional(),
  whatsapp: z.string().trim().max(300).nullable().optional(),
  calendly: z.string().trim().max(300).nullable().optional(),
  seoTitle: z.string().trim().max(200).optional(),
  seoDescription: z.string().trim().max(400).optional(),
});

export const adminTestimonialSchema = z.object({
  authorName: z.string().trim().min(2).max(120),
  authorRole: z.string().trim().min(2).max(120),
  company: z.string().trim().min(1).max(120),
  quote: z.string().trim().min(10).max(2000),
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
});

export const adminProjectToggleSchema = z.object({
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  liveUrl: z.string().trim().max(300).nullable().optional(),
  repoUrl: z.string().trim().max(300).nullable().optional(),
});

export const adminPostToggleSchema = z.object({
  featured: z.boolean().optional(),
  status: z.enum(["draft", "published", "scheduled"]).optional(),
});
