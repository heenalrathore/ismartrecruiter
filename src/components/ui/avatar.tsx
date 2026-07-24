import Image from "next/image";
import { cn } from "@/lib/utils";

type AvatarAccent = "accent" | "amber" | "brand" | "rose" | "violet";
type AvatarSize = "lg" | "md" | "sm";

const sizePx: Record<AvatarSize, number> = { lg: 64, md: 48, sm: 40 };

const accentClasses: Record<AvatarAccent, string> = {
  accent: "bg-accent-100 text-accent-700 ring-accent-400/40",
  amber: "bg-amber-100 text-amber-600 ring-amber-400/40",
  brand: "bg-brand-100 text-brand-700 ring-brand-400/40",
  rose: "bg-rose-100 text-rose-600 ring-rose-400/40",
  violet: "bg-violet-100 text-violet-600 ring-violet-400/40"
};

const sizeClasses: Record<AvatarSize, string> = {
  lg: "size-16 text-lg",
  md: "size-12 text-sm",
  sm: "size-10 text-xs"
};

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

type AvatarProps = {
  name: string;
  accent?: AvatarAccent;
  size?: AvatarSize;
  className?: string;
  /** Portrait image; falls back to initials when omitted. */
  image?: string;
};

export function Avatar({ accent = "brand", className, image, name, size = "md" }: AvatarProps) {
  if (image) {
    const px = sizePx[size];
    return (
      <Image
        alt={name}
        className={cn("shrink-0 rounded-full object-cover ring-2 ring-white/70", sizeClasses[size], className)}
        height={px}
        src={image}
        width={px}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold ring-2",
        accentClasses[accent],
        sizeClasses[size],
        className
      )}
    >
      {initials(name)}
    </span>
  );
}
