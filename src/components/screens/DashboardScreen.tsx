import { Bell, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { Sidebar } from "./primitives";

const cards = [
  ["Sales revenue", "KSh 84,250", "+12% on last week", "M0 18 C10 6 18 22 28 12 S44 2 58 10"],
  ["Credit sales", "KSh 5,140", "6 invoices", "M0 20 L20 18 L34 14 L46 10 L58 4"],
  ["Owed to you", "KSh 18,900", "11 customers", "M0 12 C12 10 20 16 30 14 S46 8 58 9"],
  ["Cost of goods", "KSh 64,820", "Sold today", "M0 16 C8 2 20 4 28 14 S46 24 58 12"],
  ["Gross profit", "KSh 19,430", "+9% on last week", "M0 20 C10 18 16 4 28 8 S44 20 58 6"],
  ["Expenses", "KSh 3,200", "Today", "M0 14 L14 14 L28 12 L42 13 L58 12"],
  ["Net profit", "KSh 16,230", "+8% on last week", "M0 18 C12 20 18 6 30 10 S46 16 58 4"],
  ["Net margin", "19.3%", "Sample figure", "M0 10 C10 14 20 8 30 12 S48 14 58 9"],
] as const;

const legend = [["Sales", "var(--screen-chart)"], ["Receipts", "var(--screen-chart-2)"], ["Expenses", "var(--screen-chart-3)"]] as const;

/** The overview screen. All figures are invented sample data. */
export function DashboardScreen() {
  return (
    <div className="flex h-full bg-screen text-left text-screen-text">
      <Sidebar active="Dashboard" className="flex" />

      <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3">
        <div className="flex items-center gap-2 text-[10px]">
          <span className="rounded-md border border-screen-line bg-screen-panel px-2.5 py-1.5 font-semibold text-screen-ink">All branches <ChevronDown className="inline size-3" /></span>
          <span className="flex w-64 items-center gap-1.5 rounded-md border border-screen-line bg-screen-panel px-2.5 py-1.5"><Search className="size-3" />Search items, receipts, reports</span>
          <span className="ml-auto rounded-md border border-screen-line bg-screen-panel px-2.5 py-1.5 font-semibold text-screen-ink">+ Add new</span>
          <span className="rounded-md bg-accent px-3 py-1.5 font-semibold text-on-accent">Open till</span>
          <Bell className="size-3.5" />
        </div>
        <div>
          <p className="text-[15px] font-semibold text-screen-ink">Good afternoon</p>
          <p className="text-[9.5px]">Sample branch &middot; today&apos;s figures</p>
        </div>
        <div data-focus className="grid grid-cols-4 gap-2 max-md:grid-cols-2">
          {cards.map(([label, value, note, path], i) => (
            <div key={label} className={cn("rounded-lg border p-2.5", i === 0 ? "border-screen-hero bg-screen-hero text-screen-hero-text" : "border-screen-line bg-screen-panel")}>
              <p className="text-[9.5px] max-md:text-[12px]">{label}</p>
              <div className="mt-1.5 flex items-center justify-between gap-1">
                <p className={cn("text-[15px] font-semibold whitespace-nowrap max-md:text-[17px]", i === 0 ? "text-screen-hero-text" : "text-screen-ink")}>{value}</p>
                <svg viewBox="0 0 58 26" className="h-5 w-12 shrink-0"><path d={path} fill="none" stroke={i === 0 ? "var(--screen-chart-2)" : "var(--screen-chart)"} strokeWidth="1.5" /></svg>
              </div>
              <p className={cn("mt-1.5 text-[8.5px] max-md:text-[12px]", i === 0 ? "text-screen-hero-text" : "text-ok")}>{note}</p>
            </div>
          ))}
        </div>
        <div className="flex min-h-0 flex-1 gap-2">
          <div className="flex min-w-0 flex-[2.3] flex-col rounded-lg border border-screen-line bg-screen-panel p-3">
            <p className="text-[11px] font-semibold text-screen-ink">Money over the week</p>
            <p className="mt-1 flex gap-3 text-[9px]">
              {legend.map(([name, colour]) => <span key={name} className="flex items-center gap-1"><span className="size-1.5 rounded-full" style={{ background: colour }} />{name}</span>)}
            </p>
            <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="mt-2 min-h-0 w-full flex-1">
              {[10, 40, 70, 100].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="var(--screen-grid)" vectorEffect="non-scaling-stroke" />)}
              <path d="M0 100 C30 100 42 24 72 24 S110 100 138 100 C160 100 170 42 205 42 S245 100 268 100 C300 100 330 70 360 76 S390 98 400 100 L400 110 L0 110 Z" fill="var(--screen-chart)" opacity="0.08" />
              <path d="M0 100 C30 100 42 24 72 24 S110 100 138 100 C160 100 170 42 205 42 S245 100 268 100 C300 100 330 70 360 76 S390 98 400 100" fill="none" stroke="var(--screen-chart-2)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d="M0 106 L400 106" stroke="var(--screen-chart-3)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="flex justify-between text-[8.5px]">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d}>{d}</span>)}</p>
          </div>
          <div className="flex min-w-0 flex-1 flex-col rounded-lg border border-screen-line bg-screen-panel p-3">
            <p className="text-[11px] font-semibold text-screen-ink">How customers paid</p>
            <div className="relative mx-auto my-auto size-24">
              <svg viewBox="0 0 42 42" className="size-full -rotate-90" fill="none" strokeWidth="5">
                <circle cx="21" cy="21" r="16" stroke="var(--screen-chart-2)" />
                <circle cx="21" cy="21" r="16" stroke="var(--screen-chart)" pathLength="100" strokeDasharray="73 100" />
              </svg>
              <p className="absolute inset-0 grid place-content-center text-center text-[9px]">Today<span className="block text-[11px] font-semibold text-screen-ink">KSh 79k</span></p>
            </div>
            {[["Mobile money", "73%", "bg-accent"], ["Cash and bank", "27%", "bg-screen-chart-2"]].map(([name, share, dot]) => (
              <p key={name} className="flex items-center gap-1.5 text-[9.5px]"><span className={cn("size-1.5 rounded-full", dot)} />{name}<span className="ml-auto font-semibold text-screen-ink">{share}</span></p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
