import { cn } from "@/lib/cn";
import { badgeTone, Panel, Shell, type Tone } from "./primitives";

const pumps = [
  { name: "Pump 1 · Super", litres: 842, sales: "KSh 143,140" },
  { name: "Pump 2 · Super", litres: 760, sales: "KSh 129,200" },
  { name: "Pump 3 · Diesel", litres: 910, sales: "KSh 154,700" },
  { name: "Pump 4 · Diesel", litres: 688, sales: "KSh 116,960" },
];

const tanks: { name: string; dip: string; book: string; variance: string; tone: Tone }[] = [
  { name: "Tank 1 · Super", dip: "18,420 L", book: "18,460 L", variance: "-0.2%", tone: "good" },
  { name: "Tank 2 · Super", dip: "11,180 L", book: "11,050 L", variance: "+1.2%", tone: "warn" },
  { name: "Tank 3 · Diesel", dip: "22,040 L", book: "22,900 L", variance: "-3.8%", tone: "bad" },
];

/** Forecourt and wetstock. All figures are invented sample data. */
export function ForecourtScreen() {
  const totalLitres = pumps.reduce((sum, p) => sum + p.litres, 0);
  return (
    <Shell active="Forecourt" title="Forecourt" subtitle="Shift 2 · 14:00–22:00">
      <div data-focus className="grid grid-cols-4 gap-3 max-md:grid-cols-2">
        <div className="rounded-xl border border-screen-line bg-screen-panel p-3">
          <p className="text-[11px] font-semibold text-screen-muted max-md:text-[12px]">Litres sold</p>
          <p className="mt-0.5 text-lg font-semibold text-screen-ink">{totalLitres.toLocaleString("en-KE")} L</p>
          <p className="text-[10px] text-accent-text max-md:text-[12px]">This shift</p>
        </div>
        <div className="rounded-xl border border-screen-line bg-screen-panel p-3">
          <p className="text-[11px] font-semibold text-screen-muted max-md:text-[12px]">Pump sales</p>
          <p className="mt-0.5 text-lg font-semibold text-screen-ink">KSh 544,000</p>
          <p className="text-[10px] text-accent-text max-md:text-[12px]">4 pumps active</p>
        </div>
        <div className="rounded-xl border border-screen-line bg-screen-panel p-3">
          <p className="text-[11px] font-semibold text-screen-muted max-md:text-[12px]">Tanks needing attention</p>
          <p className="mt-0.5 text-lg font-semibold text-screen-ink">1</p>
          <p className="text-[10px] text-warn max-md:text-[12px]">Variance over 3%</p>
        </div>
        <div className="rounded-xl border border-screen-line bg-screen-panel p-3">
          <p className="text-[11px] font-semibold text-screen-muted max-md:text-[12px]">Shift status</p>
          <p className="mt-0.5 text-lg font-semibold text-screen-ink">Open</p>
          <p className="text-[10px] text-screen-muted max-md:text-[12px]">Close not yet run</p>
        </div>
      </div>

      <div className="flex h-44 gap-3">
        <Panel title="Pumps this shift" className="flex-1">
          <div className="space-y-2">
            {pumps.map((p) => (
              <div key={p.name} className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-screen-ink">{p.name}</span>
                <span className="text-screen-muted">{p.litres} L</span>
                <span className="font-bold text-screen-ink">{p.sales}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Tank dip vs. book" className="flex-1">
          <div className="space-y-2">
            {tanks.map((t) => (
              <div key={t.name} className="flex items-center justify-between gap-2 text-[11px]">
                <span className="min-w-0 flex-1 truncate font-semibold text-screen-ink">{t.name}</span>
                <span className="text-screen-muted">{t.dip}</span>
                <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold", badgeTone[t.tone])}>{t.variance}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="Shift close summary" className="flex-1">
        <div className="grid grid-cols-3 gap-4 text-[11px]">
          <div>
            <p className="text-screen-muted">Pump sales recorded</p>
            <p className="mt-1 text-sm font-bold text-screen-ink">KSh 544,000</p>
          </div>
          <div>
            <p className="text-screen-muted">Cash and mobile money counted</p>
            <p className="mt-1 text-sm font-bold text-screen-ink">KSh 541,200</p>
          </div>
          <div>
            <p className="text-screen-muted">Difference to review</p>
            <p className="mt-1 text-sm font-bold text-warn">KSh 2,800</p>
          </div>
        </div>
      </Panel>
    </Shell>
  );
}
