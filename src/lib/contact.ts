import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Website Design & Development",
  "Consultancy & Automation",
  "Database & Cloud",
  "Marketing, Branding & SEO",
  "Not sure yet",
] as const;

export const BUDGET_OPTIONS = ["Under $2,500", "$2,500 – $7,500", "$7,500 – $20,000", "$20,000+"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  company: z.string().trim().max(120).optional().default(""),
  country: z.string().trim().max(80).optional().default(""),
  service: z.string().trim().max(80).optional().default(""),
  budget: z.string().trim().max(40).optional().default(""),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(2000),
  trap: z.string().max(200).optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
