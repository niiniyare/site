import type { ScreenId } from "@/components/screens/ProductScreen";
import type { ModuleSlug, Status } from "./status";

/** How a module relates to an industry in the industries x modules matrix. */
export type Fit = "Core" | "Planned";

export interface Industry {
  slug: string;
  title: string;
  /** Capability line from the company's own text. Shown on cards and pages. */
  capability: string;
  /** Menu blurb, 60 characters at most. */
  short: string;
  heroLead: string;
  /** What the shared modules connect for this industry today (in development). */
  connects: string[];
  steps: [string, string, string];
  screen: ScreenId;
  /** Modules used, for the matrix and the "Modules used" strip. Absent means not used. */
  modules: Partial<Record<ModuleSlug, Fit>>;
  /** Industry-specific parts from the company text that no module covers yet. */
  planned: string[];
  related: string[];
  faq: { q: string; a: string }[];
  /** Petroleum & Energy, Retail & Wholesale and Restaurants & Food Service only. */
  depth?: { heading: string; sections: { title: string; text: string; status: Status }[] };
}

/** The shared modules every industry uses. */
const shared: Partial<Record<ModuleSlug, Fit>> = {
  "erp-core": "Core",
  finance: "Core",
  inventory: "Core",
  "business-intelligence": "Core",
  "multi-branch": "Core",
  "data-ownership": "Core",
};

export const industries: Industry[] = [
  {
    slug: "retail-wholesale",
    title: "Retail & Wholesale",
    capability: "Point of sale, inventory, purchasing, pricing, multi-branch operations and financial control.",
    short: "Tills, stock and price lists across every branch.",
    heroLead: "Run the counter and the stockroom from one system, with stock and prices that agree across every branch.",
    connects: ["A till designed to keep selling offline", "Price lists per store, channel and customer group", "Branch stock, transfers and counts", "Sales posted straight to the books"],
    steps: ["A sale is rung up at the till, online or not.", "Stock moves out of that branch and the price applied is recorded with any promotion.", "Finance sees the sale, its cost and the payment, without retyping."],
    screen: "till-offline",
    modules: { ...shared, "point-of-sale": "Core", connections: "Planned" },
    planned: ["Mobile money and QR payments at the till", "Click-and-collect and self-checkout"],
    related: ["distribution-supply-chain", "restaurants-food-service", "manufacturing-production"],
    faq: [
      { q: "Can wholesale and retail prices live in the same catalogue?", a: "Yes. The point of sale keeps price lists per store, channel and customer group against one catalogue, so bulk and walk-in prices are not duplicated items." },
      { q: "Does stock stay in step across branches?", a: "Each sale and transfer moves stock in the branch where it happened, and transfers are tracked at both ends. Group totals read the same records." },
    ],
    depth: {
      heading: "Retail in detail",
      sections: [
        { title: "Offline till", text: "Order, payment and receipt complete inside the store and sync afterwards without duplicates.", status: "In development" },
        { title: "Pricing and promotions", text: "Scheduled price changes, multi-buy, bundle and member prices, coupons and discount caps, explained on the receipt.", status: "In development" },
        { title: "Branch stock", text: "Receiving, counts, wastage and transfers, with reasons on every adjustment.", status: "In development" },
        { title: "Mobile money at the till", text: "Mobile money and QR payments through provider connections.", status: "Planned" },
      ],
    },
  },
  {
    slug: "petroleum-energy",
    title: "Petroleum & Energy",
    capability: "Forecourt management, fuel sales, pump operations, wetstock, tank reconciliation and station accounting.",
    short: "Shifts, meters, tank dips and station accounts.",
    heroLead: "Keep pump sales, tank levels and station accounts in one record, so a variance is explained on the day it happens.",
    connects: ["Meter readings and fuel sales per nozzle", "Tank dips, deliveries and wetstock variance", "Cashier balances and credit customers", "Station accounting, posted at shift close"],
    steps: ["The manager enters closing meters and tank dips at shift close.", "Tank variance is worked out against meters and deliveries, and checked against tolerances.", "Each cashier is balanced and the shift posts sales, stock and payments together."],
    screen: "shift-close",
    modules: { ...shared, "forecourt-management": "Core", "point-of-sale": "Planned", connections: "Planned" },
    planned: ["Automatic mobile money and card feeds", "Handheld cashier terminal at the pump", "Tank gauges and forecourt controllers", "Forecourt shop and car wash"],
    related: ["distribution-supply-chain", "retail-wholesale"],
    faq: [
      { q: "Does this connect to pump controllers directly?", a: "Not yet. Reading forecourt controllers and tank gauges through a small bridge at the station is planned. The shift close works today from typed readings, and the data model stays the same when devices arrive." },
      { q: "How is wetstock variance shown?", a: "For each tank, opening stock plus deliveries, minus meter sales and own use, gives the expected closing stock. The dip is compared with it, and anything outside tolerance needs a reason before the shift can close." },
    ],
    depth: {
      heading: "Forecourt in detail",
      sections: [
        { title: "Meters", text: "Up to three meters per nozzle, a chosen sales basis, and the drift between meters recorded.", status: "In development" },
        { title: "Tank dips", text: "Depth converted with each tank's calibration chart, or litres entered directly.", status: "In development" },
        { title: "Cashier balance", text: "Expected against counted for each cashier, with every difference resolved before close.", status: "In development" },
        { title: "Devices at the station", text: "Tank gauges and forecourt controllers read through a station bridge.", status: "Planned" },
      ],
    },
  },
  {
    slug: "restaurants-food-service",
    title: "Restaurants & Food Service",
    capability: "Restaurant management, QSR operations, POS, menu management, kitchen workflows, stock and cost control.",
    short: "Tables, menus and kitchen tickets, end to end.",
    heroLead: "Connect the floor, the kitchen and the till, so a busy service still ends with bills that match the tables.",
    connects: ["Table, counter and QR orders", "Kitchen display and station routing", "Menus with modifiers and allergen markers", "Split bills and service alerts"],
    steps: ["An order is taken at the table, the counter or by QR code.", "Each item goes to the kitchen station that prepares it, with its age shown on the ticket.", "The expo view releases the table, and the bill is split however the guests want."],
    screen: "kitchen",
    modules: { ...shared, "restaurant-kitchen": "Core", "point-of-sale": "Core", connections: "Planned" },
    planned: ["Recipes and food cost through inventory", "Mobile money and card payments at the table"],
    related: ["retail-wholesale", "hospitality-accommodation"],
    faq: [
      { q: "Can the menu change by time of day or branch?", a: "Yes, in the design. Each outlet keeps its own menu, and items carry availability schedules and a sold-out switch." },
      { q: "How is food cost tracked?", a: "Linking recipes to inventory, so each dish deducts its ingredients and carries a cost, is planned and not built yet." },
    ],
    depth: {
      heading: "Restaurant in detail",
      sections: [
        { title: "Menus", text: "Modifiers with limits and price changes, combos, schedules and allergen markers.", status: "In development" },
        { title: "Orders and courses", text: "Dine-in, takeaway, delivery and QR orders; courses fired, held or rushed.", status: "In development" },
        { title: "Kitchen display", text: "Tickets per station, aged new, late or overdue, with an expo view for servers.", status: "In development" },
        { title: "Recipe costing", text: "Ingredients deducted from stock and dishes costed.", status: "Planned" },
      ],
    },
  },
  {
    slug: "manufacturing-production",
    title: "Manufacturing & Production",
    capability: "Production planning, raw materials, work orders, product costing and operational tracking.",
    short: "Materials, stock and costs on one record.",
    heroLead: "Keep raw materials, finished stock and costs on one record today, with production planning on the roadmap.",
    connects: ["Raw material and finished goods stock", "Purchasing and supplier accounts", "Finance and margins", "Reports by site"],
    steps: ["Raw materials are received against purchases.", "Stock and its value move with every receipt, transfer and count.", "Finance sees cost and margin from the same records."],
    screen: "stock-count",
    modules: { ...shared },
    planned: ["Production planning", "Work orders", "Product costing from materials and labour"],
    related: ["distribution-supply-chain", "construction-property"],
    faq: [
      { q: "Does it plan production or track work orders?", a: "Not yet. Production planning, work orders and product costing are planned. Today the shared modules cover materials, stock, purchasing and finance." },
    ],
  },
  {
    slug: "distribution-supply-chain",
    title: "Distribution & Supply Chain",
    capability: "Warehousing, procurement, stock movement, sales distribution, fleet and delivery management.",
    short: "Warehouse stock, purchasing and transfers in step.",
    heroLead: "Follow stock from receiving to dispatch on one record, with purchasing and finance alongside.",
    connects: ["Warehouse and branch stock", "Purchasing and goods receiving", "Transfers tracked at both ends", "Receivables with credit limits"],
    steps: ["Purchases are received into the warehouse.", "Transfers move stock between locations as tracked movements.", "Sales on account post to receivables, within each customer's credit limit."],
    screen: "stock",
    modules: { ...shared, connections: "Planned" },
    planned: ["Delivery and route management", "Fleet management"],
    related: ["retail-wholesale", "petroleum-energy", "manufacturing-production"],
    faq: [
      { q: "Can deliveries be tracked by route or vehicle?", a: "Not yet. Delivery and fleet management are planned. Stock, transfers, purchasing and receivables are covered by the shared modules being built now." },
    ],
  },
  {
    slug: "hospitality-accommodation",
    title: "Hospitality & Accommodation",
    capability: "Reservations, service operations, billing, inventory and financial management.",
    short: "Billing, supplies and finance for guest services.",
    heroLead: "Keep supplies, billing and finance on one system, with guest reservations on the roadmap.",
    connects: ["Supplies and stock", "Customer accounts and statements", "Finance and margins by site", "Reports for owners"],
    steps: ["Supplies are bought and tracked in stock.", "Charges post to the customer's account.", "Finance reconciles payments and stock from the same records."],
    screen: "statement",
    modules: { ...shared, "restaurant-kitchen": "Planned", "point-of-sale": "Planned" },
    planned: ["Room reservations", "Guest folios combining room, food and services"],
    related: ["restaurants-food-service", "professional-business-services"],
    faq: [
      { q: "Can one bill combine room, food and other services?", a: "A combined guest bill is planned and not built yet. Customer accounts, statements and the restaurant module are the pieces it will draw on." },
    ],
  },
  {
    slug: "agriculture-agribusiness",
    title: "Agriculture & Agribusiness",
    capability: "Farm operations, production tracking, input management, procurement and sales.",
    short: "Inputs, stock, sales and accounts in one record.",
    heroLead: "Track inputs, stock, sales and accounts in one record instead of separate paper books.",
    connects: ["Input purchasing and stock", "Sales and receivables", "Finance by site", "Reports for owners"],
    steps: ["Inputs are bought and recorded in stock.", "Sales post to stock and accounts together.", "Owners compare sites from the same records."],
    screen: "stock",
    modules: { ...shared },
    planned: ["Farm and plot operations", "Production tracking by harvest"],
    related: ["distribution-supply-chain", "manufacturing-production"],
    faq: [
      { q: "Can it track farms or plots separately?", a: "Each farm can be set up as its own site today. Tracking operations and production by plot or harvest is planned." },
    ],
  },
  {
    slug: "professional-business-services",
    title: "Professional & Business Services",
    capability: "Service delivery, projects, resource management, invoicing and profitability.",
    short: "Invoicing, receivables and profit by office.",
    heroLead: "Keep invoicing, receivables and profitability on one record, with project tracking on the roadmap.",
    connects: ["Invoicing and receivables", "Expenses and payables", "Profit and loss by office", "Role-based access to financial data"],
    steps: ["Work is invoiced to the customer's account.", "Payments and expenses post as they happen.", "Profit by office reads the same records."],
    screen: "accounting",
    modules: { ...shared },
    planned: ["Projects and time recording", "Resource planning"],
    related: ["construction-property", "hospitality-accommodation"],
    faq: [
      { q: "Can it bill by time, fixed fee or milestone?", a: "Project billing is planned, not built. Invoicing, receivables and profitability by office come from the shared finance module." },
    ],
  },
  {
    slug: "construction-property",
    title: "Construction & Property",
    capability: "Project costing, procurement, materials, contractor management and financial tracking.",
    short: "Materials, purchasing and spend on one record.",
    heroLead: "Keep materials, purchasing and spend on one financial record, with project costing on the roadmap.",
    connects: ["Materials stock", "Purchasing and supplier accounts", "Payables and cash", "Reports by site"],
    steps: ["Materials are bought and received into stock.", "Supplier bills and payments post as they happen.", "Spend by site reads the same records."],
    screen: "accounting",
    modules: { ...shared },
    planned: ["Project costing against budget", "Contractor management"],
    related: ["manufacturing-production", "professional-business-services"],
    faq: [
      { q: "Can several contractors bill against one project?", a: "Project costing and contractor management are planned. Today, sites, purchasing and supplier accounts are covered by the shared modules." },
    ],
  },
  {
    slug: "healthcare-medical-services",
    title: "Healthcare & Medical Services",
    capability: "Administrative operations, inventory, procurement, billing and financial management.",
    short: "Supplies, billing and finance for clinics.",
    heroLead: "Run supplies, billing and finance on one system, so operations and accounts tell the same story.",
    connects: ["Supplies with batch and expiry", "Purchasing", "Customer accounts and billing", "Finance by site"],
    steps: ["Supplies are bought and tracked by batch and expiry.", "Services and supplies are billed to the customer's account.", "Finance reconciles billing with stock used."],
    screen: "stock-count",
    modules: { ...shared, "point-of-sale": "Planned" },
    planned: ["Pharmacy dispensing at the point of sale (it records dispensing at the counter and is not a clinical records system)", "Insurance claims"],
    related: ["hospitality-accommodation", "professional-business-services"],
    faq: [
      { q: "Does it handle insurance claims?", a: "No. Insurance claims are not covered today and are listed as planned. Ask the team before relying on it." },
      { q: "Is this a clinical records system?", a: "No. A pharmacy mode for the point of sale is planned to record dispensing at the counter, with batch and expiry control. It is not a clinical or patient records system." },
    ],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
