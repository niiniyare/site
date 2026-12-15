import { Banknote, FileText, Fuel, Lock, Network, ScanBarcode, ShoppingCart, type LucideIcon } from "lucide-react";
import type { ModuleSlug } from "./status";
import type { ScreenId } from "@/components/screens/ProductScreen";

/** Hero segmented control. */
export const heroIndustries: { id: string; label: string; screen: ScreenId; value: string }[] = [
  { id: "fuel", label: "Fuel station", screen: "forecourt", value: "Pump sales, wetstock and station accounts in one record." },
  { id: "retail", label: "Retail & wholesale", screen: "till-offline", value: "A till designed to keep selling offline, with branch stock and prices in agreement." },
  { id: "restaurant", label: "Restaurant", screen: "kitchen", value: "Orders, kitchen tickets and split bills on one system." },
  { id: "distribution", label: "Distribution", screen: "stock-count", value: "Warehouse stock, transfers and purchasing on one record." },
  { id: "services", label: "Services", screen: "statement", value: "Invoicing, receivables and profit by office on one record." },
];

export const philosophyPromises = [
  { title: "Less effort", text: "Sophisticated business management without complicated systems or excessive administration." },
  { title: "More clarity", text: "Reliable, consistent financial data gives decision-makers the complete context they need." },
  { title: "Your data, your control", text: "Designed so that the business keeps control of its own data, with access governed by roles, not guesswork." },
];

export const principles: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ScanBarcode, title: "Accessible technology", text: "Built around the people who use it, not around the technology itself." },
  { icon: FileText, title: "Practical administration", text: "Everyday tasks stay short enough to learn on the job, not in a manual." },
  { icon: Lock, title: "Data ownership", text: "Designed so that the business keeps control of its own data, under roles it sets." },
];

/** Sample org structure. All names and counts are illustrative. */
export const orgSample = {
  group: "Sample Group Holdings",
  subsidiaries: [
    { name: "Sample Retail Co.", branches: 4 },
    { name: "Sample Distribution Ltd.", branches: 2 },
    { name: "Sample Services Ltd.", branches: 1 },
  ],
};

export const plans: { id: "starter" | "growth" | "group"; name: string; text: string; featured?: boolean; features: string[] }[] = [
  { id: "starter", name: "Starter", text: "For one operating unit getting off fragmented tools.", features: ["One location", "Core operations and finance", "Standard support"] },
  { id: "growth", name: "Growth", text: "For growing, multi-branch operations.", featured: true, features: ["Several branches, compared side by side", "Inventory and purchasing", "Roles and permissions", "Priority onboarding"] },
  { id: "group", name: "Group", text: "For multi-subsidiary groups and complex operations.", features: ["Consolidated group reporting", "Multiple subsidiaries, one structure", "Data ownership controls", "Dedicated onboarding"] },
];

export const outcomes = [
  { before: "Sales, stock and accounts live in separate tools that rarely agree.", after: "One connected system, designed so that operations and finance tell the same story." },
  { before: "Branch and subsidiary figures are gathered by hand, after the fact.", after: "Built so that branches and subsidiaries roll up into one view as they trade." },
  { before: "Reconciling payments, stock and receipts is a manual, recurring task.", after: "Designed so that each sale updates stock, payments and reports together, once." },
];

export const tourSteps: { id: string; label: string; icon: LucideIcon; screen: ScreenId; module: ModuleSlug; title: string; text: string; points: string[] }[] = [
  { id: "pos", label: "Point of sale", icon: ShoppingCart, screen: "pos", module: "point-of-sale", title: "A counter that keeps up", text: "Try it: add items, choose how the customer pays and complete a demo sale. The till is designed to keep selling when the internet drops.", points: ["Tap to add products", "Clear running total", "Online, printing and syncing shown plainly"] },
  { id: "shift-close", label: "Shift close", icon: Fuel, screen: "shift-close", module: "forecourt-management", title: "Close the shift in the order the work is done", text: "Meters, tanks, credit, cashiers, then one review. It is built so that the shift cannot close while a difference is open.", points: ["Opening readings locked", "Every cashier balanced", "Posted in one step, or not at all"] },
  { id: "wetstock", label: "Wetstock", icon: Network, screen: "wetstock", module: "forecourt-management", title: "Every tank reconciled, every shift", text: "Opening stock, deliveries and meter sales give the expected dip. It is built so that anything outside tolerance needs a reason.", points: ["Dips by depth or litres", "Tolerances you set", "Cumulative variance over 30 days"] },
  { id: "finance", label: "Finance and reconciliation", icon: Banknote, screen: "money", module: "finance", title: "Money matched to records", text: "Sales and takings are designed to post by themselves, with each mobile money and card payment keeping its reference so it can be ticked off against the statement.", points: ["Split by payment type", "Unmatched payments listed", "Clearing accounts by provider"] },
  { id: "group", label: "Group view", icon: Network, screen: "branch-compare", module: "multi-branch", title: "Every site side by side", text: "Volume, margin and losses for each site in one table, and combined at company and group level.", points: ["Sites grouped by region or owner", "Same records as each site's reports", "Drill down to the shift"] },
];
