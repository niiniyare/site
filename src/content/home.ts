import {
  Banknote, BarChart3, BookOpenCheck, Boxes, Building2, FileText, Lock,
  MessagesSquare, Network, ScanBarcode, ShoppingCart, Smartphone, Truck,
  Wallet, type LucideIcon,
} from "lucide-react";
import type { ScreenId } from "@/components/screens/ProductScreen";

/** Hero segmented control. "fuel" uses an interim screen until Task 31 adds a forecourt screen. */
export const heroIndustries: { id: string; label: string; screen: ScreenId; value: string }[] = [
  { id: "fuel", label: "Fuel station", screen: "dashboard", value: "Pump sales, wetstock and station accounts in one record." },
  { id: "retail", label: "Retail & wholesale", screen: "pos", value: "Counter, bulk pricing and branch stock, kept in agreement." },
  { id: "restaurant", label: "Restaurant", screen: "pos", value: "Orders, kitchen tickets and recipe costing on one system." },
  { id: "distribution", label: "Distribution", screen: "delivery", value: "Warehouse stock followed through to the customer's door." },
  { id: "services", label: "Services", screen: "documents", value: "Projects, invoicing and profitability on one record." },
];

export const philosophyPromises = [
  { title: "Less effort", text: "Sophisticated business management without complicated systems or excessive administration." },
  { title: "More clarity", text: "Reliable, consistent financial data gives decision-makers the complete context they need." },
  { title: "Your data, your control", text: "The business keeps control of its own data, with access governed by roles, not guesswork." },
];

export const systemModules: { id: string; title: string; text: string }[] = [
  { id: "operations", title: "Operations", text: "Day-to-day activity, from counters and forecourts to warehouses and projects." },
  { id: "finance", title: "Finance", text: "Reliable financial data, built from the same records operations creates." },
  { id: "inventory", title: "Inventory", text: "Stock levels, movement and valuation, connected to every sale and purchase." },
  { id: "intelligence", title: "Business intelligence", text: "A clear read of the business, without a separate recount." },
];

export const principles: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ScanBarcode, title: "Accessible technology", text: "Built around the people who use it, not around the technology itself." },
  { icon: FileText, title: "Practical administration", text: "Everyday tasks stay short enough to learn on the job, not in a manual." },
  { icon: Lock, title: "Data ownership", text: "The business keeps control of its own data, under roles it sets." },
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

export const toolFilters = [
  { id: "all", label: "Everything" },
  { id: "payments", label: "Payments" },
  { id: "banking", label: "Banking" },
  { id: "tax", label: "Tax" },
  { id: "devices", label: "Devices & IoT" },
  { id: "messaging", label: "Messaging" },
] as const;

export type ToolCategory = Exclude<(typeof toolFilters)[number]["id"], "all">;
export type ToolStatus = "Planned" | "By design";

export const tools: { name: string; kind: string; category: ToolCategory; icon: LucideIcon; text: string; status: ToolStatus }[] = [
  { name: "M-Pesa", kind: "Mobile money", category: "payments", icon: Smartphone, text: "Match mobile money payments to sales.", status: "Planned" },
  { name: "Card & online payments", kind: "Card and online", category: "payments", icon: Wallet, text: "Take card and online checkout payments.", status: "Planned" },
  { name: "Bank collections", kind: "Banking", category: "banking", icon: Building2, text: "Follow payments that arrive by bank.", status: "Planned" },
  { name: "Bank statement import", kind: "Banking", category: "banking", icon: Banknote, text: "Bring bank statements in for reconciliation.", status: "Planned" },
  { name: "KRA eTIMS", kind: "Tax invoicing", category: "tax", icon: BookOpenCheck, text: "Prepare sales records for tax invoicing.", status: "Planned" },
  { name: "Forecourt pump controllers", kind: "Devices & IoT", category: "devices", icon: Network, text: "Receive pump and tank readings from forecourt hardware.", status: "Planned" },
  { name: "Barcode scanners & printers", kind: "Devices & IoT", category: "devices", icon: ScanBarcode, text: "Standard scanners and receipt printers at the counter.", status: "By design" },
  { name: "WhatsApp Business", kind: "Messaging", category: "messaging", icon: MessagesSquare, text: "Share receipts and reminders in chat.", status: "Planned" },
  { name: "Bulk SMS", kind: "Messaging", category: "messaging", icon: Smartphone, text: "Send offers and balance reminders by text.", status: "Planned" },
  { name: "Email delivery", kind: "Messaging", category: "messaging", icon: FileText, text: "Email invoices and statements to customers.", status: "By design" },
];

export const plans: { id: "starter" | "growth" | "group"; name: string; text: string; featured?: boolean; features: string[] }[] = [
  { id: "starter", name: "Starter", text: "For one operating unit getting off fragmented tools.", features: ["One location", "Core operations and finance", "Standard support"] },
  { id: "growth", name: "Growth", text: "For growing, multi-branch operations.", featured: true, features: ["Several branches, compared side by side", "Inventory and purchasing", "Roles and permissions", "Priority onboarding"] },
  { id: "group", name: "Group", text: "For multi-subsidiary groups and complex operations.", features: ["Consolidated group reporting", "Multiple subsidiaries, one structure", "Data ownership controls", "Dedicated onboarding"] },
];

export const outcomes = [
  { before: "Sales, stock and accounts live in separate tools that rarely agree.", after: "One connected system where operations and finance tell the same story." },
  { before: "Branch and subsidiary figures are gathered by hand, after the fact.", after: "Branches and subsidiaries roll up into one view as they trade." },
  { before: "Reconciling payments, stock and receipts is a manual, recurring task.", after: "Each sale updates stock, payments and reports together, once." },
];

export const tourSteps: { id: string; label: string; icon: LucideIcon; screen: ScreenId; title: string; text: string; points: string[] }[] = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3, screen: "dashboard", title: "Today's figures, side by side", text: "Sales, margin, payments, stock value and activity together.", points: ["Today's sales and margin", "Performance by branch", "Fast and slow movers"] },
  { id: "pos", label: "Point of sale", icon: ShoppingCart, screen: "pos", title: "A counter that keeps up", text: "Try it: add items, choose how the customer pays and complete a demo sale.", points: ["Tap to add products", "Cash, mobile money or credit", "Clear running total"] },
  { id: "forecourt", label: "Forecourt & wetstock", icon: Network, screen: "forecourt", title: "Pump sales and tank variance in one place", text: "Pump readings, tank dips and the variance between them, by shift.", points: ["Litres and sales per pump", "Dip vs. book variance", "Shift close summary"] },
  { id: "stock", label: "Stock & purchasing", icon: Boxes, screen: "stock", title: "Stock you can trust", text: "Quantities, reorder points and what is moving, tied to purchasing.", points: ["Low-stock flags", "Supplier purchase orders", "Transfers between branches"] },
  { id: "finance", label: "Finance & reports", icon: Wallet, screen: "money", title: "Money matched to records", text: "Each payment sits next to the sale or invoice it settles.", points: ["Split by payment type", "Unmatched payments listed", "Reports ready when asked"] },
  { id: "branches", label: "Branches", icon: Truck, screen: "branches", title: "Compare every branch from one place", text: "Takings, stock value and open issues, side by side.", points: ["Side-by-side totals", "Branch stock value", "Open issues flagged"] },
];
