import { cn } from "@/lib/cn";
import type { ReportSpec } from "./data";
import { Panel, Shell, badgeTone } from "./primitives";

function Chart({ chart }: { chart: NonNullable<ReportSpec["chart"]> }) {
  const { values, labels, type } = chart;
  const points = values.map((v, i) => `${(i / (values.length - 1)) * 100},${100 - v}`).join(" ");
  return (
    <>
      {type === "bars" ? (
        <div className="flex min-h-0 flex-1 items-stretch gap-3 px-1">
          {values.map((v, i) => (
            <div key={labels[i]} className="flex flex-1 flex-col justify-end">
              <div className={cn("rounded-t-md", v === 100 ? "bg-brand-700" : "bg-brand-200")} style={{ height: `${v}%` }} />
            </div>
          ))}
        </div>
      ) : (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="min-h-0 w-full flex-1">
          <polygon points={`0,100 ${points} 100,100`} fill="#eef2ff" />
          <polyline points={points} fill="none" stroke="#4338ca" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      <div className="mt-1.5 flex justify-between gap-3 px-1 text-[10px] text-slate-500">
        {labels.map((l) => <span key={l} className="flex-1 text-center">{l}</span>)}
      </div>
    </>
  );
}

/** One layout drives all reporting screens; only the data differs. */
export function ReportScreen({ spec }: { spec: ReportSpec }) {
  const { stats, chart, split, table } = spec;
  return (
    <Shell active={spec.menu} title={spec.title} subtitle={spec.subtitle}>
      <div className="grid grid-cols-4 gap-3">
        {stats.map(([label, value, note]) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="text-[11px] font-semibold text-slate-500">{label}</p>
            <p className="mt-0.5 text-lg font-semibold whitespace-nowrap text-slate-900">{value}</p>
            <p className="text-[10px] text-brand-700">{note}</p>
          </div>
        ))}
      </div>
      {(chart || split) && (
        <div className="flex h-44 gap-3">
          {chart && (
            <Panel title={chart.title} className="flex-[1.7]"><Chart chart={chart} /></Panel>
          )}
          {split && (
            <Panel title={split.title} className="flex-1">
              <div className="space-y-1.5">
                {split.rows.map(([label, percent]) => (
                  <div key={label}>
                    <div className="flex justify-between text-[11px]">
                      <span>{label}</span><span className="font-bold text-slate-900">{percent}%</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-brand-600" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          )}
        </div>
      )}
      <Panel title={table.title} className="flex-1">
        <div className="grid grid-cols-[1.6fr_1fr_auto] gap-x-3 border-b border-slate-100 pb-1.5 text-[10px] font-bold text-slate-500 uppercase">
          {table.columns.map((c, i) => <span key={c} className={cn(i === 2 && "w-20 text-right")}>{c}</span>)}
        </div>
        {table.rows.map(({ cells: [a, b, c], tone }, i) => (
          <div key={a} className={cn("grid grid-cols-[1.6fr_1fr_auto] items-center gap-x-3 border-b border-slate-50 py-[7px] text-xs", (chart || split) && i > 2 && "hidden")}>
            <span className="truncate font-semibold text-slate-800">{a}</span>
            <span>{b}</span>
            <span className="w-20 text-right">
              <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold", badgeTone[tone])}>{c}</span>
            </span>
          </div>
        ))}
      </Panel>
    </Shell>
  );
}
