import { describe, expect, it } from "vitest";
import { demoRequestSchema, formatZodError, newsletterSchema } from "@/lib/validators";

describe("request validators", () => {
  it("accepts a valid demo request", () => {
    const parsed = demoRequestSchema.safeParse({
      company: "Acme Hiring",
      firstName: "Mira",
      hiringVolume: "21-100",
      lastName: "Patel",
      message: "Need help with interview operations.",
      workEmail: "mira@example.com"
    });

    expect(parsed.success).toBe(true);
  });

  it("formats demo request field errors", () => {
    const parsed = demoRequestSchema.safeParse({
      company: "",
      firstName: "M",
      hiringVolume: "21-100",
      lastName: "",
      workEmail: "not-email"
    });

    expect(parsed.success).toBe(false);

    if (!parsed.success) {
      const errors = formatZodError(parsed.error);
      expect(errors.workEmail).toBe("Use a valid work email");
      expect(errors.company).toBe("Company is required");
    }
  });

  it("requires a valid newsletter email", () => {
    const parsed = newsletterSchema.safeParse({ email: "invalid" });
    expect(parsed.success).toBe(false);
  });
});
