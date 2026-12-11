import { z } from "zod";

const optionalUrl = z.preprocess(
  (val) => (val === "" || val === null || val === undefined) ? null : val,
  z.string().url().nullable().optional()
);
const optionalString = z.string().optional().or(z.literal("")).nullable();

export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(8).max(200) });
export const profileSchema = z.object({ name: z.string().min(1).max(120), title: z.string().min(1).max(160), biography: z.string().max(5000), email: z.string().email(), phone: optionalString, location: optionalString, photoKey: optionalString, resumeKey: optionalString });
export const skillSchema = z.object({ name: z.string().min(1).max(100), category: z.string().min(1).max(80), proficiency: z.number().int().min(0).max(100), icon: z.string().max(100).optional(), displayOrder: z.number().int().default(0), published: z.boolean().default(true) });
export const experienceSchema = z.object({ position: z.string().min(1), organization: z.string().min(1), employmentType: z.string().optional(), description: z.string().min(1), startDate: z.string().min(1), endDate: z.string().optional(), currentlyWorking: z.boolean().default(false), location: z.string().optional(), published: z.boolean().default(true) });
export const projectSchema = z.object({ title: z.string().min(1), description: z.string().min(1), technologies: z.array(z.string().min(1)).default([]), imageKey: z.string().optional().nullable(), githubUrl: optionalUrl, liveUrl: optionalUrl, featured: z.boolean().default(false), displayOrder: z.number().int().default(0), published: z.boolean().default(true) });
export const educationSchema = z.object({ institution: z.string().min(1), degree: z.string().min(1), fieldOfStudy: z.string().optional(), startDate: z.string().optional(), endDate: z.string().optional(), description: z.string().optional(), published: z.boolean().default(true) });
export const certificateSchema = z.object({ 
  title: z.string().min(1), 
  issuer: z.string().min(1), 
  issueDate: optionalString,
  credentialUrl: optionalUrl, 
  fileKey: optionalString, 
  description: optionalString,
  type: z.enum(["certificate", "achievement"]).default("certificate"),
  published: z.boolean().default(true) 
});
export const socialSchema = z.object({ platform: z.string().min(1), url: z.string().url(), displayOrder: z.number().int().default(0), published: z.boolean().default(true) });
export const serviceSchema = z.object({ title: z.string().min(1).max(160), description: z.string().min(1).max(5000), features: z.string().max(2000).default(""), icon: z.string().max(80).optional().or(z.literal("")), color: z.string().max(120).optional().or(z.literal("")), imageKey: z.string().max(300).optional().or(z.literal("")), displayOrder: z.number().int().default(0), published: z.boolean().default(true) });
export const contactSchema = z.object({ name: z.string().min(1).max(120), email: z.string().email(), subject: z.string().max(160).optional(), message: z.string().min(1).max(5000) });
