import { cn } from "@/lib/cn";
import { DashboardScreen } from "./DashboardScreen";
import { reports } from "./data";
import { PosScreen } from "./PosScreen";
import { ReportScreen } from "./ReportScreen";

export type ScreenId = keyof typeof reports | "pos";

/**
 * A scalable product screen. The counter demo is interactive; the rest are pictures.
 * `framed` adds a dark device edge around it.
 */
export function ProductScreen({ id, framed, className }: { id: ScreenId; framed?: boolean; className?: string }) {
  const frame = cn(
    "overflow-hidden rounded-xl bg-white",
    framed && "border-[3px] border-ink p-0.5 shadow-frame sm:rounded-2xl sm:border-[5px]",
    className,
  );
  if (id === "pos")
    return (
      <div className={frame} role="group" aria-label="Interactive point of sale demo">
        <div className="screen compact overflow-hidden rounded-lg"><div><PosScreen /></div></div>
      </div>
    );
  const title = reports[id].title;
  return (
    <div className={frame} role="img" aria-label={`${id === "dashboard" ? "Business dashboard" : title} screen with sample data`}>
      <div className="screen overflow-hidden rounded-lg" aria-hidden>
        <div>{id === "dashboard" ? <DashboardScreen /> : <ReportScreen spec={reports[id]} />}</div>
      </div>
    </div>
  );
}
