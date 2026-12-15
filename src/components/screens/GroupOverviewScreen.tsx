import { Panel, Shell } from "./primitives";

const subsidiaries = [
  { name: "Sample Retail Co.", salesM: 1.84, branches: [["Central", "KSh 740k"], ["Market", "KSh 610k"], ["Riverside", "KSh 490k"]] },
  { name: "Sample Distribution Ltd.", salesM: 0.92, branches: [["Depot A", "KSh 560k"], ["Depot B", "KSh 360k"]] },
  { name: "Sample Services Ltd.", salesM: 0.31, branches: [["Head office", "KSh 310k"]] },
];

/** Consolidated view across subsidiaries and branches. All figures are invented sample data. */
export function GroupOverviewScreen() {
  const total = subsidiaries.reduce((sum, s) => sum + s.salesM, 0);
  return (
    <Shell active="Group" title="Group overview" subtitle="Sample Group Holdings · today">
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-screen-line bg-screen-panel p-3">
          <p className="text-[11px] font-semibold text-screen-muted">Subsidiaries</p>
          <p className="mt-0.5 text-lg font-semibold text-screen-ink">{subsidiaries.length}</p>
          <p className="text-[10px] text-accent-text">Consolidated</p>
        </div>
        <div className="rounded-xl border border-screen-line bg-screen-panel p-3">
          <p className="text-[11px] font-semibold text-screen-muted">Group sales</p>
          <p className="mt-0.5 text-lg font-semibold text-screen-ink">KSh {total.toFixed(1)}M</p>
          <p className="text-[10px] text-accent-text">Today, combined</p>
        </div>
        <div className="rounded-xl border border-screen-line bg-screen-panel p-3">
          <p className="text-[11px] font-semibold text-screen-muted">Branches</p>
          <p className="mt-0.5 text-lg font-semibold text-screen-ink">6</p>
          <p className="text-[10px] text-screen-muted">Across the group</p>
        </div>
      </div>

      <div data-focus className="grid flex-1 grid-cols-3 gap-3 max-md:grid-cols-1">
        {subsidiaries.map((sub) => (
          <Panel key={sub.name} title={sub.name} className="flex-1">
            <p className="text-xs text-screen-muted max-md:text-[12px]">Sales today</p>
            <p className="text-sm font-bold text-screen-ink">KSh {sub.salesM.toFixed(2)}M</p>
            <div className="mt-2.5 space-y-1.5 border-t border-screen-line pt-2.5">
              {sub.branches.map(([name, sales]) => (
                <div key={name} className="flex items-center justify-between text-[11px] max-md:text-[13px]">
                  <span className="truncate text-screen-text">{name}</span>
                  <span className="font-semibold text-screen-ink">{sales}</span>
                </div>
              ))}
            </div>
          </Panel>
        ))}
      </div>
    </Shell>
  );
}
