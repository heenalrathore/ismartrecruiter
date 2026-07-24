"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type TabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

type TabsProps = {
  items: readonly TabItem[];
  className?: string;
  listClassName?: string;
};

export function Tabs({ className, items, listClassName }: TabsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const baseId = useId();

  return (
    <div className={className}>
      <div
        className={cn(
          "scrollbar-none mx-auto flex max-w-full gap-1 overflow-x-auto rounded-full border border-ink-200 bg-ink-50 p-1.5",
          listClassName
        )}
        role="tablist"
      >
        {items.map((item) => {
          const isActive = item.id === activeId;

          return (
            <button
              aria-controls={`${baseId}-panel-${item.id}`}
              aria-selected={isActive}
              className={cn(
                "flex-1 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition",
                isActive ? "bg-white text-brand-700 shadow-line" : "text-ink-600 hover:text-ink-900"
              )}
              id={`${baseId}-tab-${item.id}`}
              key={item.id}
              onClick={() => setActiveId(item.id)}
              role="tab"
              type="button"
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {items.map((item) => (
        <div
          aria-labelledby={`${baseId}-tab-${item.id}`}
          className="mt-10"
          hidden={item.id !== activeId}
          id={`${baseId}-panel-${item.id}`}
          key={item.id}
          role="tabpanel"
        >
          {item.id === activeId ? item.content : null}
        </div>
      ))}
    </div>
  );
}
