import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/lib/types";
import { cn } from "@/lib/utils";

type CaseStudyCardProps = {
  caseStudy: CaseStudy;
  className?: string;
};

export function CaseStudyCard({ caseStudy, className }: CaseStudyCardProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col gap-5 rounded-2xl border border-ink-200 bg-white p-6 shadow-line transition hover:border-brand-200 hover:shadow-soft",
        className
      )}
    >
      <Badge>{caseStudy.segment}</Badge>

      <div className="rounded-xl bg-brand-50 px-5 py-4">
        <p className="text-3xl font-bold text-brand-700">{caseStudy.metric}</p>
        <p className="mt-1 text-sm text-brand-800">{caseStudy.metricLabel}</p>
      </div>

      <div className="flex-1 space-y-3">
        <h3 className="text-lg font-semibold text-ink-900">{caseStudy.company}</h3>
        <p className="text-sm leading-6 text-ink-600">{caseStudy.challenge}</p>
        <p className="text-sm leading-6 text-ink-600">{caseStudy.outcome}</p>
      </div>

      <Link
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:gap-2.5 hover:text-brand-700"
        href="/blog?category=Case+Studies"
      >
        Read the full case study
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </article>
  );
}
