import type { Stat } from "@/lib/types";
import { cn } from "@/lib/utils";

type StatBandProps = {
  stats: readonly Stat[];
  className?: string;
  tone?: "dark" | "light";
};

export function StatBand({ className, stats, tone = "light" }: StatBandProps) {
  return (
    <dl
      className={cn(
        "grid gap-6 rounded-2xl border p-8 sm:grid-cols-2 lg:grid-cols-4",
        tone === "dark" ? "border-white/10 bg-ink-900" : "border-ink-200 bg-white shadow-line",
        className
      )}
    >
      {stats.map((stat) => (
        <div className="text-center" key={stat.label}>
          <dt className="sr-only">{stat.label}</dt>
          <dd>
            <span
              className={cn(
                "block text-3xl font-bold md:text-4xl",
                tone === "dark" ? "text-white" : "text-brand-600"
              )}
            >
              {stat.value}
            </span>
            <span className={cn("mt-2 block text-sm", tone === "dark" ? "text-ink-300" : "text-ink-600")}>
              {stat.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
