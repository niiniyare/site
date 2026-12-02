"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StatusChip } from "@/components/ui/Status";
import { moduleHref, modules, needs, statusOf, type Need } from "@/content/modules";
import { cn } from "@/lib/cn";

/** Module cards filtered by what the visitor needs to do. */
export function ModuleExplorer() {
  const [need, setNeed] = useState<Need | null>(null);
  const shown = need ? modules.filter((m) => m.needs.includes(need)) : modules;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <p id="explorer-label" className="text-sm font-semibold text-ink">I need to</p>
        <div role="group" aria-labelledby="explorer-label" className="flex flex-wrap gap-2">
          {[{ id: null, label: "see everything" }, ...needs].map((n) => (
            <button key={n.label} type="button" aria-pressed={need === n.id} onClick={() => setNeed(n.id as Need | null)}
              className={cn("min-h-10 rounded-full border px-4 text-[0.8125rem] font-semibold transition",
                need === n.id ? "border-ink bg-ink text-bg" : "border-line bg-surface text-ink hover:border-accent")}>
              {n.label}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{shown.length} modules shown</p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((m) => (
          <li key={m.slug} className="flex animate-swap">
            <Link href={moduleHref(m.slug)} className="group flex w-full flex-col rounded-card border border-line bg-surface p-6 shadow-card transition hover:-translate-y-0.5 hover:border-accent hover:shadow-lift">
              <span className="flex items-start justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-full border border-accent-line bg-accent-soft text-accent-text"><m.icon className="size-5" aria-hidden /></span>
                <StatusChip status={statusOf(m.slug)} />
              </span>
              <h3 className="mt-5 text-[1.0625rem] font-semibold text-ink">{m.name}</h3>
              <p className="mt-1 text-sm font-semibold text-body">{m.headline}</p>
              <p className="mt-2 text-sm leading-6 text-body">{m.short}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-accent-text group-hover:underline">
                See the module <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
