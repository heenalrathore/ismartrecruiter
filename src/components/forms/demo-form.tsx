"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { demoRequestSchema, formatZodError } from "@/lib/validators";

type FormState = {
  errors: Record<string, string>;
  message: string;
  status: "error" | "idle" | "loading" | "success";
};

const initialState: FormState = {
  errors: {},
  message: "",
  status: "idle"
};

export function DemoForm() {
  const [formState, setFormState] = useState<FormState>(initialState);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Captured before the first await — currentTarget is null by the time it resolves.
    const form = event.currentTarget;
    const parsed = demoRequestSchema.safeParse(Object.fromEntries(new FormData(form).entries()));

    if (!parsed.success) {
      setFormState({
        errors: formatZodError(parsed.error),
        message: "Please review the highlighted fields.",
        status: "error"
      });
      return;
    }

    setFormState({ errors: {}, message: "", status: "loading" });

    try {
      const response = await fetch("/api/demo", {
        body: JSON.stringify(parsed.data),
        headers: { "content-type": "application/json" },
        method: "POST"
      });
      const result = (await response.json()) as { message?: string; errors?: Record<string, string> };

      if (!response.ok) {
        setFormState({
          errors: result.errors ?? {},
          message: result.message ?? "Unable to submit the request.",
          status: "error"
        });
        return;
      }

      form.reset();
      setFormState({
        errors: {},
        message: "Thanks. Our team will follow up with a tailored walkthrough within one business day.",
        status: "success"
      });
    } catch {
      setFormState({
        errors: {},
        message: "Network issue. Please try again.",
        status: "error"
      });
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field error={formState.errors.firstName} label="First name" name="firstName" />
        <Field error={formState.errors.lastName} label="Last name" name="lastName" />
      </div>
      <Field error={formState.errors.workEmail} label="Work email" name="workEmail" type="email" />
      <Field error={formState.errors.company} label="Company" name="company" />

      <label className="grid gap-2 text-sm font-semibold text-ink-900">
        Hiring volume
        <select
          className="min-h-11 rounded-lg border border-ink-200 bg-white px-3 text-sm text-ink-900 shadow-line"
          name="hiringVolume"
          required
        >
          <option value="1-20">1-20 hires per year</option>
          <option value="21-100">21-100 hires per year</option>
          <option value="101-500">101-500 hires per year</option>
          <option value="500+">500+ hires per year</option>
        </select>
      </label>

      <label className="grid gap-2 text-sm font-semibold text-ink-900">
        What would you like to see?
        <textarea
          className="min-h-28 resize-y rounded-lg border border-ink-200 bg-white px-3 py-3 text-sm text-ink-900 shadow-line placeholder:text-ink-400"
          maxLength={500}
          name="message"
          placeholder="Tell us about your recruitment type and current tools."
        />
      </label>

      {formState.message ? (
        <p
          className={
            formState.status === "success"
              ? "rounded-lg bg-accent-100 px-4 py-3 text-sm font-semibold text-accent-700"
              : "rounded-lg bg-rose-100 px-4 py-3 text-sm font-semibold text-rose-600"
          }
          role="status"
        >
          {formState.message}
        </p>
      ) : null}

      <Button
        disabled={formState.status === "loading"}
        icon={<Send aria-hidden="true" className="size-4" />}
        size="lg"
        type="submit"
      >
        {formState.status === "loading" ? "Sending…" : "Get a Demo"}
      </Button>

      <p className="text-xs text-ink-500">
        By submitting, you agree to be contacted about ObliqAI Recruiter. No credit card required.
      </p>
    </form>
  );
}

type FieldProps = {
  error?: string | undefined;
  label: string;
  name: string;
  type?: string;
};

function Field({ error, label, name, type = "text" }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink-900">
      {label}
      <input
        aria-invalid={error ? true : undefined}
        className="min-h-11 rounded-lg border border-ink-200 bg-white px-3 text-sm text-ink-900 shadow-line"
        name={name}
        required
        type={type}
      />
      {error ? <span className="text-xs font-semibold text-rose-600">{error}</span> : null}
    </label>
  );
}
