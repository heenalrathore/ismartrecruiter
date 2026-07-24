import { CalendarDays, MessageCircle, Sparkles, Tag } from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";
import { floatingCtas } from "@/lib/content";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  "Explore AI Agents": Sparkles,
  "Book a Demo": CalendarDays,
  "View Pricing": Tag,
  "Talk to Sales": MessageCircle
};

export function FloatingCtaRail() {
  return (
    <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex">
      {floatingCtas.map((cta) => {
        const Icon = icons[cta.label] ?? Sparkles;
        return (
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/95 px-4 py-2 text-sm font-semibold text-ink-700 shadow-soft backdrop-blur transition hover:border-brand-400 hover:text-brand-600"
            href={cta.href}
            key={cta.label}
          >
            <Icon className="size-4 text-brand-500" />
            {cta.label}
          </Link>
        );
      })}
    </div>
  );
}
