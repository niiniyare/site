import {
  BarChart3, Boxes, Package, ReceiptText, Store, Banknote, BookOpenCheck, Building2, FileText, KeyRound,
  MessagesSquare, Rocket, ShoppingCart, Smartphone, Truck, Users, Wallet, GraduationCap,
} from "lucide-react";
import type { ScreenId } from "@/components/screens/ProductScreen";

export const heroPoints = [
  "Counter & online sales", "Mobile money & cash", "Books & reports",
  "Customer follow-up", "Quotes & receipts", "Dispatch tracking",
];

export const steps = [
  { icon: Store, title: "Ring up the items", text: "Scan or search at the counter, one piece or a full carton." },
  { icon: ReceiptText, title: "Note how they paid", text: "Cash, mobile money, bank, or added to the customer's account." },
  { icon: Package, title: "Shelf counts adjust", text: "Quantities change the moment the sale is saved." },
  { icon: BarChart3, title: "Close with confidence", text: "Look over takings, debts and thin shelves before locking up." },
];

export const features = [
  { id: "pos", label: "Counter", icon: ShoppingCart, title: "Serve walk-ins and bulk buyers", text: "One counter screen that handles single items and bulk orders with their own prices.", tags: ["Single-item checkout", "Bulk price lists"] },
  { id: "stock", label: "Inventory", icon: Boxes, title: "Know what is on the shelf", text: "Live quantities, reorder points and transfers between shops, without a recount.", tags: ["Reorder warnings", "Moves between branches"] },
  { id: "money", label: "Credit", icon: Users, title: "Keep credit under control", text: "Every customer balance with its history, so follow-up starts from facts.", tags: ["Who owes what", "Reminder list"] },
  { id: "dashboard", label: "Insight", icon: BarChart3, title: "Read today at a glance", text: "Sales, margin and payments for each branch, ready when you ask.", tags: ["Margin by day", "Branch comparison"] },
];

export const setupPoints = [
  "Bring in your catalogue, prices, people and opening counts",
  "Agree payment types, receipt design, tax details and who can do what",
  "Coach your staff and check back in the early weeks",
];

export const setupTrack = [
  { title: "Walk us through your shop" },
  { title: "We build your workspace" },
  { title: "Open the counter" },
];

export const setupStats = [
  { value: "3 steps", label: "Guided start" },
  { value: "Live", label: "Team training" },
  { value: "Simple", label: "Daily use" },
];

/** Placeholders. Replace with real, consented customer quotes before launch. */
export const setupQuotes = [
  { quote: "Describe how it felt to move your products and prices into the new system.", who: "Sample customer", role: "Shop owner" },
  { quote: "Describe what your staff could do on their own after the first week.", who: "Sample customer", role: "Branch manager" },
  { quote: "Describe the part of setup where help from the team mattered most.", who: "Sample customer", role: "Wholesale director" },
];

export const setupPillars = [
  { icon: Rocket, title: "Start small", text: "Begin with the products and counter you already have." },
  { icon: KeyRound, title: "Roles and limits", text: "Decide who can discount, refund or view profit." },
  { icon: GraduationCap, title: "Learned on shift", text: "Short screens that a new cashier can learn on shift." },
];

export const showcase: {
  id: string; label: string; icon: typeof Boxes; screen: ScreenId; title: string; text: string; points: string[];
}[] = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3, screen: "dashboard", title: "Today's figures, side by side", text: "Sales, margin, payments, stock value and shop activity together.", points: ["Today's sales and profit", "Performance by shop", "Fast and slow movers"] },
  { id: "pos", label: "Point of sale", icon: ShoppingCart, screen: "pos", title: "A counter that keeps up", text: "Try it: add items, choose how the customer pays and complete a demo sale.", points: ["Tap to add products", "Cash, mobile money or credit", "Clear running total"] },
  { id: "stock", label: "Stock control", icon: Boxes, screen: "stock", title: "Stock you can trust", text: "See quantities, reorder points and what is moving between shops.", points: ["Low-stock flags", "Expiry and batch notes", "Transfers between shops"] },
  { id: "money", label: "Money & receipts", icon: Wallet, screen: "money", title: "Match money to receipts", text: "Each payment sits next to the sale it settles.", points: ["Split by payment type", "Unmatched payments listed", "Credit balances in view"] },
  { id: "branches", label: "Multiple shops", icon: Building2, screen: "branches", title: "Check every branch from one place", text: "Compare takings, stock value and open issues across shops.", points: ["Side-by-side totals", "Branch stock value", "Who is on duty"] },
];

export const toolFilters = [
  { id: "all", label: "Everything" },
  { id: "payments", label: "Money in" },
  { id: "tax", label: "Tax" },
  { id: "messages", label: "Messaging" },
] as const;

export type ToolCategory = Exclude<(typeof toolFilters)[number]["id"], "all">;

export const tools: { name: string; kind: string; category: ToolCategory; icon: typeof Boxes; text: string }[] = [
  { name: "M-Pesa", kind: "Mobile money", category: "payments", icon: Smartphone, text: "Match mobile money payments to sales." },
  { name: "Bank collections", kind: "Banking", category: "payments", icon: Building2, text: "Follow payments that arrive by bank." },
  { name: "Card payments", kind: "Card and online", category: "payments", icon: Wallet, text: "Take card and online checkout payments." },
  { name: "MTN MoMo", kind: "Mobile money", category: "payments", icon: Banknote, text: "Record mobile money across more markets." },
  { name: "PayPal", kind: "Online wallet", category: "payments", icon: Banknote, text: "Accept payments from customers abroad." },
  { name: "KRA eTIMS", kind: "Tax invoicing", category: "tax", icon: BookOpenCheck, text: "Prepare sales records for tax invoicing." },
  { name: "WhatsApp Business", kind: "Messaging", category: "messages", icon: MessagesSquare, text: "Share receipts and reminders in chat." },
  { name: "Bulk SMS", kind: "Messaging", category: "messages", icon: Smartphone, text: "Send offers and balance reminders by text." },
  { name: "Email delivery", kind: "Messaging", category: "messages", icon: FileText, text: "Email invoices and statements to customers." },
];

export const currencies = ["KES", "USD"] as const;
export type Currency = (typeof currencies)[number];

export const plans: {
  id: "starter" | "growth" | "business"; name: string; text: string;
  price: Record<Currency, number>; featured?: boolean; features: string[];
}[] = [
  { id: "starter", name: "Starter", text: "For one counter getting off paper.", price: { KES: 1500, USD: 12 }, features: ["1 shop", "Up to 3 staff accounts", "Point of sale and stock", "Daily sales report"] },
  { id: "growth", name: "Growth", text: "For busy shops that sell on credit.", price: { KES: 3500, USD: 27 }, featured: true, features: ["Up to 3 shops", "Up to 12 staff accounts", "Customer credit and reminders", "Roles and permissions", "Profit reports"] },
  { id: "business", name: "Business", text: "For branches, wholesale and back office.", price: { KES: 8500, USD: 65 }, features: ["Unlimited shops", "Unlimited staff accounts", "Accounting workspace", "Transfers and approvals", "Priority onboarding"] },
];

/** Placeholder stories. Replace with real, consented customer quotes before launch. */
export const stories = [
  { tag: "Busy till", type: "Retail shop", quote: "Describe how checkout changed at a busy counter, in the owner's own words." },
  { tag: "Closing checks", type: "Hardware store", quote: "Describe what the manager now checks at closing time and why it matters." },
  { tag: "Bulk and walk-in", type: "Wholesale distributor", quote: "Describe how bulk and walk-in sales are handled side by side." },
  { tag: "Rush hour", type: "Electronics store", quote: "Describe how staff find items and issue receipts during rush hours." },
  { tag: "One workspace", type: "Growing business", quote: "Describe which records moved into one place and what that replaced." },
  { tag: "Second branch", type: "Two-branch retailer", quote: "Describe how the owner follows a second shop without being there." },
  { tag: "Expiry watch", type: "Pharmacy", quote: "Describe how expiry dates and reorders are watched each week." },
  { tag: "After service", type: "Restaurant", quote: "Describe how the day's takings are confirmed after service." },
  { tag: "Shelf counts", type: "Corner shop", quote: "Describe a moment when live quantities prevented a lost sale." },
  { tag: "Credit accounts", type: "Family wholesaler", quote: "Describe how customer balances are followed up." },
];

export const announcement = "New here? Walk through the counter, stock and money screens with sample data.";
