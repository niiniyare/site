"use client";

import { useState } from "react";
import {
  ArrowRight, Banknote, Building2, CircleCheck, Cpu, MessagesSquare, Printer, Receipt, Scale, Smartphone, Wallet,
  type LucideIcon,
} from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import Link from "next/link";
import { ContactLink } from "@/components/ui/ActionLinks";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { StatusChip } from "@/components/ui/Status";
import { moduleBySlug } from "@/content/modules";
import { cn } from "@/lib/cn";

const toolFilters = [
  { id: "all", label: "Everything" },
  { id: "payments", label: "Payments and banking" },
  { id: "tax", label: "Tax" },
  { id: "devices", label: "Devices" },
  { id: "messaging", label: "Messaging" },
] as const;

type Category = Exclude<(typeof toolFilters)[number]["id"], "all">;

/** Category and icon per connection; names, text and status come from the Connections module. */
const kinds: Record<string, [Category, LucideIcon]> = {
  "Mobile money providers": ["payments", Smartphone],
  "Card settlement files": ["payments", Wallet],
  "Bank statements": ["payments", Banknote],
  "Tax authority systems": ["tax", Receipt],
  "Tank gauges": ["devices", Cpu],
  "Forecourt controllers": ["devices", Cpu],
  "Payment terminals": ["payments", Building2],
  "Weighing scales": ["devices", Scale],
  "Barcode scanners and receipt printers": ["devices", Printer],
  Messaging: ["messaging", MessagesSquare],
};

const tools = moduleBySlug("connections")!.connections.map((c) => {
  const kind = kinds[c.name];
  if (!kind) throw new Error(`Integrations: no category for "${c.name}"`);
  return { ...c, category: kind[0], icon: kind[1] };
});

/** Phones show a short list first; the rest are a button away. */
const PHONE_LIMIT = 6;

export function Integrations() {
  const [filter, setFilter] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);
  const matching = tools.filter((t) => filter === "all" || t.category === filter);
  // Only the inline style is capped: `hidden md:flex` keeps every card in the
  // markup, so the desktop grid is untouched and nothing is hidden from search
  // engines or from a phone with JavaScript off.
  const hiddenOnPhone = (i: number) => !showAll && i >= PHONE_LIMIT;
  const extra = Math.max(0, matching.length - PHONE_LIMIT);

  return (
    <section id="integrations" data-anchor aria-labelledby="integrations-title" className="relative isolate">
      <Backdrop tone="plain" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="integrations-title" eyebrow="Integrations and compliance" title="Payments, tax, devices and messaging, each with its status."
          lead="Every outside system is designed to arrive through one inbox that stores each message, ignores duplicates and retries failures. None of these connections is live yet." />

        <div className="mt-12 rounded-panel border border-line bg-surface p-3 sm:p-6 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 lg:flex-row lg:items-center">
            <p className="flex items-start gap-2.5 text-[0.8125rem] font-medium text-body">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
              Ask the team before relying on any status shown here.
            </p>
            <div role="group" aria-label="Filter integrations" className="flex flex-wrap gap-1 self-start rounded-full bg-accent-soft p-1">
              {toolFilters.map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => { setFilter(f.id); setShowAll(false); }}
                  className={cn("min-h-8 rounded-full px-3.5 text-xs font-semibold transition", filter === f.id ? "bg-ink text-bg" : "text-body hover:text-ink")}>
                  {f.label}
                  {f.id === "all" && ` (${tools.length})`}
                </button>
              ))}
            </div>
          </div>
          <p role="status" className="sr-only">{matching.length} integrations shown</p>
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {matching.map(({ name, icon: Icon, text, status }, i) => (
              <li key={name} className={cn("animate-swap flex-col rounded-card border border-line bg-surface p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-lift sm:p-6",
                hiddenOnPhone(i) ? "hidden md:flex" : "flex")}>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-full border border-accent-line bg-accent-soft text-accent-text sm:size-12"><Icon className="size-5" aria-hidden /></span>
                  <StatusChip status={status} className="mt-1" />
                </div>
                <h3 className="mt-3.5 text-[1.0625rem] font-semibold text-ink sm:mt-5">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-body">{text}</p>
              </li>
            ))}
          </ul>
          {extra > 0 && !showAll && (
            <button type="button" onClick={() => setShowAll(true)}
              className="mt-5 min-h-11 w-full rounded-full border border-line-strong bg-surface px-5 text-[0.8125rem] font-semibold text-ink md:hidden">
              Show all {matching.length} connections
              <span className="sr-only">, {extra} more below the {PHONE_LIMIT} shown</span>
            </button>
          )}
        </div>

        <div className="on-dark relative mt-8 flex flex-col justify-between gap-5 overflow-hidden rounded-card bg-inverse-band p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-inverse-accent uppercase">Which services does the business use?</p>
            <h3 className="mt-2 text-xl font-semibold text-inverse-text">Tell us what needs to connect.</h3>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <ContactLink topic="connections" className={buttonClass("brand")}>Ask about connections <ArrowRight className="size-4" aria-hidden /></ContactLink>
            <Link href="/platform/connections" className={buttonClass("ghostLight")}>How connections work</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
