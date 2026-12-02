import { cn } from "@/lib/cn";
import { DashboardScreen } from "./DashboardScreen";
import { ForecourtScreen } from "./ForecourtScreen";
import { GroupOverviewScreen } from "./GroupOverviewScreen";
import { reports } from "./data";
import { PosScreen } from "./PosScreen";
import { ReportScreen } from "./ReportScreen";

export type ScreenId = keyof typeof reports | "pos" | "forecourt" | "group";

const titles: Partial<Record<ScreenId, string>> = { forecourt: "Forecourt", group: "Group overview" };

/**
 * A scalable product screen. The counter demo is interactive; the rest are
 * pictures. `framed` adds a thin hairline window border, not a device bezel —
 * the flat, lighter style the brief calls for.
 */
export function ProductScreen({ id, framed, className }: { id: ScreenId; framed?: boolean; className?: string }) {
  const frame = cn(
    "overflow-hidden rounded-xl bg-white",
    framed && "border border-ink/10 p-0.5 shadow-card sm:rounded-2xl",
    className,
  );
  if (id === "pos")
    return (
      <div className={frame} role="group" aria-label="Interactive point of sale demo">
        <div className="screen compact overflow-hidden rounded-lg"><div><PosScreen /></div></div>
      </div>
    );
  const title = id === "dashboard" ? "Business dashboard" : id === "forecourt" || id === "group" ? titles[id] : reports[id].title;
  return (
    <div className={frame} role="img" aria-label={`${title} screen with sample data`}>
      <div className="screen overflow-hidden rounded-lg" aria-hidden>
        <div>
          {id === "dashboard" ? <DashboardScreen />
            : id === "forecourt" ? <ForecourtScreen />
              : id === "group" ? <GroupOverviewScreen />
                : <ReportScreen spec={reports[id]} />}
        </div>
      </div>
    </div>
  );
}
