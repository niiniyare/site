import type { ReactNode } from "react";
import { BarChart3, Boxes, Building2, FileText, LayoutDashboard, ShoppingCart, Truck, Users, Wallet } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

const menu = [
  { group: "", items: [["Dashboard", LayoutDashboard], ["Point of sale", ShoppingCart]] },
  { group: "Selling", items: [["Money", Wallet], ["Customers", Users], ["Documents", FileText]] },
  { group: "Stock", items: [["Stock", Boxes], ["Delivery", Truck], ["Shops", Building2]] },
  { group: "Office", items: [["Accounting", BarChart3]] },
] as const;

export function Sidebar({ active, className }: { active: string; className?: string }) {
  return (
    <div className={cn("w-40 shrink-0 flex-col border-r border-slate-200 bg-white p-2.5", className)}>
      <p className="flex items-center gap-1.5 px-1.5 pb-2 text-[12px] font-bold text-ink">
        <span className="size-4 rounded bg-brand-700" />{site.name}
      </p>
      {menu.map(({ group, items }) => (
        <div key={group}>
          {group && <p className="mt-2.5 mb-1 px-2 text-[9px] text-slate-500">{group}</p>}
          {items.map(([label, Icon]) => (
            <p key={label} className={cn("flex items-center gap-2 rounded-md px-2 py-[7px] text-[10.5px] font-semibold", label === active && "bg-ink text-white")}>
              <Icon className="size-3" />{label}
            </p>
          ))}
        </div>
      ))}
      <p className="mt-auto flex items-center gap-2 rounded-lg border border-slate-200 p-1.5 text-[10px] font-semibold text-ink">
        <span className="grid size-6 place-items-center rounded-full bg-brand-100 text-[9px] text-brand-800">MG</span>Demo owner
      </p>
    </div>
  );
}

/** App window used by every report screen and the till: sidebar and content. */
export function Shell({ active, title, subtitle, children, compact }: {
  active: string; title: string; subtitle: string; children: ReactNode;
  /** Drops the sidebar on phones, where the screen uses its narrow layout. */
  compact?: boolean;
}) {
  return (
    <div className="flex h-full bg-[#f4f7fd] text-left text-[13px] text-slate-600">
      <Sidebar active={active} className={compact ? "hidden sm:flex" : "flex"} />
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-base font-semibold text-ink">{title}</p>
          <p className="text-[11px] text-slate-600">{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Panel({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex min-h-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-3.5", className)}>
      <p className="mb-2.5 text-xs font-bold text-slate-900">{title}</p>
      {children}
    </div>
  );
}

export type Tone = "good" | "warn" | "info";

export const badgeTone: Record<Tone, string> = {
  good: "bg-emerald-50 text-emerald-700",
  warn: "bg-amber-50 text-amber-800",
  info: "bg-brand-50 text-brand-700",
};
