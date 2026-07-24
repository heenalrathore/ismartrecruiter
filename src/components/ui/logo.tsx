import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** "dark" is the default wordmark for light backgrounds; "light" is a white version for dark backgrounds. */
  variant?: "dark" | "light";
};

export function Logo({ className, variant = "dark" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      aria-label="ObliqAI Recruiter home"
      className={cn("inline-flex items-center gap-2.5", className)}
      href="/"
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-9 items-center justify-center rounded-lg text-base font-black",
          isLight
            ? "bg-white/10 text-white ring-1 ring-white/25"
            : "bg-gradient-cta text-white shadow-glow"
        )}
      >
        O
      </span>
      <span
        className={cn(
          "text-lg font-bold tracking-tight",
          isLight ? "text-white" : "text-ink-900"
        )}
      >
        Obliq
        <span className={isLight ? "text-accent-400" : "text-gradient-cta"}>AI</span>{" "}
        <span className={cn("font-semibold", isLight ? "text-white/70" : "text-ink-500")}>
          Recruiter
        </span>
      </span>
    </Link>
  );
}
