import {
  BarChart3,
  Bot,
  CalendarCheck,
  FileText,
  Globe2,
  Lock,
  MessageCircle,
  MessageSquare,
  Mic,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { FeatureIconName } from "@/lib/types";
import { cn } from "@/lib/utils";

const icons = {
  analytics: BarChart3,
  automation: Zap,
  bot: Bot,
  calendar: CalendarCheck,
  candidate: Users,
  chat: MessageCircle,
  crm: MessageSquare,
  globe: Globe2,
  match: Target,
  mic: Mic,
  portal: Globe2,
  report: FileText,
  search: Search,
  security: Lock,
  shield: ShieldCheck,
  source: Search,
  sparkles: Sparkles,
  workflow: Workflow
} satisfies Record<FeatureIconName, LucideIcon>;

type IconTone = "accent" | "amber" | "brand" | "ink" | "violet";

const toneClasses: Record<IconTone, string> = {
  accent: "bg-accent-100 text-accent-700",
  amber: "bg-amber-100 text-amber-600",
  brand: "bg-brand-50 text-brand-600",
  ink: "bg-ink-900 text-white",
  violet: "bg-violet-100 text-violet-600"
};

type FeatureIconProps = {
  name: FeatureIconName;
  tone?: IconTone;
  className?: string;
};

export function FeatureIcon({ className, name, tone = "brand" }: FeatureIconProps) {
  const Icon = icons[name];

  return (
    <span
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-xl",
        toneClasses[tone],
        className
      )}
    >
      <Icon aria-hidden="true" className="size-[22px]" strokeWidth={2} />
    </span>
  );
}
