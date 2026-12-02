"use client";

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Question } from "@/content/faq";

export function Accordion({
  items,
  openId,
  onToggle,
}: {
  items: Question[];
  openId: string | null;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const open = item.id === openId;
        return (
          <div key={item.id} id={`faq-${item.id}`} data-anchor
            className={cn("rounded-card border bg-surface shadow-card transition-colors", open ? "border-accent-line" : "border-line hover:border-accent-line")}>
            <h3>
              <button
                type="button"
                id={`faq-${item.id}-button`}
                aria-expanded={open}
                aria-controls={`faq-${item.id}-answer`}
                onClick={() => onToggle(item.id)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left sm:px-6"
              >
                <span>
                  <span className="block text-[0.6875rem] font-semibold tracking-[0.14em] text-accent-text uppercase">{item.topic}</span>
                  <span className="mt-1.5 block text-base leading-6 font-semibold text-ink">{item.q}</span>
                </span>
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-full border transition-colors", open ? "border-ink bg-ink text-bg" : "border-accent-line bg-accent-soft text-ink")}>
                  <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
                </span>
              </button>
            </h3>
            <div
              id={`faq-${item.id}-answer`}
              role="region"
              aria-labelledby={`faq-${item.id}-button`}
              inert={!open}
              className={cn("grid transition-[grid-template-rows] duration-300 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden">
                <p className="border-t border-line px-5 py-5 text-sm leading-7 sm:px-6">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
