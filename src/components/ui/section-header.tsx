import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  badge?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
};

export function SectionHeader({ actions, badge, className, description, title }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-5 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-3xl">
        {badge ? <Badge>{badge}</Badge> : null}
        <h2 className="mt-4 text-3xl font-semibold text-ink-900 md:text-4xl">{title}</h2>
        {description ? <p className="mt-4 text-base leading-7 text-ink-700">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-3">{actions}</div> : null}
    </div>
  );
}
