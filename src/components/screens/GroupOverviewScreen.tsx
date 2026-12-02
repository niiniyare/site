import { Panel, Shell } from "./primitives";

const subsidiaries = [
  { name: "Sample Retail Co.", sales: "KSh 1.84M", branches: [["Central", "KSh 740k"], ["Market", "KSh 610k"], ["Riverside", "KSh 490k"]] },
  { name: "Sample Distribution Ltd.", sales: "KSh 920k", branches: [["Depot A", "KSh 560k"], ["Depot B", "KSh 360k"]] },
  { name: "Sample Services Ltd.", sales: "KSh 310k", branches: [["Head office", "KSh 310k"]] },
];

/** Consolidated view across subsidiaries and branches. All figures are invented sample data. */
export function GroupOverviewScreen() {
  const total = subsidiaries.reduce((sum, s) => sum + parseFloat(s.sales.replace(/[^\d.]/g, "")), 0);
  return (
    <Shell active="Group" title="Group overview" subtitle="Sample Group Holdings · today">
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-ink/10 bg-white p-3">
          <p className="text-[11px] font-semibold text-slate-500">Subsidiaries</p>
          <p className="mt-0.5 text-lg font-semibold text-slate-900">{subsidiaries.length}</p>
          <p className="text-[10px] text-royal">Consolidated</p>
        </div>
        <div className="rounded-xl border border-ink/10 bg-white p-3">
          <p className="text-[11px] font-semibold text-slate-500">Group sales</p>
          <p className="mt-0.5 text-lg font-semibold text-slate-900">KSh {total.toFixed(1)}M</p>
          <p className="text-[10px] text-royal">Today, combined</p>
        </div>
        <div className="rounded-xl border border-ink/10 bg-white p-3">
          <p className="text-[11px] font-semibold text-slate-500">Branches</p>
          <p className="mt-0.5 text-lg font-semibold text-slate-900">6</p>
          <p className="text-[10px] text-slate-500">Across the group</p>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-3">
        {subsidiaries.map((sub) => (
          <Panel key={sub.name} title={sub.name} className="flex-1">
            <p className="text-xs text-slate-500">Sales today</p>
            <p className="text-sm font-bold text-slate-900">{sub.sales}</p>
            <div className="mt-2.5 space-y-1.5 border-t border-ink/10 pt-2.5">
              {sub.branches.map(([name, sales]) => (
                <div key={name} className="flex items-center justify-between text-[11px]">
                  <span className="truncate text-slate-700">{name}</span>
                  <span className="font-semibold text-slate-900">{sales}</span>
                </div>
              ))}
            </div>
          </Panel>
        ))}
      </div>
    </Shell>
  );
}
