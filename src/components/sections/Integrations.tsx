"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink, TrialLink } from "@/components/ui/ActionLinks";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { toolFilters, tools } from "@/content/home";
import { cn } from "@/lib/cn";

export function Integrations() {
  const [filter, setFilter] = useState<string>("all");
  const visible = tools.filter((t) => filter === "all" || t.category === filter);

  return (
    <section id="tools" data-anchor aria-labelledby="tools-title" className="relative isolate">
      <Backdrop tone="plain" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="tools-title" eyebrow="Connections roadmap" title="Planned links to payments, tax and messaging."
          lead="These are the services we plan to connect, so receipts, payments and customer messages can sit beside each sale." />

        <div className="mt-12 rounded-panel border border-sky-200/80 bg-[linear-gradient(145deg,#f0f9ff,#f8faff_52%,#eef2ff)] p-3 sm:p-6 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-sky-200/60 pb-6 lg:flex-row lg:items-center">
            <p className="flex items-start gap-2.5 text-[0.8125rem] font-medium text-slate-700">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-sky-600" aria-hidden />
              None of these is live in this website, so ask before you count on one.
            </p>
            <div role="group" aria-label="Filter tools" className="flex flex-wrap gap-1 self-start rounded-lg bg-white/95 p-1 shadow-card">
              {toolFilters.map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
                  className={cn("min-h-8 rounded-md px-3.5 text-xs font-semibold transition", filter === f.id ? "bg-brand-950 text-white" : "text-slate-600 hover:bg-sky-50 hover:text-ink")}>
                  {f.label}
                  {f.id === "all" && ` (${tools.length})`}
                </button>
              ))}
            </div>
          </div>
          <p role="status" className="sr-only">{visible.length} tools shown</p>
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map(({ name, kind, icon: Icon, text }) => (
              <li key={name} className="flex animate-swap flex-col rounded-card border border-white bg-white p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lift">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-16 w-28 place-items-center rounded-lg border border-sky-200/60 bg-sky-50/60 text-brand-700"><Icon className="size-7" aria-hidden /></span>
                  <span className="mt-4 flex items-center gap-1.5 rounded-full border border-sky-100 bg-sky-50 px-2.5 py-1 text-[0.6875rem] font-semibold text-sky-800">
                    <span aria-hidden className="size-1.5 rounded-full bg-sky-600" />{kind}
                  </span>
                </div>
                <h3 className="mt-5 text-[1.0625rem] font-semibold">{name}</h3>
                <p className="mt-2 text-sm leading-6">{text}</p>
                <p className="mt-auto pt-4"><span className="rounded bg-amber-50 px-2 py-1 text-[0.6875rem] font-semibold text-amber-800">Planned</span></p>
              </li>
            ))}
          </ul>
        </div>

        <div className="on-dark relative mt-8 flex flex-col justify-between gap-5 overflow-hidden rounded-card bg-[linear-gradient(110deg,#060b1e,#09122b_50%,#1e1b4b)] p-6 sm:p-8 lg:flex-row lg:items-center">
          <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-sky-400 via-accent to-brand-700" />
          <div>
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-sky-300 uppercase">Which services do you use?</p>
            <h3 className="mt-2 text-xl font-semibold text-white">Tell us what your counter needs to talk to.</h3>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <ContactLink topic="connections" className={buttonClass("sky")}>Ask about connections <ArrowRight className="size-4" aria-hidden /></ContactLink>
            <TrialLink className={buttonClass("ghostLight")}>Try for free</TrialLink>
          </div>
        </div>
      </div>
    </section>
  );
}
