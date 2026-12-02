"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink, TrialLink } from "@/components/ui/ActionLinks";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { toolFilters, tools, type ToolStatus } from "@/content/home";
import { cn } from "@/lib/cn";

const statusClass: Record<ToolStatus, string> = {
  Planned: "bg-warn/10 text-ink",
  "By design": "bg-ok-light/15 text-ink",
};

export function Integrations() {
  const [filter, setFilter] = useState<string>("all");
  const visible = tools.filter((t) => filter === "all" || t.category === filter);

  return (
    <section id="integrations" data-anchor aria-labelledby="integrations-title" className="relative isolate">
      <Backdrop tone="plain" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="integrations-title" eyebrow="Integrations and compliance" title="Payments, tax, devices and messaging, labelled honestly."
          lead="Each connection below is either built into the design today or on the roadmap. None is live in this website." />

        <div className="mt-12 rounded-panel border border-ink/10 bg-white p-3 sm:p-6 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-6 lg:flex-row lg:items-center">
            <p className="flex items-start gap-2.5 text-[0.8125rem] font-medium text-slate-700">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden />
              Ask the team before relying on any status shown here.
            </p>
            <div role="group" aria-label="Filter integrations" className="flex flex-wrap gap-1 self-start rounded-full bg-brand-50 p-1">
              {toolFilters.map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
                  className={cn("min-h-8 rounded-full px-3.5 text-xs font-semibold transition", filter === f.id ? "bg-brand-950 text-white" : "text-slate-600 hover:text-ink")}>
                  {f.label}
                  {f.id === "all" && ` (${tools.length})`}
                </button>
              ))}
            </div>
          </div>
          <p role="status" className="sr-only">{visible.length} integrations shown</p>
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map(({ name, kind, icon: Icon, text, status }) => (
              <li key={name} className="flex animate-swap flex-col rounded-card border border-ink/10 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-royal/30 hover:shadow-lift">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-12 place-items-center rounded-full border border-brand-100 bg-brand-50 text-royal"><Icon className="size-5" aria-hidden /></span>
                  <span className="mt-1 rounded-full border border-ink/10 px-2.5 py-1 text-[0.6875rem] font-semibold text-slate-600">{kind}</span>
                </div>
                <h3 className="mt-5 text-[1.0625rem] font-semibold text-ink">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                <p className="mt-auto pt-4"><span className={cn("rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold", statusClass[status])}>{status}</span></p>
              </li>
            ))}
          </ul>
        </div>

        <div className="on-dark relative mt-8 flex flex-col justify-between gap-5 overflow-hidden rounded-card bg-[linear-gradient(145deg,#041029,#0a2347_58%,#0b2a52)] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-cyan uppercase">Which services does the business use?</p>
            <h3 className="mt-2 text-xl font-semibold text-white">Tell us what needs to connect.</h3>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <ContactLink topic="connections" className={buttonClass("sky")}>Ask about connections <ArrowRight className="size-4" aria-hidden /></ContactLink>
            <TrialLink className={buttonClass("ghostLight")}>Book a demo</TrialLink>
          </div>
        </div>
      </div>
    </section>
  );
}
