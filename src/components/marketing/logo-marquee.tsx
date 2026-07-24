import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoItem = { name: string; src: string };

type LogoMarqueeProps = {
  logos: readonly LogoItem[];
  className?: string;
};

export function LogoMarquee({ className, logos }: LogoMarqueeProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        "[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]",
        className
      )}
    >
      <div className="marquee-track flex w-max animate-marquee items-center gap-4">
        {[...logos, ...logos].map((logo, index) => (
          <span
            aria-hidden={index >= logos.length}
            className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-ink-200 bg-white px-6 grayscale transition hover:grayscale-0"
            key={`${logo.name}-${index}`}
          >
            <Image
              alt={logo.name}
              className="max-h-9 w-auto object-contain"
              height={40}
              src={logo.src}
              width={140}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
