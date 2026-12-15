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
              <div className={cn("rounded-t-md", v === 100 ? "bg-accent" : "bg-accent-line")} style={{ height: `${v}%` }} />
            </div>
          ))}
        </div>
      ) : (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="min-h-0 w-full flex-1">
          <polygon points={`0,100 ${points} 100,100`} fill="var(--screen-chart-soft)" fillOpacity="0.5" />
          <polyline points={points} fill="none" stroke="var(--screen-chart)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      <div className="mt-1.5 flex justify-between gap-3 px-1 text-[10px] text-screen-muted">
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
          <div key={label} className="rounded-xl border border-screen-line bg-screen-panel p-3">
            <p className="text-[11px] font-semibold text-screen-muted">{label}</p>
            <p className="mt-0.5 text-lg font-semibold whitespace-nowrap text-screen-ink">{value}</p>
            <p className="text-[10px] text-accent-text">{note}</p>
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
                      <span>{label}</span><span className="font-bold text-screen-ink">{percent}%</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-screen">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          )}
        </div>
      )}
      <Panel focus title={table.title} className="flex-1">
        <div className="grid grid-cols-[1.6fr_1fr_auto] gap-x-3 border-b border-screen-line pb-1.5 text-[10px] font-bold text-screen-muted uppercase max-md:text-[11px]">
          {table.columns.map((c, i) => <span key={c} className={cn(i === 2 && "w-20 text-right")}>{c}</span>)}
        </div>
        {table.rows.map(({ cells: [a, b, c], tone }, i) => (
          <div key={a} className={cn("grid grid-cols-[1.6fr_1fr_auto] items-center gap-x-3 border-b border-screen-line py-[7px] text-xs max-md:text-[13px]", (chart || split) && i > 2 && "hidden max-md:grid")}>
            <span className="truncate font-semibold text-screen-ink">{a}</span>
            <span>{b}</span>
            <span className="w-20 text-right">
              <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold max-md:text-[12px]", badgeTone[tone])}>{c}</span>
            </span>
          </div>
        ))}
      </Panel>
    </Shell>
  );
}
