import type { ReactNode } from "react";
import {
  BarChart3, Boxes, ChefHat, FileText, Fuel, History, Inbox, LayoutDashboard, Network,
  ShoppingCart, Users, Wallet,
} from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/*
 * The shared kit for every product screen. Screens use only the screen-*
 * tokens from globals.css (plus the status colours), so they look native in
 * light and dark. Everything shown in a screen is invented sample data.
 */

const menu = [
  { group: "", items: [["Dashboard", LayoutDashboard], ["Point of sale", ShoppingCart], ["Kitchen", ChefHat]] },
  { group: "Operations", items: [["Forecourt", Fuel], ["Stock", Boxes]] },
  { group: "Money", items: [["Money", Wallet], ["Customers", Users], ["Accounting", BarChart3]] },
  { group: "Control", items: [["Reports", FileText], ["Group", Network], ["Audit", History], ["Connections", Inbox]] },
] as const;

export function Sidebar({ active, className }: { active: string; className?: string }) {
  return (
    <div className={cn("w-40 shrink-0 flex-col border-r border-screen-line bg-screen-panel p-2.5 text-screen-text", className)}>
      <p className="flex items-center gap-1.5 px-1.5 pb-2 text-[12px] font-bold text-screen-ink">
        <span className="size-4 rounded-full bg-screen-chart" />{site.name}
      </p>
      {menu.map(({ group, items }) => (
        <div key={group}>
          {group && <p className="mt-2 mb-0.5 px-2 text-[9px] text-screen-muted">{group}</p>}
          {items.map(([label, Icon]) => (
            <p key={label} className={cn("flex items-center gap-2 rounded-lg px-2 py-[6px] text-[10.5px] font-semibold", label === active && "bg-screen-active text-screen-on-active")}>
              <Icon className="size-3" />{label}
            </p>
          ))}
        </div>
      ))}
      <p className="mt-auto flex items-center gap-2 rounded-lg border border-screen-line p-1.5 text-[10px] font-semibold text-screen-ink">
        <span className="grid size-6 place-items-center rounded-full bg-screen-chart-soft text-[9px] text-screen-ink">SM</span>Sample user
      </p>
    </div>
  );
}

/** App window used by every screen: sidebar and content. Flat, light chrome, no device bezel. */
export function Shell({ active, title, subtitle, children, compact, actions }: {
  active: string; title: string; subtitle: string; children: ReactNode;
  /** Drops the sidebar on phones, where the screen uses its narrow layout. */
  compact?: boolean;
  actions?: ReactNode;
}) {
  return (
    <div className="flex h-full bg-screen text-left text-[13px] text-screen-text">
      <Sidebar active={active} className={compact ? "hidden sm:flex" : "flex"} />
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-base font-semibold text-screen-ink">{title}</p>
            <p className="text-[11px] text-screen-muted">{subtitle}</p>
          </div>
          {actions}
        </div>
        {children}
      </div>
    </div>
  );
}

export function Panel({ title, className, children, aside }: { title: string; className?: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className={cn("flex min-h-0 flex-col overflow-hidden rounded-xl border border-screen-line bg-screen-panel p-3.5", className)}>
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <p className="text-xs font-bold text-screen-ink">{title}</p>
        {aside}
      </div>
      {children}
    </div>
  );
}

export function Stat({ label, value, note, tone }: { label: string; value: string; note: string; tone?: Tone }) {
  return (
    <div className="rounded-xl border border-screen-line bg-screen-panel p-3">
      <p className="text-[11px] font-semibold text-screen-muted">{label}</p>
      <p className="mt-0.5 text-lg font-semibold whitespace-nowrap text-screen-ink">{value}</p>
      <p className={cn("text-[10px]", tone ? toneText[tone] : "text-screen-muted")}>{note}</p>
    </div>
  );
}

export type Tone = "good" | "warn" | "bad" | "info";

export const badgeTone: Record<Tone, string> = {
  good: "bg-ok/15 text-ok",
  warn: "bg-warn/15 text-warn",
  bad: "bg-bad/12 text-bad",
  info: "bg-accent-soft text-accent-text",
};

export const toneText: Record<Tone, string> = {
  good: "text-ok",
  warn: "text-warn",
  bad: "text-bad",
  info: "text-accent-text",
};

export function Badge({ tone, children, className }: { tone: Tone; children: ReactNode; className?: string }) {
  return <span className={cn("inline-block rounded-full px-2 py-0.5 text-[10px] font-bold whitespace-nowrap", badgeTone[tone], className)}>{children}</span>;
}

/** A simple table: fixed column template, header row, then rows. */
export function Table({ columns, template, rows, className }: {
  columns: string[];
  template: string;
  rows: ReactNode[][];
  className?: string;
}) {
  return (
    <div className={cn("text-[11px]", className)}>
      <div className="grid gap-x-3 border-b border-screen-line pb-1.5 text-[9.5px] font-bold text-screen-muted uppercase" style={{ gridTemplateColumns: template }}>
        {columns.map((c) => <span key={c}>{c}</span>)}
      </div>
      {rows.map((cells, i) => (
        <div key={i} className="grid items-center gap-x-3 border-b border-screen-line py-[6px] last:border-0" style={{ gridTemplateColumns: template }}>
          {cells.map((cell, j) => <span key={j} className={cn("min-w-0", j === 0 && "font-semibold text-screen-ink")}>{cell}</span>)}
        </div>
      ))}
    </div>
  );
}
