"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { StatusChip } from "@/components/ui/Status";
import { moduleHref, modules, statusOf, type Module } from "@/content/modules";
import { cn } from "@/lib/cn";

const core = modules.find((m) => m.slug === "erp-core")!;
const ring = modules.filter((m) => m.slug !== "erp-core");

/** Node centres on a circle, as percentages of the square diagram. */
const positions = ring.map((_, i) => {
  const angle = (i / ring.length) * 2 * Math.PI - Math.PI / 2;
  return { x: 50 + 41 * Math.cos(angle), y: 50 + 41 * Math.sin(angle) };
});

/**
 * The "one connected system" diagram: ERP core in the middle, every other
 * module around it. Each node links to its module page and the detail card
 * follows hover and focus. Below lg the diagram gives way to a plain list.
 */
export function SystemDiagram({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const [active, setActive] = useState<Module>(core);
  const Heading = headingLevel;
  const Icon = active.icon;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:items-center">
      <div className="relative mx-auto hidden aspect-square w-full max-w-[30rem] lg:block">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          {positions.map((p, i) => {
            const on = active.slug === ring[i].slug;
            return (
              <line key={ring[i].slug} x1="50" y1="50" x2={p.x} y2={p.y}
                stroke={on ? "var(--accent)" : "var(--border-strong)"}
                strokeWidth={on ? 0.6 : 0.3}
                strokeDasharray={statusOf(ring[i].slug) === "Planned" ? "1.2 1" : undefined} />
            );
          })}
        </svg>
        <Link href={moduleHref(core.slug)} onMouseEnter={() => setActive(core)} onFocus={() => setActive(core)}
          className={cn("absolute top-1/2 left-1/2 grid size-28 -translate-1/2 place-items-center rounded-full p-3 text-center text-xs font-semibold shadow-lift transition",
            active.slug === core.slug ? "bg-accent text-on-accent" : "bg-ink text-bg")}>
          {core.name}
        </Link>
        {ring.map((m, i) => {
          const on = active.slug === m.slug;
          return (
            <Link key={m.slug} href={moduleHref(m.slug)}
              onMouseEnter={() => setActive(m)} onFocus={() => setActive(m)}
              style={{ top: `${positions[i].y}%`, left: `${positions[i].x}%` }}
              className={cn("absolute flex w-28 -translate-1/2 flex-col items-center gap-1 rounded-2xl border px-2 py-2.5 text-center text-xs leading-tight font-semibold transition",
                on ? "border-accent bg-surface text-accent-text shadow-lift" : "border-line bg-surface text-ink",
                statusOf(m.slug) === "Planned" && !on && "border-dashed")}>
              <m.icon className="size-4" aria-hidden />
              {m.navLabel}
              <span className="sr-only">, {statusOf(m.slug)}</span>
            </Link>
          );
        })}
      </div>

      {/* Detail card for the node in focus (desktop) */}
      <div className="hidden lg:block" aria-live="polite">
        <div className="rounded-card border border-line bg-surface p-6 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="grid size-11 place-items-center rounded-full border border-accent-line bg-accent-soft text-accent-text"><Icon className="size-5" aria-hidden /></span>
            <StatusChip status={statusOf(active.slug)} />
          </div>
          <Heading className="mt-4 text-lg font-semibold text-ink">{active.name}</Heading>
          <p className="mt-1 text-sm font-semibold text-body">{active.headline}</p>
          <p className="mt-2 text-sm leading-6 text-body">{active.promise}</p>
          <Link href={moduleHref(active.slug)} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-text hover:underline">
            Read about {active.name} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <p className="mt-3 text-xs text-muted">Solid lines: in development. Dashed: planned.</p>
      </div>

      {/* Phones and tablets: the same modules as a list */}
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:hidden">
        {modules.map((m) => (
          <li key={m.slug}>
            <Link href={moduleHref(m.slug)} className="flex h-full gap-3 rounded-card border border-line bg-surface p-4 transition hover:border-accent">
              <m.icon className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden />
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-2">
                  <Heading className="text-sm font-semibold text-ink">{m.name}</Heading>
                  <StatusChip status={statusOf(m.slug)} />
                </span>
                <span className="mt-1 block text-sm leading-6 text-body max-sm:hidden">{m.short}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ConnectedSystem() {
  return (
    <section id="system" data-anchor aria-labelledby="system-title" className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="system-title" eyebrow="One connected system" title="One core, with modules that stay in step."
          lead="Finance, inventory, reporting and the industry modules share one record, so a change in one shows up in the others without anyone retyping it." />
        <div className="mt-8 lg:mt-12"><SystemDiagram /></div>
      </div>
    </section>
  );
}
