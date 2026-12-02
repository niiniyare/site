import type { ScreenId } from "@/components/screens/ProductScreen";

export interface Industry {
  slug: string;
  title: string;
  /** One-line capability summary, shown on bento tiles and in menus. */
  capability: string;
  heroLead: string;
  connects: string[];
  steps: [string, string, string];
  screen: ScreenId;
  related: string[];
  faq: { q: string; a: string }[];
  /** Petroleum & Energy, Retail & Wholesale and Restaurants & Food Service only. */
  depth?: { heading: string; sections: { title: string; text: string }[] };
}

export const industries: Industry[] = [
  {
    slug: "retail-wholesale",
    title: "Retail & Wholesale",
    capability: "Point of sale, inventory, purchasing, pricing, multi-branch operations and financial control.",
    heroLead: "Run the counter and the warehouse from one system, with stock and pricing that agree across every branch.",
    connects: ["Point of sale and bulk price lists", "Branch stock levels", "Supplier purchasing", "Financial reporting"],
    steps: ["A sale or purchase is recorded at the till or the purchasing desk.", "Stock and price lists update across every branch at once.", "Finance sees the sale, the margin and the stock movement together."],
    screen: "pos",
    related: ["distribution-supply-chain", "restaurants-food-service", "manufacturing-production"],
    faq: [
      { q: "Can wholesale and retail prices live in the same catalogue?", a: "Yes. The design keeps separate price lists for bulk and walk-in customers against the same product catalogue." },
      { q: "Does stock stay in sync across branches?", a: "Each sale or transfer updates the branch it happened in, and totals roll up to a group view." },
    ],
    depth: {
      heading: "Retail in detail",
      sections: [
        { title: "Till", text: "A counter screen for single items and bulk orders, built on the same product catalogue." },
        { title: "Price lists", text: "Separate bulk and retail prices, held against one catalogue rather than duplicated." },
        { title: "Branch stock", text: "Quantities tracked per branch, with transfers recorded as they happen." },
        { title: "Supplier purchasing", text: "Purchase orders and supplier accounts sit beside the stock they bring in." },
      ],
    },
  },
  {
    slug: "petroleum-energy",
    title: "Petroleum & Energy",
    capability: "Forecourt management, fuel sales, pump operations, wetstock, tank reconciliation and station accounting.",
    heroLead: "Keep pump sales, tank levels and station accounts in one record, so variance is visible the day it happens.",
    connects: ["Pump readings and fuel sales", "Tank dips and wetstock variance", "Shift close and cash reconciliation", "Station accounting"],
    steps: ["Pump readings and tank dips are logged at shift close.", "Wetstock variance is calculated against book stock.", "Station accounts reconcile sales, variance and cash together."],
    screen: "forecourt",
    related: ["distribution-supply-chain", "retail-wholesale"],
    faq: [
      { q: "Does this connect to pump controllers directly?", a: "That integration is planned, not live. The design is built to receive pump and tank readings; ask the team for current status." },
      { q: "How is wetstock variance shown?", a: "Dip readings are compared against book stock, with the difference flagged by how large it is." },
    ],
    depth: {
      heading: "Forecourt in detail",
      sections: [
        { title: "Pump readings", text: "Litres and sales recorded per pump, by shift." },
        { title: "Tank dips", text: "Dip readings compared against book stock to surface wetstock variance." },
        { title: "Variance chips", text: "Each tank's variance is marked reconciled, needs attention, or flagged, by size." },
        { title: "Shift close", text: "A close-of-shift summary ties pump sales, tank movement and cash together." },
      ],
    },
  },
  {
    slug: "restaurants-food-service",
    title: "Restaurants & Food Service",
    capability: "Restaurant management, QSR operations, POS, menu management, kitchen workflows, stock and cost control.",
    heroLead: "Connect the till, the kitchen and the recipe costing, so a busy service still ends with a clear number.",
    connects: ["Table and quick-service orders", "Kitchen tickets", "Menu and recipe costing", "Stock and waste"],
    steps: ["An order is taken at the table, counter or QSR till.", "A kitchen ticket is generated for preparation.", "The recipe's ingredients are deducted from stock and costed."],
    screen: "pos",
    related: ["retail-wholesale", "hospitality-accommodation"],
    faq: [
      { q: "Can the menu change by time of day or branch?", a: "Menus and prices can be set per branch; day-part menus depend on configuration, so confirm with the team." },
      { q: "How is recipe cost tracked?", a: "Each menu item can hold a recipe of ingredients and quantities, which the design uses to cost it against stock." },
    ],
    depth: {
      heading: "Restaurant in detail",
      sections: [
        { title: "Menu management", text: "Items, modifiers and prices held in one menu, usable across branches." },
        { title: "Table and QSR orders", text: "Orders taken at the table or counter feed the same kitchen queue." },
        { title: "Kitchen tickets", text: "Each order becomes a ticket for the kitchen, in preparation order." },
        { title: "Recipe costing", text: "Ingredient quantities per dish are costed against stock as it moves." },
      ],
    },
  },
  {
    slug: "manufacturing-production",
    title: "Manufacturing & Production",
    capability: "Production planning, raw materials, work orders, product costing and operational tracking.",
    heroLead: "Plan production against the raw materials on hand, and cost the finished product as it is made.",
    connects: ["Production plans", "Raw material stock", "Work orders", "Product costing"],
    steps: ["A production plan draws down the raw materials it needs.", "Work orders track the build through each stage.", "The finished product is costed from materials and labour."],
    screen: "stock",
    related: ["distribution-supply-chain", "construction-property"],
    faq: [
      { q: "Does it track partially finished goods?", a: "Work orders can represent in-progress stages; the detail depends on how production is configured." },
    ],
  },
  {
    slug: "distribution-supply-chain",
    title: "Distribution & Supply Chain",
    capability: "Warehousing, procurement, stock movement, sales distribution, fleet and delivery management.",
    heroLead: "Follow stock from the warehouse to the customer's door, with procurement and delivery on the same record.",
    connects: ["Warehouse stock", "Procurement", "Sales and distribution orders", "Fleet and delivery tracking"],
    steps: ["Procurement brings stock into the warehouse.", "A distribution order allocates stock for delivery.", "Fleet and delivery tracking follow the order to the customer."],
    screen: "delivery",
    related: ["retail-wholesale", "petroleum-energy", "manufacturing-production"],
    faq: [
      { q: "Can deliveries be tracked by zone or route?", a: "Orders can be grouped by area; live vehicle tracking depends on the device integration in place." },
    ],
  },
  {
    slug: "hospitality-accommodation",
    title: "Hospitality & Accommodation",
    capability: "Reservations, service operations, billing, inventory and financial management.",
    heroLead: "Keep reservations, service and billing in one place, so a guest's stay adds up to one clear invoice.",
    connects: ["Reservations", "Service operations", "Guest billing", "Inventory and financial management"],
    steps: ["A reservation is made and a room or service is allocated.", "Service charges accumulate against the guest's account.", "Billing and inventory close out together at checkout."],
    screen: "documents",
    related: ["restaurants-food-service", "professional-business-services"],
    faq: [
      { q: "Can one bill combine room, food and other services?", a: "Yes, charges from different services can sit on one guest account." },
    ],
  },
  {
    slug: "agriculture-agribusiness",
    title: "Agriculture & Agribusiness",
    capability: "Farm operations, production tracking, input management, procurement and sales.",
    heroLead: "Track inputs, production and sales from the farm in one record, instead of separate paper books.",
    connects: ["Farm operations", "Input management", "Production tracking", "Procurement and sales"],
    steps: ["Inputs are procured and recorded against the farm or plot.", "Production is tracked as it happens.", "Sales are recorded against the harvest or output."],
    screen: "stock",
    related: ["distribution-supply-chain", "manufacturing-production"],
    faq: [
      { q: "Can it track multiple farms or plots separately?", a: "Yes, operations can be tracked by farm, plot or activity, depending on setup." },
    ],
  },
  {
    slug: "professional-business-services",
    title: "Professional & Business Services",
    capability: "Service delivery, projects, resource management, invoicing and profitability.",
    heroLead: "See a project's time, resources and invoices together, so profitability is never a guess at month end.",
    connects: ["Service delivery and projects", "Resource management", "Invoicing", "Profitability"],
    steps: ["A project is set up with its resources and budget.", "Time and costs are recorded as work happens.", "Invoicing and profitability draw from the same record."],
    screen: "documents",
    related: ["construction-property", "hospitality-accommodation"],
    faq: [
      { q: "Can it bill by time, fixed fee or milestone?", a: "The design supports different billing structures per project; confirm which are implemented before relying on one." },
    ],
  },
  {
    slug: "construction-property",
    title: "Construction & Property",
    capability: "Project costing, procurement, materials, contractor management and financial tracking.",
    heroLead: "Cost a project against its materials, contractors and procurement, with one financial record behind it.",
    connects: ["Project costing", "Procurement and materials", "Contractor management", "Financial tracking"],
    steps: ["A project budget is set against expected materials and contractors.", "Procurement and contractor costs are recorded against the project.", "Financial tracking compares spend to budget as the project runs."],
    screen: "documents",
    related: ["manufacturing-production", "professional-business-services"],
    faq: [
      { q: "Can several contractors bill against one project?", a: "Yes, contractor costs can be recorded against the same project budget." },
    ],
  },
  {
    slug: "healthcare-medical-services",
    title: "Healthcare & Medical Services",
    capability: "Administrative operations, inventory, procurement, billing and financial management.",
    heroLead: "Run administration, supplies and billing on one system, so operations and finance tell the same story.",
    connects: ["Administrative operations", "Inventory and procurement", "Billing", "Financial management"],
    steps: ["Supplies are procured and tracked in inventory.", "Services and supplies are billed against the patient or account.", "Financial management reconciles billing with inventory use."],
    screen: "customers",
    related: ["hospitality-accommodation", "professional-business-services"],
    faq: [
      { q: "Does it handle insurance claims?", a: "That depends on configuration; ask the team what is currently supported before relying on it." },
    ],
  },
];

export const depthIndustrySlugs = industries.filter((i) => i.depth).map((i) => i.slug);
