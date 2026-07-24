"use client";

import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatZodError, newsletterSchema } from "@/lib/validators";

type NewsletterState = {
  error: string;
  message: string;
  status: "error" | "idle" | "loading" | "success";
};

type NewsletterFormProps = {
  className?: string;
};

export function NewsletterForm({ className }: NewsletterFormProps) {
  const [state, setState] = useState<NewsletterState>({ error: "", message: "", status: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Captured before the first await — currentTarget is null by the time it resolves.
    const form = event.currentTarget;
    const parsed = newsletterSchema.safeParse(Object.fromEntries(new FormData(form).entries()));

    if (!parsed.success) {
      setState({
        error: formatZodError(parsed.error).email ?? "Use a valid email",
        message: "",
        status: "error"
      });
      return;
    }

    setState({ error: "", message: "", status: "loading" });

    try {
      const response = await fetch("/api/newsletter", {
        body: JSON.stringify(parsed.data),
        headers: { "content-type": "application/json" },
        method: "POST"
      });

      if (!response.ok) {
        setState({ error: "Unable to subscribe right now.", message: "", status: "error" });
        return;
      }

      form.reset();
      setState({ error: "", message: "Subscribed. Check your inbox.", status: "success" });
    } catch {
      setState({ error: "Network issue. Please try again.", message: "", status: "error" });
    }
  }

  return (
    <form className={cn("flex flex-col gap-2", className)} onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Email address</span>
          <input
            aria-invalid={state.error ? true : undefined}
            className="min-h-11 w-full rounded-lg border border-ink-200 bg-white px-3.5 text-sm text-ink-900 shadow-line placeholder:text-ink-400"
            name="email"
            placeholder="you@company.com"
            required
            type="email"
          />
        </label>
        <Button
          disabled={state.status === "loading"}
          icon={<Mail aria-hidden="true" className="size-4" />}
          type="submit"
        >
          Subscribe
        </Button>
      </div>
      {state.error ? (
        <p className="text-sm font-semibold text-rose-600" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p className="text-sm font-semibold text-accent-700" role="status">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
