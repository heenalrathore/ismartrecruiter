import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { finalCtaAssurances, finalCtaOptions } from "@/lib/content";
import { cn } from "@/lib/utils";

type CtaBandProps = {
  className?: string;
};

export function CtaBand({ className }: CtaBandProps) {
  return (
    <section className={cn("relative overflow-hidden bg-gradient-hero py-20 md:py-28", className)}>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-hero-glow" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Start with a demo. Switch when you&rsquo;re ready.
          </h2>
          <p className="mt-4 text-base leading-7 text-ink-300">
            No commitment to see ObliqAI Recruiter working with your recruitment workflow.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {finalCtaOptions.map((option) => (
            <article
              className={cn(
                "relative flex h-full flex-col gap-4 rounded-2xl border p-7",
                option.recommended
                  ? "border-brand-400 bg-brand-600/10 ring-1 ring-brand-400/40"
                  : "border-white/10 bg-white/5"
              )}
              key={option.title}
            >
              {option.recommended ? (
                <span className="absolute -top-3 left-7 rounded-full bg-brand-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                  Recommended
                </span>
              ) : null}

              <h3 className="text-xl font-semibold text-white">{option.title}</h3>
              <p className="text-sm leading-6 text-ink-300">{option.description}</p>

              <ul className="flex-1 space-y-2">
                {option.points.map((point) => (
                  <li className="flex items-start gap-2 text-sm text-ink-200" key={point}>
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-400" />
                    {point}
                  </li>
                ))}
              </ul>

              <ButtonLink
                href={option.href}
                icon={<ArrowRight aria-hidden="true" className="size-4" />}
                variant={option.recommended ? "primary" : "outline"}
              >
                {option.ctaLabel}
              </ButtonLink>
            </article>
          ))}
        </div>

        <ul className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-2">
          {finalCtaAssurances.map((assurance) => (
            <li className="flex items-start gap-2.5 text-sm text-ink-300" key={assurance}>
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-400" />
              {assurance}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
