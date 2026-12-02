import { cn } from "@/lib/cn";
import { DashboardScreen } from "./DashboardScreen";
import { ForecourtScreen } from "./ForecourtScreen";
import { GroupOverviewScreen } from "./GroupOverviewScreen";
import { reports } from "./data";
import {
  AuditScreen, BranchCompareScreen, ExceptionsScreen, KitchenScreen, PaymentsInboxScreen,
  ShiftCloseScreen, StatementScreen, StockCountScreen, TillOfflineScreen, WetstockScreen,
} from "./ModuleScreens";
import { PosScreen } from "./PosScreen";
import { ReportScreen } from "./ReportScreen";

const pictures = {
  dashboard: { title: "Business dashboard", render: () => <DashboardScreen /> },
  forecourt: { title: "Forecourt overview", render: () => <ForecourtScreen /> },
  group: { title: "Group overview", render: () => <GroupOverviewScreen /> },
  "shift-close": { title: "Shift close", render: () => <ShiftCloseScreen /> },
  wetstock: { title: "Tank reconciliation", render: () => <WetstockScreen /> },
  exceptions: { title: "Exception register", render: () => <ExceptionsScreen /> },
  statement: { title: "Customer statement", render: () => <StatementScreen /> },
  "stock-count": { title: "Stock count", render: () => <StockCountScreen /> },
  kitchen: { title: "Kitchen display", render: () => <KitchenScreen /> },
  "branch-compare": { title: "Station comparison", render: () => <BranchCompareScreen /> },
  audit: { title: "Audit trail", render: () => <AuditScreen /> },
  "till-offline": { title: "Till working offline", render: () => <TillOfflineScreen /> },
  "payments-inbox": { title: "Integration inbox", render: () => <PaymentsInboxScreen /> },
  money: { title: reports.money.title, render: () => <ReportScreen spec={reports.money} /> },
  accounting: { title: reports.accounting.title, render: () => <ReportScreen spec={reports.accounting} /> },
  stock: { title: reports.stock.title, render: () => <ReportScreen spec={reports.stock} /> },
} as const;

export type ScreenId = keyof typeof pictures | "pos";

export const screenTitle = (id: ScreenId) => (id === "pos" ? "Point of sale demo" : pictures[id].title);

/**
 * A scalable product screen in a flat window frame, always captioned
 * "Sample data". The counter demo is interactive; the rest are pictures.
 */
export function ProductScreen({ id, className }: { id: ScreenId; className?: string }) {
  const frame = cn("overflow-hidden rounded-xl border border-line bg-screen", className);
  const caption = (
    <p className="flex items-center justify-between gap-2 border-t border-line bg-surface px-3 py-1.5 text-[0.6875rem] font-semibold text-muted">
      <span>{screenTitle(id)}</span>
      <span data-sample className="rounded-full bg-surface-2 px-2 py-0.5 text-ink">Sample data</span>
    </p>
  );
  if (id === "pos")
    return (
      <figure className={frame} role="group" aria-label="Interactive point of sale demo with sample data">
        <div className="screen compact"><div><PosScreen /></div></div>
        {caption}
      </figure>
    );
  return (
    <figure className={frame}>
      <div className="screen" role="img" aria-label={`${pictures[id].title} screen with sample data`}>
        <div aria-hidden>{pictures[id].render()}</div>
      </div>
      {caption}
    </figure>
  );
}
