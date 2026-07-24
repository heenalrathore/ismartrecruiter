import { Bot, Sparkles, TrendingUp } from "lucide-react";

const stageHealth = [
  { label: "Sourced", count: 426, percent: 88, color: "bg-brand-500" },
  { label: "Screened", count: 231, percent: 64, color: "bg-violet-500" },
  { label: "Interview", count: 96, percent: 46, color: "bg-amber-400" },
  { label: "Placed", count: 18, percent: 24, color: "bg-accent-500" }
] as const;

const matches = [
  { name: "A. Rao", role: "CFO — Private Equity", score: 96, tag: "Peter" },
  { name: "M. Lee", role: "VP Engineering", score: 91, tag: "Sam" },
  { name: "S. Mendes", role: "Head of Talent", score: 88, tag: "Martha" }
] as const;

export function ProductPreview() {
  return (
    <div className="w-full rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between border-b border-ink-100 pb-4">
        <div>
          <p className="text-sm font-semibold text-ink-900">Recruiting command center</p>
          <p className="text-xs text-ink-500">Live pipeline, AI matches and agent activity</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-100 px-3 py-1.5 text-xs font-semibold text-accent-700">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-500" />
          Live
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stageHealth.map((stage) => (
          <div className="rounded-xl bg-ink-50 p-3" key={stage.label}>
            <div className="flex items-center justify-between text-xs text-ink-600">
              <span>{stage.label}</span>
              <span className="font-semibold text-ink-900">{stage.count}</span>
            </div>
            <div className="mt-2.5 h-1.5 rounded-full bg-white">
              <div className={`h-1.5 rounded-full ${stage.color}`} style={{ width: `${stage.percent}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-xl border border-ink-100">
          <div className="flex items-center gap-2 border-b border-ink-100 px-4 py-3">
            <Sparkles aria-hidden="true" className="size-4 text-violet-500" />
            <span className="text-xs font-bold uppercase tracking-wide text-ink-500">AI Match Score</span>
          </div>
          {matches.map((match) => (
            <div
              className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-ink-100 px-4 py-3 last:border-b-0"
              key={match.name}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink-900">{match.name}</p>
                <p className="truncate text-xs text-ink-500">{match.role}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold text-violet-600">
                  {match.tag}
                </span>
                <div className="h-1.5 w-12 rounded-full bg-ink-100">
                  <div className="h-1.5 rounded-full bg-brand-500" style={{ width: `${match.score}%` }} />
                </div>
                <span className="w-6 text-xs font-bold text-ink-900">{match.score}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3">
          <div className="rounded-xl bg-gradient-brand p-4 text-white">
            <Bot aria-hidden="true" className="size-5" />
            <p className="mt-3 text-sm font-semibold">7 agents active</p>
            <p className="mt-1 text-xs text-white/80">Sourcing and screening around the clock.</p>
          </div>
          <div className="rounded-xl border border-ink-100 p-4">
            <TrendingUp aria-hidden="true" className="size-5 text-accent-600" />
            <p className="mt-3 text-sm font-semibold text-ink-900">Time-to-hire</p>
            <p className="mt-1 text-xs text-ink-500">Down 57% this quarter.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
