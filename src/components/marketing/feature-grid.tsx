import { Check } from "lucide-react";
import { FeatureIcon } from "@/components/marketing/feature-icon";
import type { FeatureBlock } from "@/lib/types";
import { cn } from "@/lib/utils";

type FeatureGridProps = {
  features: readonly FeatureBlock[];
  className?: string;
  columns?: 2 | 3 | 4;
};

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4"
} as const;

export function FeatureGrid({ className, columns = 3, features }: FeatureGridProps) {
  return (
    <div className={cn("grid gap-6", columnClasses[columns], className)}>
      {features.map((feature) => (
        <article
          className="flex h-full flex-col gap-4 rounded-2xl border border-ink-200 bg-white p-6 shadow-line transition hover:border-brand-200 hover:shadow-soft"
          key={feature.title}
        >
          <FeatureIcon name={feature.icon} />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-ink-900">{feature.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-600">{feature.description}</p>
          </div>
          {feature.bullets ? (
            <ul className="space-y-2 border-t border-ink-100 pt-4">
              {feature.bullets.map((bullet) => (
                <li className="flex items-start gap-2 text-sm text-ink-700" key={bullet}>
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-600" />
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}
