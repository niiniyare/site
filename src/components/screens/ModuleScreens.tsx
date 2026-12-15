import { CircleCheck, CloudOff, Printer, RefreshCw, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/cn";
import { Badge, Panel, Shell, Stat, Table, badgeTone, type Tone } from "./primitives";

/*
 * Product screens for the module pages. All names, references and figures are
 * invented sample data; the frame around every screen says so.
 */

const check = (tone: Tone, text: string) => (
  <p key={text} className="flex items-center gap-2 border-b border-screen-line py-[6px] text-[11px] last:border-0">
    {tone === "good"
      ? <CircleCheck className="size-3.5 shrink-0 text-ok" />
      : <TriangleAlert className={cn("size-3.5 shrink-0", tone === "bad" ? "text-bad" : "text-warn")} />}
    <span className="min-w-0 flex-1">{text}</span>
  </p>
);

/** Forecourt: the shift close screen, on the cashier step. */
export function ShiftCloseScreen() {
  const steps = ["Meters", "Tanks", "Credit", "Cashiers", "Review"];
  return (
    <Shell active="Forecourt" title="Close shift" subtitle="Sample station · Day shift · 06:00 to 18:00"
      actions={<span className="rounded-md bg-screen-chart px-3 py-1.5 text-[11px] font-semibold text-screen-on-chart">Review and close</span>}>
      <ol className="grid grid-cols-5 gap-2 text-[11px] font-semibold">
        {steps.map((s, i) => (
          <li key={s} className={cn("flex items-center gap-2 rounded-lg border px-2.5 py-2",
            i < 3 ? "border-screen-line bg-screen-panel text-screen-ink" : i === 3 ? "border-screen-chart bg-screen-panel text-screen-ink" : "border-screen-line text-screen-muted")}>
            <span className={cn("grid size-5 place-items-center rounded-full text-[10px]", i < 3 ? "bg-ok/15 text-ok" : i === 3 ? "bg-screen-chart text-screen-on-chart" : "bg-screen-line")}>
              {i < 3 ? "✓" : i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
      <div className="grid grid-cols-4 gap-3">
        <Stat label="Litres sold" value="6,240 L" note="Eight nozzles" />
        <Stat label="Expected" value="KSh 1.08M" note="Fuel and shop" />
        <Stat label="Accounted" value="KSh 1.08M" note="Cash, mobile, card, credit" />
        <Stat label="Open differences" value="0" note="Ready to close" tone="good" />
      </div>
      <div className="flex min-h-0 flex-1 gap-3">
        <Panel focus title="Cashier balances" className="flex-[1.6]">
          <Table template="1.2fr 1fr 1fr 0.8fr 1.3fr" columns={["Cashier", "Expected", "Accounted", "Diff.", "Resolution"]}
            phone={{ keep: [0, 2, 4], template: "1fr 1.1fr 1.3fr" }}
            rows={[
              ["Cashier A", "KSh 372,500", "KSh 372,000", <span key="d" className="text-bad">−500</span>, <Badge key="b" tone="warn">Charged to cashier</Badge>],
              ["Cashier B", "KSh 418,200", "KSh 418,200", "0", <Badge key="b" tone="good">Balanced</Badge>],
              ["Cashier C", "KSh 291,050", "KSh 291,250", <span key="d" className="text-ok">+200</span>, <Badge key="b" tone="info">Excess recorded</Badge>],
            ]} />
          <p className="mt-auto pt-2 text-[10px] text-screen-muted max-md:text-[12px]">Mobile money: 64 payments imported · Card: 12 payments imported</p>
        </Panel>
        <Panel title="Checks before close" className="flex-1">
          {check("good", "Every nozzle has a closing reading")}
          {check("good", "Tank variances within tolerance")}
          {check("good", "Credit slips within customer limits")}
          {check("good", "Every cashier difference resolved")}
          {check("good", "No unmatched payments in the window")}
          {check("good", "Deliveries in the window have dips")}
        </Panel>
      </div>
    </Shell>
  );
}

/** Forecourt: tank reconciliation for the shift. */
export function WetstockScreen() {
  const rows: [string, string, string, string, string, string, string, Tone, string][] = [
    ["T1 · Petrol", "18,460", "+9,000", "−3,120", "24,340", "24,300", "−40 L", "good", "−1.3%"],
    ["T2 · Diesel", "11,050", "0", "−2,480", "8,570", "8,610", "+40 L", "good", "+1.6%"],
    ["T3 · Diesel", "22,900", "0", "−640", "22,260", "22,150", "−110 L", "bad", "−17%"],
  ];
  const points = [50, 48, 51, 47, 46, 44, 45, 42, 40, 39, 37, 36];
  return (
    <Shell active="Forecourt" title="Tank reconciliation" subtitle="Sample station · Day shift · litres">
      <Panel focus title="Expected against dipped, per tank">
        <Table template="1.3fr 0.9fr 0.9fr 0.9fr 0.9fr 0.9fr 0.8fr 1fr"
          columns={["Tank", "Opening", "Receipts", "Sales", "Expected", "Dip", "Variance", "Of sales"]}
          phone={{ keep: [0, 5, 6, 7], template: "1.4fr 1fr 1fr 1fr" }}
          rows={rows.map(([t, o, r, s, e, d, v, tone, pct]) => [t, o, r, s, e, d, v, <Badge key="b" tone={tone}>{pct}</Badge>])} />
        <p className="mt-2 flex items-center gap-1.5 text-[10px] text-bad max-md:text-[12px]"><TriangleAlert className="size-3" />T3 is outside tolerance: a reason is needed before the shift can close.</p>
      </Panel>
      <div className="flex min-h-0 flex-1 gap-3">
        <Panel title="Cumulative variance, T3, last 30 days" className="flex-[1.6]">
          <svg viewBox="0 0 110 50" preserveAspectRatio="none" className="min-h-0 w-full flex-1">
            <line x1="0" x2="110" y1="25" y2="25" stroke="var(--screen-grid)" vectorEffect="non-scaling-stroke" />
            <polyline fill="none" stroke="var(--status-bad)" strokeWidth="2" vectorEffect="non-scaling-stroke"
              points={points.map((v, i) => `${i * 10},${v - 20}`).join(" ")} />
          </svg>
          <p className="text-[10px] text-screen-muted">A steady fall points to a slow leak or regular loss, not a bad dip.</p>
        </Panel>
        <Panel title="Reason for T3" className="flex-1">
          {["Dip error", "Suspected leak", "Meter fault", "Delivery", "Unknown"].map((r, i) => (
            <p key={r} className={cn("mb-1 rounded-md border px-2 py-1 text-[11px]", i === 1 ? "border-screen-chart font-semibold text-screen-ink" : "border-screen-line")}>{r}</p>
          ))}
          <p className="mt-1 text-[10px] text-screen-muted">Above twice the tolerance: goes to the area manager.</p>
        </Panel>
      </div>
    </Shell>
  );
}

/** Area manager: the exception register. */
export function ExceptionsScreen() {
  return (
    <Shell active="Reports" title="Exception register" subtitle="Sample area · this week">
      <div className="grid grid-cols-4 gap-3">
        <Stat label="Tank variances" value="3" note="With a reason" tone="warn" />
        <Stat label="Write-offs" value="2" note="1 waiting for you" tone="warn" />
        <Stat label="Over-limit credit" value="1" note="Approved" />
        <Stat label="Back-dated entries" value="1" note="Within two days" />
      </div>
      <Panel focus title="Exceptions" className="flex-1">
        <Table template="0.8fr 1fr 1.3fr 0.9fr 1.4fr 1fr" columns={["Day", "Station", "Type", "Amount", "Reason", "Status"]}
          phone={{ keep: [1, 2, 5], template: "1fr 1.4fr 1.1fr" }}
          rows={[
            ["Mon", "Site C", "Tank variance", "−110 L", "Suspected leak", <Badge key="s" tone="warn">Pending</Badge>],
            ["Mon", "Site A", "Cash write-off", "KSh 1,800", "Drive-off", <Badge key="s" tone="warn">Pending</Badge>],
            ["Tue", "Site B", "Over-limit credit", "KSh 24,000", "Fleet top-up", <Badge key="s" tone="good">Approved</Badge>],
            ["Wed", "Site C", "Tank variance", "−90 L", "Dip error", <Badge key="s" tone="good">Approved</Badge>],
            ["Thu", "Site D", "Back-dated entry", "Shift close", "Power cut", <Badge key="s" tone="good">Approved</Badge>],
            ["Fri", "Site A", "Cash write-off", "KSh 600", "Counting error", <Badge key="s" tone="good">Approved</Badge>],
            ["Fri", "Site C", "Tank variance", "−70 L", "Suspected leak", <Badge key="s" tone="bad">Repeated</Badge>],
          ]} />
      </Panel>
    </Shell>
  );
}

/** Finance: a credit customer's statement. */
export function StatementScreen() {
  const ages: [string, number][] = [["Current", 62], ["1 to 30 days", 24], ["31 to 60 days", 10], ["Over 60", 4]];
  return (
    <Shell active="Customers" title="Customer statement" subtitle="Sample Haulage Ltd · fleet account"
      actions={<span className="rounded-md border border-screen-line bg-screen-panel px-3 py-1.5 text-[11px] font-semibold text-screen-ink">Email statement</span>}>
      <div className="grid grid-cols-4 gap-3">
        <Stat label="Credit limit" value="KSh 500,000" note="Per company" />
        <Stat label="Balance" value="KSh 318,400" note="64% of limit" tone="info" />
        <Stat label="Vehicles" value="6" note="Monthly litre limits" />
        <Stat label="Overdue" value="KSh 12,700" note="Over 60 days" tone="warn" />
      </div>
      <div className="flex min-h-0 flex-1 gap-3">
        <Panel focus title="Recent entries" className="flex-[1.7]">
          <Table template="0.7fr 1.6fr 1fr 1fr" columns={["Date", "Entry", "Amount", "Balance"]}
            phone={{ keep: [1, 2, 3], template: "1.8fr 1fr 1fr" }}
            rows={[
              ["Fri", "Credit slip 0412 · Vehicle 03 · Diesel", "34,000", "318,400"],
              ["Fri", "Credit slip 0411 · Vehicle 01 · Diesel", "25,500", "284,400"],
              ["Thu", "Payment received · bank", "−120,000", "258,900"],
              ["Wed", "Credit slip 0410 · Vehicle 05 · Petrol", "18,000", "378,900"],
              ["Tue", "Credit slip 0409 · Vehicle 03 · Diesel", "40,800", "360,900"],
            ]} />
        </Panel>
        <Panel title="Age of balance" className="flex-1">
          <div className="space-y-2">
            {ages.map(([label, pct]) => (
              <div key={label}>
                <div className="flex justify-between text-[11px]"><span>{label}</span><span className="font-bold text-screen-ink">{pct}%</span></div>
                <div className="mt-1 h-1.5 rounded-full bg-screen-line"><div className="h-full rounded-full bg-screen-chart" style={{ width: `${pct}%` }} /></div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </Shell>
  );
}

/** Inventory: a stock count in progress. */
export function StockCountScreen() {
  return (
    <Shell active="Stock" title="Stock count" subtitle="Sample branch · spot check · shelf A">
      <div className="grid grid-cols-4 gap-3">
        <Stat label="Lines counted" value="42 of 60" note="In progress" tone="info" />
        <Stat label="Differences" value="3" note="Reasons needed" tone="warn" />
        <Stat label="Expiring soon" value="4" note="Within 60 days" tone="warn" />
        <Stat label="Count value" value="KSh 186,400" note="At cost" />
      </div>
      <Panel focus title="Count lines" className="flex-1">
        <Table template="1.6fr 0.9fr 0.9fr 0.7fr 0.7fr 0.6fr 1.2fr"
          columns={["Item", "Batch", "Expiry", "System", "Counted", "Diff.", "Reason"]}
          phone={{ keep: [0, 4, 6], template: "1.5fr 0.8fr 1.3fr" }}
          rows={[
            ["Cooking oil 1 L", "B-2207", "Mar 27", "48", "48", "0", <Badge key="r" tone="good">Matches</Badge>],
            ["Milk 500 ml", "B-2231", "Dec 26", "36", "33", <span key="d" className="text-bad">−3</span>, <Badge key="r" tone="warn">Expired, wastage</Badge>],
            ["Rice 5 kg", "B-2190", "Aug 27", "20", "19", <span key="d" className="text-bad">−1</span>, <Badge key="r" tone="warn">Damaged</Badge>],
            ["Sugar 1 kg", "B-2215", "Jun 27", "64", "64", "0", <Badge key="r" tone="good">Matches</Badge>],
            ["Tea leaves 250 g", "B-2202", "Jan 27", "30", "32", <span key="d" className="text-ok">+2</span>, <Badge key="r" tone="info">Transfer not received</Badge>],
            ["Maize flour 2 kg", "B-2240", "Apr 27", "55", "55", "0", <Badge key="r" tone="good">Matches</Badge>],
          ]} />
      </Panel>
    </Shell>
  );
}

/** Restaurant: the kitchen display for one station. */
export function KitchenScreen() {
  const tickets: { table: string; age: string; state: "NEW" | "LATE" | "OVERDUE"; items: [string, string?][] }[] = [
    { table: "Table 7", age: "3 min", state: "NEW", items: [["2 × Grilled chicken", "No chilli"], ["1 × Beef burger", "Allergen: gluten"]] },
    { table: "Takeaway 21", age: "9 min", state: "LATE", items: [["1 × Fish fillet"], ["2 × Chips", "Extra salt"]] },
    { table: "Table 3", age: "16 min", state: "OVERDUE", items: [["3 × Beef skewers", "Course 2 · fire"], ["1 × Veg grill"]] },
    { table: "QR · Table 12", age: "1 min", state: "NEW", items: [["1 × Chicken wrap", "Modified"]] },
  ];
  const tone = { NEW: "good", LATE: "warn", OVERDUE: "bad" } as const;
  return (
    <Shell active="Kitchen" title="Kitchen display · Grill" subtitle="Sample outlet · dinner service"
      actions={
        <div className="flex gap-1.5 text-[10.5px] font-semibold">
          {["Grill", "Fryer", "Cold", "Expo"].map((s, i) => (
            <span key={s} className={cn("rounded-md px-2.5 py-1", i === 0 ? "bg-screen-active text-screen-on-active" : "border border-screen-line bg-screen-panel")}>{s}</span>
          ))}
        </div>
      }>
      <div data-focus className="grid min-h-0 flex-1 grid-cols-4 gap-3 max-md:grid-cols-1">
        {tickets.map((t) => (
          <div key={t.table} className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-screen-line bg-screen-panel">
            <div className={cn("flex items-center justify-between px-3 py-2", badgeTone[tone[t.state]])}>
              <span className="text-[12px] font-bold">{t.table}</span>
              <span className="text-[10px] font-bold max-md:text-[12px]">{t.state} · {t.age}</span>
            </div>
            <ul className="flex-1 space-y-2 p-3 text-[11.5px] max-md:text-[13px]">
              {t.items.map(([item, note]) => (
                <li key={item}>
                  <span className="font-semibold text-screen-ink">{item}</span>
                  {note && <span className="block text-[10px] text-screen-muted max-md:text-[12px]">{note}</span>}
                </li>
              ))}
            </ul>
            <div className="flex gap-1.5 border-t border-screen-line p-2 text-[10.5px] font-semibold max-md:text-[12px]">
              <span className="flex-1 rounded-md bg-screen-chart py-1.5 text-center text-screen-on-chart">Bump</span>
              <span className="rounded-md border border-screen-line px-2 py-1.5">Hold</span>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-screen-muted">Late after 8 minutes, overdue after 15 at this station. Recall: last 5 bumped tickets.</p>
    </Shell>
  );
}

/** Multi-branch: stations compared side by side. */
export function BranchCompareScreen() {
  const sites: [string, number, string, string, string, Tone][] = [
    ["Site A", 100, "8,400 L", "KSh 9.80", "0.6 L", "good"],
    ["Site B", 82, "6,900 L", "KSh 10.40", "0.4 L", "good"],
    ["Site C", 71, "5,950 L", "KSh 9.10", "3.1 L", "bad"],
    ["Site D", 58, "4,870 L", "KSh 9.60", "1.2 L", "warn"],
    ["Site E", 44, "3,700 L", "KSh 11.20", "0.5 L", "good"],
  ];
  return (
    <Shell active="Group" title="Station comparison" subtitle="Sample area · last 30 days · per day">
      <Panel title="Litres sold per day" className="h-44">
        <div className="flex min-h-0 flex-1 items-stretch gap-4 px-2">
          {sites.map(([name, v]) => (
            <div key={name} className="flex flex-1 flex-col justify-end">
              <div className={cn("rounded-t-md", v === 100 ? "bg-screen-chart" : "bg-screen-chart-soft")} style={{ height: `${v}%` }} />
              <span className="mt-1 text-center text-[10px] text-screen-muted">{name}</span>
            </div>
          ))}
        </div>
      </Panel>
      <Panel focus title="Side by side" className="flex-1">
        <Table template="1fr 1fr 1fr 1.2fr 1fr" columns={["Station", "Litres / day", "Margin / L", "Loss / 1,000 L", "Status"]}
          phone={{ keep: [0, 1, 4], template: "1fr 1.1fr 1.2fr" }}
          rows={sites.map(([name, , litres, margin, loss, tone]) => [name, litres, margin, loss,
            <Badge key="s" tone={tone}>{tone === "good" ? "Within range" : tone === "warn" ? "Watch" : "Investigate"}</Badge>])} />
      </Panel>
    </Shell>
  );
}

/** Data ownership: a record with its audit trail drawer open. */
export function AuditScreen() {
  const history: [string, string, string][] = [
    ["Closing reading entered", "Station manager · typed", "18:04"],
    ["Shift closed and posted", "Station manager", "18:21"],
    ["Correction requested", "Area manager · reading typed as 105,230", "Next day 09:12"],
    ["Correction approved", "Director", "Next day 10:40"],
    ["Rows superseded", "Original kept in audit view", "Next day 10:40"],
  ];
  return (
    <Shell active="Audit" title="Meter readings · Day shift" subtitle="Sample station · closed · corrected once">
      <div className="flex min-h-0 flex-1 gap-3">
        <Panel focus title="Readings" className="flex-[1.5]">
          <Table template="0.7fr 1fr 1fr 0.9fr 0.8fr" columns={["Nozzle", "Opening", "Closing", "Litres", "Source"]}
            phone={{ keep: [0, 2, 4], template: "0.8fr 1.4fr 1.2fr" }}
            rows={[
              ["N1", "88,120", "89,310", "1,190", "Typed"],
              ["N2", "61,400", "62,280", "880", "Typed"],
              ["N3", "104,210", <span key="c"><s className="text-screen-muted">105,230</s> 105,320</span>, "1,110", <Badge key="b" tone="info">Corrected</Badge>],
              ["N4", "47,900", "48,650", "750", "Typed"],
            ]} />
          <p className="mt-auto rounded-lg border border-screen-line bg-screen p-2 text-[10px] max-md:text-[12px]">This shift has one approved correction. Reports show the corrected figures.</p>
        </Panel>
        <div className="flex w-72 shrink-0 flex-col rounded-xl border border-screen-line bg-screen-panel p-3.5">
          <p className="text-xs font-bold text-screen-ink">History · N3 closing reading</p>
          <ol className="mt-3 space-y-3 border-l border-screen-line pl-3">
            {history.map(([what, who, when]) => (
              <li key={what} className="relative text-[11px]">
                <span className="absolute top-1 -left-[17px] size-2 rounded-full bg-screen-chart" />
                <span className="block font-semibold text-screen-ink">{what}</span>
                <span className="block text-[10px] text-screen-muted">{who} · {when}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Shell>
  );
}

/** Point of sale: the till while the store is offline. */
export function TillOfflineScreen() {
  const lines: [string, string, string][] = [["Maize flour 2 kg", "2", "380"], ["Milk 500 ml", "3", "195"], ["Bread 400 g", "1", "70"], ["Bar soap · multi-buy 3 for 2", "3", "280"]];
  return (
    <Shell active="Point of sale" title="Till 2" subtitle="Sample store · shift open since 08:00"
      actions={
        <div className="flex gap-1.5 text-[10.5px] font-semibold">
          <span className="flex items-center gap-1 rounded-full bg-warn/15 px-2.5 py-1 text-warn"><CloudOff className="size-3" />Offline</span>
          <span className="flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-1 text-accent-text"><RefreshCw className="size-3" />7 sales queued</span>
          <span className="flex items-center gap-1 rounded-full bg-ok/15 px-2.5 py-1 text-ok"><Printer className="size-3" />Printer ready</span>
        </div>
      }>
      <div className="flex min-h-0 flex-1 gap-3">
        <div className="grid flex-[1.4] grid-cols-3 content-start gap-2">
          {["Maize flour", "Cooking oil", "Sugar", "Milk", "Rice", "Bar soap", "Tea leaves", "Salt", "Bread"].map((p) => (
            <div key={p} className="rounded-xl border border-screen-line bg-screen-panel p-2.5">
              <span className="mb-2 grid h-12 place-items-center rounded-lg bg-screen text-base font-semibold text-screen-ink">{p.slice(0, 2)}</span>
              <span className="block text-[11px] font-semibold text-screen-ink">{p}</span>
            </div>
          ))}
        </div>
        <Panel focus title="Current sale" className="flex-1">
          {lines.map(([name, qty, amount]) => (
            <p key={name} className="flex items-center gap-2 border-b border-screen-line py-1.5 text-[11px] max-md:text-[13px]">
              <span className="min-w-0 flex-1 font-semibold text-screen-ink">{name}</span>
              <span>× {qty}</span>
              <span className="w-10 text-right font-bold text-screen-ink">{amount}</span>
            </p>
          ))}
          <p className="mt-1 text-[10px] text-ok max-md:text-[12px]">Multi-buy applied: one bar soap free</p>
          <p className="mt-auto flex items-center justify-between pt-2"><span className="text-xs font-semibold">Total</span><span className="text-xl font-semibold text-screen-ink">KSh 925</span></p>
          <div className="mt-2 grid grid-cols-3 gap-1.5 text-[10px] font-bold max-md:text-[12px]">
            <span className="rounded-lg border border-screen-chart bg-screen-panel py-2 text-center text-screen-ink">Cash</span>
            <span className="rounded-lg border border-screen-line py-2 text-center">Card</span>
            <span className="rounded-lg border border-screen-line py-2 text-center">Store credit</span>
          </div>
          <p className="mt-2 rounded-lg bg-screen p-2 text-[10px] max-md:text-[12px]">Receipt printed. This sale will sync when the store is back online.</p>
        </Panel>
      </div>
    </Shell>
  );
}

/** Connections: the payments inbox. */
export function PaymentsInboxScreen() {
  return (
    <Shell active="Connections" title="Integration inbox" subtitle="Sample group · mobile money and card · today">
      <div className="grid grid-cols-4 gap-3">
        <Stat label="Received" value="1,284" note="Stored before processing" />
        <Stat label="Matched" value="1,271" note="To cashier and shift" tone="good" />
        <Stat label="Duplicates ignored" value="9" note="Same reference" tone="info" />
        <Stat label="Failed" value="4" note="Retry available" tone="bad" />
      </div>
      <div className="flex min-h-0 flex-1 gap-3">
        <Panel focus title="Messages" className="flex-[1.6]">
          <Table template="1.3fr 1fr 0.9fr 1.1fr" columns={["Reference", "Provider", "Amount", "Status"]}
            phone={{ keep: [0, 2, 3], template: "1.3fr 0.9fr 1.1fr" }}
            rows={[
              ["SAMPLE-7F2Q", "Mobile money", "2,050", <Badge key="s" tone="good">Matched</Badge>],
              ["SAMPLE-7F2Q", "Mobile money", "2,050", <Badge key="s" tone="info">Duplicate ignored</Badge>],
              ["SAMPLE-7F2R", "Mobile money", "640", <Badge key="s" tone="warn">Unmatched</Badge>],
              ["SAMPLE-C091", "Card settlement", "48,300", <Badge key="s" tone="good">Matched</Badge>],
              ["SAMPLE-7F2T", "Mobile money", "1,180", <Badge key="s" tone="bad">Failed</Badge>],
            ]} />
        </Panel>
        <Panel title="SAMPLE-7F2T" className="flex-1">
          <p className="text-[11px]">Till number not mapped to a station.</p>
          <p className="mt-2 text-[10px] text-screen-muted">Attempts: 3 · last at 14:02</p>
          <div className="mt-auto flex gap-1.5 text-[10.5px] font-semibold">
            <span className="flex-1 rounded-md bg-screen-chart py-1.5 text-center text-screen-on-chart">Retry</span>
            <span className="flex-1 rounded-md border border-screen-line py-1.5 text-center">Assign</span>
          </div>
        </Panel>
      </div>
    </Shell>
  );
}
