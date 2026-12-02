"use client";

import { useState } from "react";
import { Backdrop } from "@/components/ui/Backdrop";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { systemModules } from "@/content/home";
import { cn } from "@/lib/cn";

const positions = [
  { top: "6%", left: "50%" },
  { top: "50%", left: "92%" },
  { top: "92%", left: "50%" },
  { top: "50%", left: "8%" },
];

export function ConnectedSystem() {
  const [active, setActive] = useState<string>(systemModules[0].id);

  return (
    <section id="system" data-anchor aria-labelledby="system-title" className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="system-title" eyebrow="One connected system" title="One ERP core, with modules that stay in step."
          lead="Operations, finance, inventory and business intelligence sit on one record, so a change in one shows up everywhere else immediately." />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-center">
          {/* Below lg, the fixed-size nodes would overflow a narrow viewport; the always-visible
              list to the right already carries the same content, so the diagram is desktop-only. */}
          <div className="relative mx-auto hidden aspect-square w-full max-w-md lg:block">
            <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden>
              {positions.map((p, i) => {
                const [cx, cy] = [parseFloat(p.left) * 4, parseFloat(p.top) * 4];
                const on = active === systemModules[i].id;
                return (
                  <line key={i} x1="200" y1="200" x2={cx} y2={cy}
                    stroke={on ? "var(--color-royal)" : "var(--color-ink)"}
                    strokeOpacity={on ? 1 : 0.15} strokeWidth={on ? 2.5 : 1.5} />
                );
              })}
            </svg>
            <div className="absolute top-1/2 left-1/2 grid size-28 -translate-1/2 place-items-center rounded-full bg-brand-950 text-center text-white shadow-lift">
              <span className="text-xs font-semibold">ERP core</span>
            </div>
            {systemModules.map((module, i) => {
              const pos = positions[i];
              const on = active === module.id;
              return (
                <button key={module.id} type="button" aria-pressed={on}
                  onMouseEnter={() => setActive(module.id)} onFocus={() => setActive(module.id)}
                  onClick={() => setActive(module.id)}
                  style={{ top: pos.top, left: pos.left }}
                  className={cn("absolute grid size-24 -translate-1/2 place-items-center rounded-full border p-2 text-center text-xs font-semibold transition",
                    on ? "border-royal bg-white text-royal shadow-lift" : "border-ink/15 bg-white text-ink")}>
                  {module.title}
                </button>
              );
            })}
          </div>

          <ul className="space-y-3">
            {systemModules.map((module) => (
              <li key={module.id}
                className={cn("rounded-card border p-5 transition", active === module.id ? "border-royal bg-brand-50/60" : "border-ink/10 bg-white")}>
                <h3 className="text-base font-semibold text-ink">{module.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{module.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
