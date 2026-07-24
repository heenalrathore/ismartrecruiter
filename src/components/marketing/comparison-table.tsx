import { Check, Minus } from "lucide-react";
import type { ComparisonCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

type ComparisonTableProps = {
  categories: readonly ComparisonCategory[];
  planNames: readonly string[];
  className?: string;
};

export function ComparisonTable({ categories, className, planNames }: ComparisonTableProps) {
  return (
    <div className={cn("overflow-x-auto rounded-2xl border border-ink-200 bg-white", className)}>
      <table className="w-full min-w-[640px] border-collapse text-left">
        <caption className="sr-only">Feature availability by plan</caption>
        <thead>
          <tr className="border-b border-ink-200 bg-ink-50">
            <th className="px-6 py-4 text-sm font-semibold text-ink-900" scope="col">
              Feature
            </th>
            {planNames.map((plan) => (
              <th className="px-6 py-4 text-center text-sm font-semibold text-ink-900" key={plan} scope="col">
                {plan}
              </th>
            ))}
          </tr>
        </thead>

        {categories.map((category) => (
          <tbody key={category.category}>
            <tr>
              <th
                className="border-y border-ink-200 bg-brand-50 px-6 py-3 text-xs font-bold uppercase tracking-wide text-brand-800"
                colSpan={planNames.length + 1}
                scope="colgroup"
              >
                {category.category}
              </th>
            </tr>
            {category.rows.map((row) => (
              <tr className="border-b border-ink-100 hover:bg-ink-50" key={row.feature}>
                <th className="px-6 py-3.5 text-sm font-normal text-ink-700" scope="row">
                  <span className="flex items-center gap-2">
                    {row.feature}
                    {row.ai ? (
                      <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-violet-600">
                        AI
                      </span>
                    ) : null}
                  </span>
                </th>
                {row.availability.map((available, index) => (
                  <td className="px-6 py-3.5 text-center" key={`${row.feature}-${planNames[index] ?? index}`}>
                    {available ? (
                      <>
                        <Check aria-hidden="true" className="mx-auto size-5 text-accent-600" />
                        <span className="sr-only">Included in {planNames[index]}</span>
                      </>
                    ) : (
                      <>
                        <Minus aria-hidden="true" className="mx-auto size-5 text-ink-300" />
                        <span className="sr-only">Not included in {planNames[index]}</span>
                      </>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
