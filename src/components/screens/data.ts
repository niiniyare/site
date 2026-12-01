import type { Tone } from "./primitives";

export interface ReportSpec {
  menu: string;
  title: string;
  subtitle: string;
  stats: [label: string, value: string, note: string][];
  chart?: { title: string; type: "bars" | "line"; values: number[]; labels: string[] };
  split?: { title: string; rows: [label: string, percent: number][] };
  table: { title: string; columns: string[]; rows: { cells: string[]; tone: Tone }[] };
}

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const row = (tone: Tone, ...cells: string[]) => ({ tone, cells });

/** All figures are invented sample data. */
export const reports = {
  dashboard: {
    menu: "Dashboard", title: "Today", subtitle: "All shops",
    stats: [["Sales", "KSh 84,250", "146 receipts"], ["Gross profit", "KSh 19,430", "23% margin"], ["Stock value", "KSh 1.2M", "612 items"], ["Low stock", "7", "Reorder today"]],
    chart: { title: "Sales this week", type: "bars", values: [52, 64, 48, 71, 86, 100, 58], labels: week },
    split: { title: "Payments today", rows: [["Mobile money", 58], ["Cash", 27], ["Bank", 9], ["Credit", 6]] },
    table: { title: "Fast movers", columns: ["Item", "Sold", "Status"], rows: [row("good", "Maize flour 2kg", "64", "In stock"), row("warn", "Cooking oil 1L", "41", "Low"), row("good", "Sugar 1kg", "38", "In stock")] },
  },
  money: {
    menu: "Money", title: "Money and receipts", subtitle: "Today",
    stats: [["Collected", "KSh 79,180", "94% of sales"], ["Mobile money", "KSh 48,870", "81 payments"], ["Cash", "KSh 22,750", "In drawer"], ["Unmatched", "2", "Needs review"]],
    split: { title: "How customers paid", rows: [["Mobile money", 58], ["Cash", 27], ["Bank", 9], ["Credit", 6]] },
    table: { title: "Recent receipts", columns: ["Receipt", "Amount", "Status"], rows: [row("good", "R-1048 · Mobile", "KSh 1,240", "Matched"), row("good", "R-1047 · Cash", "KSh 380", "Matched"), row("warn", "R-1046 · Mobile", "KSh 2,050", "Check"), row("info", "R-1045 · Credit", "KSh 940", "On account"), row("good", "R-1044 · Bank", "KSh 6,300", "Matched")] },
  },
  accounting: {
    menu: "Accounting", title: "Accounting", subtitle: "This month",
    stats: [["Income", "KSh 1.84M", "Sales and other"], ["Expenses", "KSh 1.41M", "Incl. stock"], ["Net margin", "23.4%", "Month to date"], ["Tax set aside", "KSh 62,100", "For review"]],
    chart: { title: "Income trend", type: "line", values: [34, 46, 41, 58, 55, 72, 68, 84, 92], labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9"] },
    split: { title: "Expense mix", rows: [["Stock", 72], ["Salaries", 16], ["Rent", 8], ["Other", 4]] },
    table: { title: "Latest entries", columns: ["Entry", "Amount", "Type"], rows: [row("warn", "Supplier invoice", "KSh 48,000", "Expense"), row("good", "Day sales", "KSh 84,250", "Income"), row("warn", "Electricity", "KSh 6,420", "Expense")] },
  },
  customers: {
    menu: "Customers", title: "Customers", subtitle: "Credit and follow-up",
    stats: [["Customers", "428", "36 new"], ["Owing", "KSh 96,300", "31 accounts"], ["Overdue", "8", "Over 30 days"], ["Reminders", "12", "Ready to send"]],
    split: { title: "Age of balances", rows: [["0–7 days", 46], ["8–30 days", 34], ["31–60 days", 14], ["Older", 6]] },
    table: { title: "Accounts to follow up", columns: ["Customer", "Balance", "Status"], rows: [row("warn", "Account 014", "KSh 12,400", "Overdue"), row("info", "Account 027", "KSh 8,150", "Due soon"), row("good", "Account 031", "KSh 3,900", "On plan"), row("warn", "Account 044", "KSh 7,720", "Overdue"), row("good", "Account 052", "KSh 1,280", "On plan")] },
  },
  documents: {
    menu: "Documents", title: "Documents", subtitle: "Quotes, invoices and receipts",
    stats: [["Invoices", "64", "This month"], ["Quotes", "18", "7 open"], ["Receipts", "2,914", "Searchable"], ["Awaiting", "5", "Approval"]],
    table: { title: "Recent documents", columns: ["Document", "Value", "Status"], rows: [row("good", "Invoice INV-208", "KSh 24,600", "Paid"), row("info", "Quote Q-091", "KSh 58,000", "Sent"), row("warn", "Invoice INV-207", "KSh 9,300", "Unpaid"), row("good", "Delivery note D-77", "KSh 14,150", "Signed"), row("info", "Quote Q-090", "KSh 7,800", "Draft"), row("good", "Invoice INV-206", "KSh 3,450", "Paid")] },
  },
  delivery: {
    menu: "Delivery", title: "Deliveries", subtitle: "Today's route",
    stats: [["Orders", "23", "Today"], ["Packing", "5", "In store"], ["On the way", "7", "3 riders"], ["Delivered", "11", "Confirmed"]],
    split: { title: "Progress", rows: [["Delivered", 48], ["On the way", 30], ["Packing", 22]] },
    table: { title: "Orders", columns: ["Order", "Area", "Stage"], rows: [row("good", "ORD-318", "Zone A", "Delivered"), row("info", "ORD-319", "Zone C", "On the way"), row("warn", "ORD-320", "Zone B", "Packing"), row("info", "ORD-321", "Zone A", "On the way"), row("good", "ORD-322", "Zone D", "Delivered")] },
  },
  stock: {
    menu: "Stock", title: "Stock control", subtitle: "Main shop",
    stats: [["Items", "612", "Active"], ["Stock value", "KSh 1.2M", "At cost"], ["Low stock", "7", "Reorder"], ["Expiring", "4", "Within 60 days"]],
    chart: { title: "Units moved", type: "bars", values: [40, 55, 62, 49, 78, 96, 44], labels: week },
    split: { title: "By category", rows: [["Food", 44], ["Household", 27], ["Drinks", 19], ["Other", 10]] },
    table: { title: "Needs attention", columns: ["Item", "On hand", "Status"], rows: [row("warn", "Cooking oil 1L", "6", "Reorder"), row("warn", "Milk 500ml", "9", "Expiring"), row("info", "Rice 5kg", "14", "In transfer")] },
  },
  branches: {
    menu: "Shops", title: "All shops", subtitle: "Compare today",
    stats: [["Shops", "3", "All open"], ["Sales", "KSh 84,250", "Combined"], ["Staff on duty", "9", "Across shops"], ["Open issues", "3", "To review"]],
    chart: { title: "Sales by shop", type: "bars", values: [100, 68, 43], labels: ["Central", "Market", "Station"] },
    split: { title: "Share of stock value", rows: [["Central", 52], ["Market", 31], ["Station", 17]] },
    table: { title: "Shop summary", columns: ["Shop", "Sales", "Status"], rows: [row("good", "Central", "KSh 40,100", "On track"), row("good", "Market", "KSh 27,000", "On track"), row("warn", "Station", "KSh 17,150", "Low stock")] },
  },
} satisfies Record<string, ReportSpec>;
