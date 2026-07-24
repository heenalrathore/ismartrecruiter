import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "amber" | "ghost" | "gradient" | "outline" | "primary" | "secondary";
type ButtonSize = "lg" | "md" | "sm";

const variantClasses: Record<ButtonVariant, string> = {
  ghost: "text-ink-700 hover:bg-ink-100 hover:text-ink-900",
  outline: "border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20",
  primary: "bg-brand-600 text-white shadow-lift hover:bg-brand-700",
  secondary: "border border-ink-200 bg-white text-ink-900 shadow-line hover:border-brand-300 hover:bg-brand-50",
  // Solid warm "Get a Demo" button from the real hero
  amber: "bg-gradient-amber text-ink-900 shadow-amber hover:brightness-105",
  // Cyan -> violet "Explore AI Capabilities" glow button
  gradient: "bg-gradient-cta text-white shadow-glow hover:brightness-110"
};

const sizeClasses: Record<ButtonSize, string> = {
  lg: "min-h-[3.25rem] px-7 text-base",
  md: "min-h-11 px-5 text-sm",
  sm: "min-h-10 px-4 text-sm"
};

type SharedButtonProps = {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  size?: ButtonSize;
  variant?: ButtonVariant;
};

export type ButtonProps = SharedButtonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  children,
  className,
  icon,
  iconPosition = "right",
  size = "md",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition",
        "disabled:cursor-not-allowed disabled:opacity-60",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {iconPosition === "left" ? icon : null}
      <span>{children}</span>
      {iconPosition === "right" ? icon : null}
    </button>
  );
}

type ButtonLinkProps = SharedButtonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "children" | "className" | "href"> & {
    href: string;
  };

export function ButtonLink({
  children,
  className,
  href,
  icon,
  iconPosition = "right",
  size = "md",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      href={href}
      {...props}
    >
      {iconPosition === "left" ? icon : null}
      <span>{children}</span>
      {iconPosition === "right" ? icon : null}
    </Link>
  );
}
