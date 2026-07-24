"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import type { Faq } from "@/lib/types";
import { cn } from "@/lib/utils";

type AccordionProps = {
  items: readonly Faq[];
  className?: string;
  defaultOpen?: number;
};

export function Accordion({ className, defaultOpen = 0, items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className={cn("divide-y divide-ink-200 overflow-hidden rounded-2xl border border-ink-200 bg-white", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-ink-50 sm:px-6"
                id={buttonId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                type="button"
              >
                <span className="text-base font-semibold text-ink-900">{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 text-ink-500 transition-transform duration-200",
                    isOpen && "rotate-180 text-brand-600"
                  )}
                />
              </button>
            </h3>
            <div
              aria-labelledby={buttonId}
              className={cn("grid transition-all duration-200", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
              id={panelId}
              role="region"
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-[15px] leading-7 text-ink-600 sm:px-6">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
