import { z } from "zod";
export const INTERESTS = [
  "Staffing Solutions",
  "Engineering Services",
  "Business Collaboration",
  "General Inquiry",
] as const;
export const EXPERTISE = [
  "Information Technology",
  "Engineering & Industrial",
  "Industrial Engineering",
  "Other",
] as const;
export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const name = z.string().trim().min(2, "Please enter your full name.").max(100);
const email = z.string().trim().email("Please enter a valid email address.").max(255);
const phone = z
  .string()
  .trim()
  .min(7, "Please enter a phone number.")
  .max(30)
  .regex(/^[+\d\s().-]+$/, "Please enter a valid phone number.");
const privacy = z.literal(true, {
  errorMap: () => ({ message: "Please agree to the Privacy Policy." }),
});
export const inquirySchema = z.object({
  full_name: name,
  company: z.string().trim().min(1, "Please enter your company.").max(150),
  email,
  phone,
  interest: z.enum(INTERESTS),
  message: z.string().trim().min(5, "Please tell us what you are looking for.").max(2000),
  privacy_consent: privacy,
});
export const candidateSchema = z.object({
  full_name: name,
  email,
  phone,
  location: z.string().trim().min(2, "Please enter your current location.").max(150),
  expertise: z.enum(EXPERTISE),
  privacy_consent: privacy,
});
export function validateResumeMeta(name: string, size: number) {
  if (!/\.(pdf|docx)$/i.test(name)) return "Please upload a PDF or DOCX resume.";
  if (size <= 0 || size > MAX_RESUME_BYTES) return "Please choose a resume up to 5 MB.";
  return null;
}
