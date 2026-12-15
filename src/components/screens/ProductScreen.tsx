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
import { ScreenDialog } from "./ScreenDialog";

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
 *
 * Below `md` the inline copy is cropped to the screen's focus region (the
 * element each screen marks with `data-focus`), because the whole canvas
 * scaled down to phone width renders its smallest text at about 3px. The
 * crop is laid out as ordinary HTML at its authored text sizes — see
 * `.screen.crop` in globals.css — and the whole screen stays one tap away in
 * a dialog. Tablet and desktop are unchanged.
 */
export function ProductScreen({ id, className }: { id: ScreenId; className?: string }) {
  const frame = cn("overflow-hidden rounded-xl border border-line bg-screen", className);
  const title = screenTitle(id);
  const caption = (
    <p className="flex items-center justify-between gap-2 border-t border-line bg-surface px-3 py-1.5 text-[0.6875rem] font-semibold text-muted">
      <span>{title}</span>
      <span data-sample className="rounded-full bg-surface-2 px-2 py-0.5 text-ink">Sample data</span>
    </p>
  );

  if (id === "pos")
    return (
      <figure className={frame} role="group" aria-label="Interactive point of sale demo with sample data">
        {/* Cropped like the rest, so the buttons render at their real size
            rather than scaled down. No dialog: the till is live, and a second
            copy of it would keep its own separate cart. */}
        <div className="screen compact crop"><div><PosScreen /></div></div>
        {caption}
      </figure>
    );

  const picture = pictures[id];
  const label = `${picture.title} screen with sample data`;
  return (
    <figure className={frame}>
      <div className="screen crop" role="img" aria-label={label}>
        <div aria-hidden>{picture.render()}</div>
      </div>
      {caption}
      <ScreenDialog title={title}>
        {/* The caption is repeated inside the dialog: it is a separate view of
            the same sample data and must say so on its own. */}
        <figure className="overflow-hidden rounded-xl border border-line bg-screen">
          <div className="screen" role="img" aria-label={label}>
            <div aria-hidden>{picture.render()}</div>
          </div>
          {caption}
        </figure>
      </ScreenDialog>
    </figure>
  );
}
