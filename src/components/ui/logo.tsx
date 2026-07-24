import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** "image" uses the real iSmartRecruit 2.0 wordmark; "light" is a styled white version for dark backgrounds. */
  variant?: "image" | "light";
};

export function Logo({ className, variant = "image" }: LogoProps) {
  if (variant === "light") {
    return (
      <Link
        aria-label="iSmartRecruit home"
        className={cn("inline-flex items-center gap-2.5", className)}
        href="/"
      >
        <span
          aria-hidden="true"
          className="inline-flex size-9 items-center justify-center rounded-lg bg-white/10 text-base font-bold text-white ring-1 ring-white/25"
        >
          i
        </span>
        <span className="text-lg font-bold tracking-tight text-white">
          iSmartRecruit
        </span>
        <span className="rounded-md bg-gradient-amber px-1.5 py-0.5 text-[11px] font-bold text-ink-900">2.0</span>
      </Link>
    );
  }

  return (
    <Link aria-label="iSmartRecruit home" className={cn("inline-flex items-center", className)} href="/">
      <Image
        alt="iSmartRecruit 2.0"
        className="h-8 w-auto sm:h-9"
        height={97}
        priority
        src="/assets/logo/logo-2.0.png"
        width={500}
      />
    </Link>
  );
}
