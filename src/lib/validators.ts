import { z } from "zod";

export const demoRequestSchema = z.object({
  firstName: z.string().trim().min(2, "First name is required").max(80),
  lastName: z.string().trim().min(2, "Last name is required").max(80),
  workEmail: z.string().trim().email("Use a valid work email").max(160),
  company: z.string().trim().min(2, "Company is required").max(120),
  hiringVolume: z.enum(["1-20", "21-100", "101-500", "500+"]),
  message: z.string().trim().max(500, "Keep the note under 500 characters").optional().default("")
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Use a valid email").max(160)
});

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;

export function formatZodError(error: z.ZodError): Record<string, string> {
  return error.issues.reduce<Record<string, string>>((accumulator, issue) => {
    const key = issue.path.join(".") || "form";
    if (!accumulator[key]) {
      accumulator[key] = issue.message;
    }
    return accumulator;
  }, {});
}
