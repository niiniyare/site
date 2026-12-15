import {
  Banknote, BarChart3, Boxes, ChefHat, Fuel, Lock, Network, PlugZap, ShoppingCart, Store,
  type LucideIcon,
} from "lucide-react";
import type { ScreenId } from "@/components/screens/ProductScreen";
import { moduleStatus, type ConnectionStatus, type ModuleSlug, type Status } from "./status";

/*
 * Every module page, menu entry, search entry, diagram node and matrix
 * column is generated from this file. Facts come from the owner's design
 * documents in docs/source/ (see `source` fields and docs/content-claims.md).
 * Statuses come from ./status.ts and are never written here as "Available".
 */

export type Need = "sell" | "stock" | "cash" | "numbers" | "sites" | "connect";

export const needs: { id: Need; label: string }[] = [
  { id: "sell", label: "sell" },
  { id: "stock", label: "stock" },
  { id: "cash", label: "control cash" },
  { id: "numbers", label: "see the numbers" },
  { id: "sites", label: "run many sites" },
  { id: "connect", label: "connect devices and payments" },
];

export type ModuleGroup = "core" | "sales" | "connections";

export const moduleGroups: { id: ModuleGroup; label: string }[] = [
  { id: "core", label: "Core" },
  { id: "sales", label: "Sales and operations" },
  { id: "connections", label: "Connections" },
];

export interface Capability {
  title: string;
  benefit: string;
  /** Only when it differs from its group. */
  status?: Status;
}

export interface CapabilityGroup {
  title: string;
  /** Defaults to the module's status. */
  status?: Status;
  source: string;
  items: Capability[];
}

export interface Connection {
  name: string;
  text: string;
  status: ConnectionStatus;
}

export interface RoadmapStep {
  status: Status;
  title: string;
  text: string;
}

export interface Module {
  slug: ModuleSlug;
  name: string;
  /** Menu and card label when the full name is long. */
  navLabel: string;
  group: ModuleGroup;
  icon: LucideIcon;
  /** Menu blurb, 60 characters at most, never truncated. */
  short: string;
  needs: Need[];
  seoTitle: string;
  metaDescription: string;
  headline: string;
  promise: string;
  /** Primary product screen (hero). */
  screen: ScreenId;
  /** Optional second screen beside the workflow steps. */
  workflowScreen?: ScreenId;
  /** Where the overview, problem, outcomes and workflow come from. */
  source: string;
  problem: string;
  changes: { outcome: string; mechanism: string }[];
  steps: { title: string; text: string; detail: string }[];
  capabilities: CapabilityGroup[];
  roles: { role: string; sees: string }[];
  rolesSource: string;
  controls: { title: string; text: string }[];
  controlsSource: string;
  connections: Connection[];
  connectionsSource: string;
  /** Only targets stated in the documents; shown with a "Design target" label. */
  targets?: { text: string; source: string }[];
  roadmap: RoadmapStep[];
  roadmapSource: string;
  related: ModuleSlug[];
  faq: { q: string; a: string }[];
}

const FMS = "fms.md";
const CAT = "catalogue.md";
const POS = "pos-ecosystem-design-guide.md (not provided; owner's brief B3)";
const COMPANY = "Company text in the repository (src/config/site.ts, About page)";

const list: Module[] = [
  {
    slug: "forecourt-management",
    name: "Forecourt management",
    navLabel: "Forecourt management",
    group: "sales",
    icon: Fuel,
    short: "Shifts, wetstock and cashiers, settled every shift.",
    needs: ["sell", "stock", "cash", "numbers", "sites"],
    seoTitle: "Forecourt management for fuel stations",
    metaDescription:
      "Close each fuel station shift with meters, tank dips and cash in agreement, and every difference given a reason. Shifts, wetstock, cashiers and credit.",
    headline: "Every litre explained. Every shilling accounted for.",
    promise:
      "Close each shift with the fuel, the meters and the money in agreement, and every difference given a reason before the shift is allowed to close.",
    screen: "shift-close",
    workflowScreen: "wetstock",
    source: `${FMS} §1 What an FMS is, §2 Design principles, §6 Shifts`,
    problem:
      "Meter readings sit on a paper sheet, dips in a notebook and cash in an envelope. When they disagree, nobody can say whether it was a leak, a bad dip or money that never reached the till. By month end the gap is just a figure that nobody can explain.",
    changes: [
      { outcome: "Differences are settled on the day they happen", mechanism: "A shift cannot close while any cash, tank or credit difference is still open." },
      { outcome: "Fuel losses show up as fuel losses", mechanism: "Each tank is reconciled against its meters and deliveries, and checked against tolerances you set." },
      { outcome: "Managers type only what a person has to count", mechanism: "Opening meters, opening stock, prices and the roster are filled in and locked by the system." },
    ],
    steps: [
      { title: "Open the shift", text: "The shift is created from the station's template. Opening meters and tank stock come from the last shift and cannot be edited.", detail: "Opening readings locked" },
      { title: "Enter closing meters", text: "Type the closing reading for each nozzle on the meters the station records. Litres and amounts are worked out for each price in force during the shift.", detail: "Sales basis: electronic cash" },
      { title: "Dip the tanks", text: "Enter dips as a depth for the tank's calibration chart to convert, or directly as litres. Deliveries posted inside the shift are pulled in for you.", detail: "Variance within tolerance" },
      { title: "Balance each cashier", text: "Count cash, add credit slips and expenses, and import mobile money and card transactions. A shortage or excess gets a resolution line, never a blank.", detail: "Difference resolved" },
      { title: "Review and close", text: "One summary shows every figure and the records that will be created. Closing posts sales, stock and payments together, or nothing at all.", detail: "Shift closed and posted" },
    ],
    capabilities: [
      {
        title: "Meters and prices",
        source: `${FMS} §5.3 Meters, §6.5a Prices within a shift, §5.10 Own use of fuel`,
        items: [
          { title: "Up to three meters per nozzle", benefit: "Record electronic cash, electronic volume or the mechanical counter, choose which one sets the sales, and see the drift between them." },
          { title: "Price changes mid-shift", benefit: "A price change splits the shift into price segments, so every litre is charged at the price in force when it was sold." },
          { title: "Pump tests and own use", benefit: "Test litres poured back and fuel used by the station itself are recorded with a purpose, so neither is counted as a sale." },
        ],
      },
      {
        title: "Wetstock",
        source: `${FMS} §5.2 Dip entry and calibration charts, §5.4 Deliveries, §5.5 Tank reconciliation per shift, §5.6 Tolerances`,
        items: [
          { title: "Tanks and calibration charts", benefit: "Dips entered as depth are converted with each tank's own chart; stations that work out litres themselves can enter litres instead." },
          { title: "Delivery dips on fuel receipts", benefit: "Dips before and after each tanker drop sit on the fuel receipt, and a shortage beyond tolerance needs a reason." },
          { title: "Tank reconciliation every shift", benefit: "Opening stock, deliveries, meter sales and own use give the expected closing stock, compared with the dip against your tolerances." },
        ],
      },
      {
        title: "Cashiers, credit and the shop",
        source: `${FMS} §7 Cashiers and attendants, §8.4 Receivables and credit customers, §8.5 Mobile money, cards and banks; ${CAT} §2.1 Modules`,
        items: [
          { title: "One accountable person per set of nozzles", benefit: "Each cashier carries a running balance for the shift, expected against counted, with fraud signals such as an unusually low mobile money share." },
          { title: "Credit customers and fleets", benefit: "Companies fuel on account within credit limits, with their vehicles, allowed products, numbered slips and monthly statements." },
          { title: "Payments with their references", benefit: "Each mobile money and card payment is kept with its provider reference, ready to tick off against the statement." },
          { title: "Forecourt shop and car wash", benefit: "Shelf stock counts for the station shop and services such as car wash and tyre work, closed with the same shift.", status: "Planned" },
        ],
      },
    ],
    roles: [
      { role: "Station manager", sees: "One close screen in the order the work is done: meters, tanks, credit, cashiers, then a review of everything that will be posted." },
      { role: "Cashier", sees: "Their own shifts and running balance. A handheld terminal for credit sales and mobile money at the pump is planned." },
      { role: "Area manager", sees: "An exception register across their stations: variances with reasons, write-offs, over-limit credit sales and back-dated entries." },
      { role: "Station accountant", sees: "Mobile money, card and bank clearing to reconcile, supplier invoices, receivables and the period close." },
      { role: "Director or investor", sees: "Sales, margin, cash position, receivables and fuel losses across their stations, as of last night." },
    ],
    rolesSource: `${FMS} §1.3 Who uses it, §14.1 Roles; ${CAT} §2.5 Personas, roles and home workspaces`,
    controls: [
      { title: "A closed shift is final", text: "It cannot be edited. A mistake is fixed by a correction on the exact reading, dip or count, approved by a director, that supersedes the wrong rows while the originals stay visible." },
      { title: "Nothing left pending", text: "Every cash, tank and credit difference is resolved inside the shift. There is no 'close anyway' button." },
      { title: "Four people, four duties", text: "The manager closes shifts, the area manager approves large variances and price changes, the accountant reconciles money, and the director approves corrections." },
      { title: "Who entered it, and from where", text: "Every reading and dip records the person who entered it and its source: typed, handheld, tank gauge, pump controller or import." },
      { title: "Evidence where it matters", text: "Optional photos on meter readings, dips, expenses and deposit slips." },
      { title: "Any number, back to its source", text: "From a report to the shift, to the reading, to the person who entered it and when." },
    ],
    controlsSource: `${FMS} §2 P4, P6, P7; §6.8 Corrections after close; §9 Fraud protection and controls`,
    connections: [
      { name: "Mobile money providers", text: "Payments arrive with their reference and land on the right cashier.", status: "Planned" },
      { name: "Card settlement files", text: "Daily settlements matched to card payments, fees separated.", status: "Planned" },
      { name: "Bank statements", text: "Imported for line-by-line reconciliation.", status: "Planned" },
      { name: "Tax receipting", text: "Fiscal receipts through an adapter for each country.", status: "Planned" },
      { name: "Handheld cashier terminals", text: "Credit sales and payment prompts at the pump, with an offline queue.", status: "Planned" },
      { name: "Tank gauges", text: "Levels and deliveries read automatically through a station bridge.", status: "Planned" },
      { name: "Forecourt controllers", text: "Closing meter readings and pump transactions read automatically.", status: "Planned" },
    ],
    connectionsSource: `${FMS} §12 Integrations and automation`,
    targets: [
      {
        text: "Designed so that a manager can close a shift at a station with eight nozzles, three tanks and two cashiers in under ten minutes, typing only closing meters, dips, cash counted and slips.",
        source: `${FMS} §1.5 What success looks like, §6.4 The shift close screen`,
      },
    ],
    roadmap: [
      { status: "In development", title: "Manual operations", text: "Shifts, wetstock, cashier balances, corrections, the records behind every report, and the shift and daily station reports." },
      { status: "In development", title: "Control and reporting", text: "Variance, delivery and cashier reports, the exception register, approvals, credit customers and statements." },
      { status: "Planned", title: "Money integrations", text: "Mobile money, card settlement and bank statements filled in automatically." },
      { status: "Planned", title: "Handheld cashier terminal", text: "Credit sales at the pump, mobile money prompts, per-sale receipts and an offline queue." },
      { status: "Planned", title: "Tank gauges and pump controllers", text: "Through a station bridge that keeps buffering when the internet is down." },
    ],
    roadmapSource: `${FMS} §18 Phased roadmap`,
    related: ["inventory", "finance", "business-intelligence", "multi-branch", "connections"],
    faq: [
      {
        q: "Does it work if the internet is down?",
        a: "The shift close is done at the station on a desktop or tablet connected to the system. Working through an outage belongs to two planned pieces: a handheld cashier terminal that queues sales and sends them when the connection returns, and a station bridge for tank gauges and pump controllers that holds readings until the internet is back. Neither is built yet.",
      },
      {
        q: "Can a closed shift be changed?",
        a: "Corrected, not edited. A mistake found after close is fixed on the exact reading, dip, count or payment that was wrong. A director approves it, the corrected rows replace the originals in reports, and both remain in the audit view. A whole shift can be cancelled only if it was entered at the wrong station or date.",
      },
      {
        q: "Does it handle credit customers and fleets?",
        a: "Yes, as part of the module being built: customers with credit limits, vehicles with allowed products and monthly litre limits, numbered credit slips and statements. An over-limit sale needs approval before the shift can close.",
      },
    ],
  },
  {
    slug: "point-of-sale",
    name: "Point of sale",
    navLabel: "Point of sale",
    group: "sales",
    icon: ShoppingCart,
    short: "Sell, take payment and print, even offline.",
    needs: ["sell", "stock", "cash"],
    seoTitle: "Point of sale that keeps selling offline",
    metaDescription:
      "A till designed to keep taking payments and printing receipts when the internet drops, then sync without duplicates. Retail first; pharmacy planned.",
    headline: "Keep selling when the internet doesn't.",
    promise:
      "Orders, payments and receipts are designed to complete inside the store, with each sale sent on to head office once the connection is back.",
    screen: "till-offline",
    workflowScreen: "pos",
    source: `${POS} §1, §3, §5.1 to 5.2`,
    problem:
      "When the till depends on the internet, a dropped connection stops the queue. Staff fall back to paper, and the sales typed in later never quite match the cash drawer or the shelf.",
    changes: [
      { outcome: "The queue keeps moving offline", mechanism: "Order, payment and receipt run on a small service inside the store; sales sync afterwards without duplicates." },
      { outcome: "Staff always know what the till is doing", mechanism: "The screen says plainly whether it is online, printing or syncing, and gives a next step when something fails." },
      { outcome: "Every discount explains itself", mechanism: "Promotions follow rules with caps, and the receipt shows why a price changed." },
    ],
    steps: [
      { title: "Ring up the sale", text: "Scan, weigh or pick items. Variants, bundles and several barcodes per item are handled at the till.", detail: "Scan, weigh or search" },
      { title: "Apply the right price", text: "The price list for the store, channel and customer group applies, and any promotion shows on the line.", detail: "Multi-buy applied" },
      { title: "Take payment", text: "Cash with drawer control, cards through a payment terminal, gift cards or store credit.", detail: "No card data held" },
      { title: "Print and sync", text: "The receipt prints in the store. The sale queues and goes to head office when the network allows.", detail: "Queued, syncs when online" },
      { title: "Close the till", text: "X and Z reports and a cash count, with alerts on void spikes, price overrides and cash variance.", detail: "Z report ready" },
    ],
    capabilities: [
      {
        title: "Retail selling",
        source: `${POS} §5.1 to 5.2`,
        items: [
          { title: "Weighed, variant and batch items", benefit: "Weighed goods, variants, serial and batch tracking, unit conversions, bundles and several barcodes per item." },
          { title: "Layaway, age checks and store tasks", benefit: "Hold goods on layaway, prompt staff on age-restricted items, and run price checks, shelf labels, receiving, counts, wastage and transfers from the same screens." },
          { title: "Pricing and promotions", benefit: "Price lists per store, channel and customer group, scheduled changes, multi-buy, bundle and member prices, coupons and maximum discount caps." },
        ],
      },
      {
        title: "Customers and payments",
        source: `${POS} §5.5 to 5.8`,
        items: [
          { title: "Loyalty, gift cards and store credit", benefit: "Reward repeat customers and keep their favourites, feedback, consent and deletion requests on record." },
          { title: "Cash and card", benefit: "Drawer control for cash, and card payments through payment terminals so the system never holds card data." },
          { title: "Late and unmatched payments", benefit: "An inbox for payments that arrive late or match no sale, alongside refunds, tips and pay-later with limits." },
          { title: "Mobile money and QR", benefit: "Mobile money and QR payments through provider connections.", status: "Planned" },
        ],
      },
      {
        title: "More ways to sell",
        status: "Planned",
        source: `${POS} §11, §15`,
        items: [
          { title: "Pharmacy mode", benefit: "Batch and expiry with first-expiry-first-out, expired batches blocked, prescription and controlled-item records, pharmacist sign-in and dispensing labels. It records dispensing at the point of sale and is not a clinical records system." },
          { title: "Service businesses", benefit: "Salons, repair shops and car washes served from the same till." },
          { title: "Click-and-collect and self-checkout", benefit: "Orders placed ahead for pickup, and checkout run by the customer." },
        ],
      },
    ],
    roles: [
      { role: "Cashier", sees: "A till that says whether it is online, printing or syncing, and what to do next when something goes wrong." },
      { role: "Store manager", sees: "Shift X and Z reports, approval requests for voids and discounts, and alerts only when something is out of pattern." },
      { role: "Pharmacist", sees: "Their own sign-in for dispensing, batch and expiry checks and dispensing labels, once pharmacy mode is built." },
    ],
    rolesSource: `${POS} §6.1 to 6.4, §11`,
    controls: [
      { title: "Shifts with X and Z reports", text: "Every till session opens and closes with a count and a report." },
      { title: "Approvals on sensitive actions", text: "Voids and discounts above the cashier's limit need a manager's approval, and each is kept in the audit record." },
      { title: "Alerts by exception", text: "Spikes in voids, price overrides and cash variance are raised, so managers look where something changed." },
      { title: "No card data held", text: "Card payments go through the payment terminal; card details never pass into the system." },
    ],
    controlsSource: `${POS} §6.1 to 6.4, §5.7`,
    connections: [
      { name: "Store screens", text: "Kitchen, customer and manager displays and staff phones open in a browser on the store network.", status: "By design" },
      { name: "Barcode scanners and receipt printers", text: "Standard scanners and printers at the counter.", status: "By design" },
      { name: "Payment terminals", text: "Card payments with no card data held by the system.", status: "Planned" },
      { name: "Mobile money and QR", text: "Payments through provider connections.", status: "Planned" },
      { name: "Country packs", text: "Tax rules, fiscal receipts, payment providers and legal receipt text per country.", status: "Planned" },
    ],
    connectionsSource: `${POS} §3, §5.7 to 5.8, §15`,
    roadmap: [
      { status: "In development", title: "Offline retail core", text: "Selling, pricing, payments, receipts, shifts and sync without duplicates." },
      { status: "Planned", title: "Pharmacy mode", text: "Batch and expiry control, prescriptions and dispensing labels." },
      { status: "Planned", title: "Services, click-and-collect and self-checkout", text: "More ways to sell from the same till." },
      { status: "Planned", title: "Country packs", text: "Tax, fiscal receipt and payment rules for each country." },
    ],
    roadmapSource: `${POS} §15`,
    related: ["inventory", "restaurant-kitchen", "finance", "connections"],
    faq: [
      {
        q: "What happens when the internet goes down mid-sale?",
        a: "The design keeps the sale inside the store: a small service on the store network handles the order, payment and receipt, and the sale is sent on when the connection returns, without creating duplicates. Card and mobile money payments still depend on their own provider answering. This part is being built now, so ask for its current state.",
      },
      {
        q: "What hardware does it need?",
        a: "A modest computer in the store runs the store service, and the screens open in a browser on any device on the store network: tills, kitchen and customer displays, tablets and phones. The team can advise on a setup for your stores.",
      },
      {
        q: "Is it ready for my country's tax rules?",
        a: "Tax rates, fiscal receipts, payment providers and legal receipt text are kept in a pack for each country. No country pack is finished yet, so check with the team before planning a go-live date.",
      },
    ],
  },
  {
    slug: "restaurant-kitchen",
    name: "Restaurant and kitchen",
    navLabel: "Restaurant and kitchen",
    group: "sales",
    icon: ChefHat,
    short: "Tables, tickets and the kitchen pass in one flow.",
    needs: ["sell", "numbers"],
    seoTitle: "Restaurant and kitchen display system",
    metaDescription:
      "Orders routed to the right kitchen station, tickets aged by colour and word, and bills split any way the table wants. Floor plans, menus and courses.",
    headline: "From order to table without the shouting.",
    promise:
      "Orders reach the right kitchen station as they are taken, the kitchen sees how long each ticket has waited, and servers know when a table is ready.",
    screen: "kitchen",
    source: `${POS} §5.3, §5.4`,
    problem:
      "Orders are called across the pass, tickets slip off the rail, and a table waits while its dish sits under the lamp. At close, the bills, the voids and the stock used rarely tell the same story.",
    changes: [
      { outcome: "Each dish goes to the station that cooks it", mechanism: "Items route to the right kitchen station and printer the moment the order is sent." },
      { outcome: "Late tickets are visible before guests complain", mechanism: "Every ticket shows its age by colour and by word: new, late or overdue." },
      { outcome: "Bills match the table, however it splits", mechanism: "Split equally, by item, by seat or by amount; merge tables and combine bills." },
    ],
    steps: [
      { title: "Seat and take the order", text: "A floor map shows live table states. Orders can be dine-in, takeaway, delivery or placed by QR code at the table.", detail: "Table seated, covers set" },
      { title: "Fire by course", text: "Courses are fired, held or rushed, and modifiers and allergen markers travel with every item.", detail: "Mains on hold" },
      { title: "Cook from the display", text: "Each station sees its live tickets, bumps them when done and can recall one sent by mistake.", detail: "Ticket marked LATE" },
      { title: "Serve from the expo view", text: "The expo screen tells the server when everything for a table is ready to go out.", detail: "Table ready to serve" },
      { title: "Settle the bill", text: "Split, merge or transfer, then take payment at the table or the counter.", detail: "Split by seat" },
    ],
    capabilities: [
      {
        title: "Front of house",
        source: `${POS} §5.3`,
        items: [
          { title: "Outlets, floors and tables", benefit: "Each outlet keeps its own menu, tables and printers, with a floor map showing which tables are free, seated or waiting to pay." },
          { title: "Reservations and order types", benefit: "Reservations, dine-in, takeaway, delivery and QR at the table, with covers, seats and server assignment." },
          { title: "Transfers and split bills", benefit: "Move a table to another server, merge tables, combine bills, or split equally, by item, by seat or by a custom amount." },
        ],
      },
      {
        title: "Menu and kitchen",
        source: `${POS} §5.3, §5.4`,
        items: [
          { title: "Menus with real modifiers", benefit: "Categories, required and optional modifiers with limits and price changes, combos, availability schedules, a sold-out switch and allergen markers." },
          { title: "Courses and ticket states", benefit: "Fire, hold and rush courses; tickets show when an order is new, modified, partly cancelled or cancelled." },
          { title: "Kitchen display and expo", benefit: "Live tickets per station, bump and recall, sound alerts, and lateness thresholds set for each station." },
        ],
      },
      {
        title: "Control",
        source: `${POS} §5.9, §12`,
        items: [
          { title: "Service alerts", benefit: "Delayed orders, long-occupied tables, unclosed bills and unusual numbers of cancellations raised as they happen." },
          { title: "Kitchen analytics", benefit: "Ticket time, throughput and late rate for each station." },
          { title: "Recipes and food cost", benefit: "Recipes linked to inventory, so each dish deducts its ingredients and carries a cost.", status: "Planned" },
        ],
      },
    ],
    roles: [
      { role: "Server", sees: "The floor map, their tables, and a signal from the expo screen when a table's food is ready." },
      { role: "Kitchen station", sees: "Only the tickets for that station, oldest first, each marked new, late or overdue." },
      { role: "Expo", sees: "Every table's progress across stations, so dishes leave the pass together." },
      { role: "Restaurant manager", sees: "Alerts on delays, long-occupied tables, open bills and cancellations, plus ticket times by station." },
    ],
    rolesSource: `${POS} §5.3, §5.4, §5.9`,
    controls: [
      { title: "Cancellations stay visible", text: "A modified or cancelled ticket keeps its history, so the kitchen and the manager see what changed." },
      { title: "Voids and discounts need approval", text: "The same approval rules as the till apply, with each action kept in the audit record." },
      { title: "Unusual patterns raise alerts", text: "Excessive cancellations and unclosed bills are flagged without anyone running a report." },
    ],
    controlsSource: `${POS} §5.4, §5.9, §6.4`,
    connections: [
      { name: "Kitchen printers", text: "Items print at the station that prepares them.", status: "By design" },
      { name: "Kitchen and customer displays", text: "Open in a browser on the store network.", status: "By design" },
      { name: "Inventory recipes", text: "Ingredient deduction and food cost per dish.", status: "Planned" },
      { name: "Payment terminals and mobile money", text: "Card and mobile payments at the table or counter.", status: "Planned" },
    ],
    connectionsSource: `${POS} §5.3, §5.7, §12`,
    roadmap: [
      { status: "In development", title: "Front of house and kitchen", text: "Floors, tables, menus, courses, kitchen display, expo and split bills." },
      { status: "In development", title: "Service alerts and kitchen analytics", text: "Delays, open bills and cancellations; ticket time and late rate." },
      { status: "Planned", title: "Recipes and food cost", text: "Dishes linked to inventory for ingredient deduction and costing." },
    ],
    roadmapSource: `${POS} §12, §15`,
    related: ["point-of-sale", "inventory", "business-intelligence", "multi-branch"],
    faq: [
      {
        q: "Do we need special kitchen screens?",
        a: "No special hardware is assumed. The kitchen display opens in a browser on a screen connected to the store network, and items can also print at station printers. Ask the team which screens and printers suit your kitchen.",
      },
      {
        q: "Can guests order from the table?",
        a: "Ordering by QR code at the table is one of the order types in the design, next to dine-in, takeaway and delivery. It is being built with the rest of the module.",
      },
      {
        q: "Does it track food cost?",
        a: "Not yet. Linking recipes to inventory, so each dish deducts its ingredients and carries a cost, is planned. The current build covers orders, tables, the kitchen and bills.",
      },
    ],
  },
  {
    slug: "inventory",
    name: "Inventory",
    navLabel: "Inventory",
    group: "core",
    icon: Boxes,
    short: "One stock record behind every sale and delivery.",
    needs: ["stock", "numbers"],
    seoTitle: "Inventory that agrees with the books",
    metaDescription:
      "One stock record shared by sales, purchasing and finance, with batch and expiry tracking, counts with reasons, branch transfers and fuel wetstock.",
    headline: "Stock that agrees with the shelf and the books.",
    promise:
      "Every sale, receipt, transfer, count and write-off moves the same stock record, so quantities and their value stay in step with finance.",
    screen: "stock-count",
    source: `${FMS} §5.1 Physical model; ${POS} §5.2, §6.2; ${CAT} §2.1 Modules`,
    problem:
      "A stock spreadsheet drifts away from what the till sold and what the accountant valued. Transfers go missing between two branches, and nobody spots the batch that expires next week.",
    changes: [
      { outcome: "One stock figure, wherever you look", mechanism: "Sales, purchasing and finance read and write the same record." },
      { outcome: "Every adjustment has a reason", mechanism: "Counts, wastage and corrections are recorded with a reason instead of overwriting the old number." },
      { outcome: "Expiry is managed, not discovered", mechanism: "Items that need it are tracked by batch or serial number, with the expiry date kept on the batch." },
    ],
    steps: [
      { title: "Receive against the order", text: "Deliveries are received against the purchase, and quantity and cost update together.", detail: "Matched to purchase order" },
      { title: "Sell and move", text: "Each sale and each transfer takes stock out of the right location.", detail: "Transfer in transit" },
      { title: "Count and adjust", text: "A count compares the shelf with the record, and each difference is posted with a reason.", detail: "Difference with reason" },
      { title: "Value and report", text: "Valuation follows every movement, so the stock figure finance uses is current.", detail: "Valued at cost" },
    ],
    capabilities: [
      {
        title: "Stock records",
        source: `${POS} §5.2; ${FMS} §5.1`,
        items: [
          { title: "Batch, serial and expiry", benefit: "Track by batch or serial number where it matters, with expiry dates held on the batch." },
          { title: "Units and barcodes", benefit: "Buy by the carton and sell by the piece, with unit conversions and several barcodes per item." },
          { title: "Valuation that follows movement", benefit: "Stock value updates with each sale, receipt, transfer, write-off and count." },
        ],
      },
      {
        title: "Stock work",
        source: `${POS} §5.2, §6.2`,
        items: [
          { title: "Goods receiving", benefit: "Receive deliveries against the purchase and check quantities on arrival." },
          { title: "Counts and adjustments", benefit: "Full counts and spot checks, with a reason on every adjustment." },
          { title: "Transfers between branches", benefit: "Stock leaves one branch and arrives at another as one tracked movement." },
          { title: "Wastage", benefit: "Damaged, expired and spoiled stock written off with a reason, so losses can be seen and compared." },
        ],
      },
      {
        title: "Fuel and the forecourt",
        source: `${FMS} §5 Wetstock management; ${CAT} §2.1 Modules (Dry Stock Count, proposed)`,
        items: [
          { title: "Wetstock", benefit: "Each fuel tank is its own stock location, with dips, deliveries and variance handled by forecourt management." },
          { title: "Forecourt shop counts", benefit: "Shelf stock counts for the shop at the station, alongside the tanks.", status: "Planned" },
        ],
      },
    ],
    roles: [
      { role: "Store or station manager", sees: "What to reorder, what is expiring, and which counts disagree with the record." },
      { role: "Accountant", sees: "Stock value that already matches the ledger, with every write-off and adjustment explained." },
    ],
    rolesSource: `${FMS} §1.3 Who uses it; ${POS} §6.2`,
    controls: [
      { title: "Stock changes through movements only", text: "Quantities change through a recorded receipt, sale, transfer, count or write-off, never by typing over a number." },
      { title: "Reasons on every adjustment", text: "Count differences and wastage carry a reason, so patterns can be investigated." },
      { title: "Both ends of a transfer", text: "Stock sent and stock received are recorded separately, so goods in transit can be followed." },
    ],
    controlsSource: `${POS} §5.2, §6.2; ${FMS} §5.1`,
    connections: [
      { name: "Barcode scanners and label printers", text: "Scanning at the till and on the shelf; shelf labels printed from the system.", status: "By design" },
      { name: "Weighing scales", text: "Weighed items read from the scale at the till.", status: "Planned" },
      { name: "Tank gauges", text: "Fuel levels read automatically.", status: "Planned" },
    ],
    connectionsSource: `${POS} §5.2; ${FMS} §12.5`,
    roadmap: [
      { status: "In development", title: "Shared stock record", text: "Receiving, counts, transfers, wastage, batches and valuation." },
      { status: "In development", title: "Wetstock", text: "Tanks, dips, deliveries and variance through forecourt management." },
      { status: "Planned", title: "Forecourt shop counts", text: "Shelf stock counted alongside the tanks at fuel stations." },
    ],
    roadmapSource: `${FMS} §18; ${CAT} §2.1`,
    related: ["point-of-sale", "finance", "forecourt-management", "multi-branch"],
    faq: [
      {
        q: "Can we track expiry dates?",
        a: "Yes. Items that need it can be tracked by batch with an expiry date. The planned pharmacy mode at the till adds first-expiry-first-out and blocks expired batches from being sold.",
      },
      {
        q: "How are transfers between branches handled?",
        a: "A transfer is one movement with two ends: stock leaves the sending branch and is received at the other. Goods in transit are never lost between two spreadsheets.",
      },
      {
        q: "Is fuel handled as stock too?",
        a: "Yes. In forecourt management each tank is its own stock location, so book stock per tank, valuation and stock reports work the same way as for goods on a shelf.",
      },
    ],
  },
  {
    slug: "finance",
    name: "Finance",
    navLabel: "Finance",
    group: "core",
    icon: Banknote,
    short: "Sales and takings post to the books by themselves.",
    needs: ["cash", "numbers"],
    seoTitle: "Finance built from the till up",
    metaDescription:
      "Sales and takings become accounting entries as they happen, each payment keeps its reference for reconciliation, and margin is known per product and site.",
    headline: "Books that build themselves, from the till up.",
    promise:
      "Each sale, payment and stock movement becomes an accounting entry as it happens, so the accountant reviews and reconciles instead of retyping.",
    screen: "statement",
    workflowScreen: "money",
    source: `${FMS} §8 Financial management; ${COMPANY}`,
    problem:
      "Sales are typed into the accounts a second time, from a report that was already out of date. Mobile money and card takings sit in one total nobody can tick off against a statement, and margins arrive a month too late to act on.",
    changes: [
      { outcome: "No second set of books", mechanism: "Closing a shift or a till posts its own accounting and stock entries; nothing is typed twice." },
      { outcome: "Every payment can be ticked off", mechanism: "Each mobile money and card payment keeps its provider reference, so it matches one line on the statement." },
      { outcome: "Margin is known per product and site", mechanism: "Stock is valued as it moves, so every sale carries its cost." },
    ],
    steps: [
      { title: "Record the sale and the payment", text: "What was sold and how it was paid are recorded apart, then reconciled per cashier.", detail: "Sold and paid kept apart" },
      { title: "Post on close", text: "Closing creates the entries for sales, payments, cashier differences and expenses.", detail: "Entries created on close" },
      { title: "Clear and reconcile", text: "Mobile money, card and bank clearing accounts are matched against statements line by line.", detail: "Clearing account matched" },
      { title: "Review and lock the period", text: "Margins, receivables and cash position by site, then the period is closed to back-dated changes.", detail: "Period locked" },
    ],
    capabilities: [
      {
        title: "Sales into the ledger",
        source: `${FMS} §2 P1, P2; §6.7 What submit creates; §8.1 Chart of accounts additions`,
        items: [
          { title: "Automatic posting", benefit: "Sales, takings, cashier differences and expenses become ledger entries without anyone retyping them." },
          { title: "Mixed baskets, one payment", benefit: "A customer can pay once for fuel, a car wash and a bottle of oil, and nobody has to split the payment by product." },
          { title: "Accounts for station business", benefit: "Till, safe, clearing, staff shortage and fuel variance accounts are added for each company." },
        ],
      },
      {
        title: "Money in and out",
        source: `${FMS} §8.3 to 8.7`,
        items: [
          { title: "Purchases and payables", benefit: "Orders, receipts, supplier bills and payments, with delivery shortages claimed back from the supplier." },
          { title: "Receivables with credit limits", benefit: "Credit limits enforced at the sale, ageing, and statements for each customer." },
          { title: "Clearing and reconciliation", benefit: "Mobile money, card and bank clearing accounts matched against statements, with provider fees posted as charges." },
          { title: "Cash, deposits and expenses", benefit: "Till to safe to bank with deposit slips, small expenses with receipts, and a cash position for each site." },
        ],
      },
      {
        title: "Results",
        source: `${FMS} §8.8 Margins and profitability, §8.9 Period close, §12.3 Tax and fiscal systems`,
        items: [
          { title: "Margins and profitability", benefit: "Gross margin per product and site, and profit and loss by site and by business line." },
          { title: "Period close", benefit: "Once a period is closed, its records cannot be back-dated or cancelled." },
          { title: "Tax receipting per country", benefit: "Tax templates in the core; fiscal receipts and e-invoicing through an adapter for each country.", status: "Planned" },
        ],
      },
    ],
    roles: [
      { role: "Station accountant", sees: "Clearing accounts to match, supplier invoices to book, receivables to chase and periods to close, with sales already posted." },
      { role: "Director or investor", sees: "Profit and loss, balance sheet and receivables for their companies, split by site." },
      { role: "Station manager", sees: "Cash differences and expenses as their own lines, never hidden inside the counts." },
    ],
    rolesSource: `${FMS} §1.3 Who uses it, §14.1 Roles`,
    controls: [
      { title: "Differences are their own lines", text: "A shortage charged to a cashier, a write-off or an excess is posted as a visible entry, never folded into the cash figure." },
      { title: "Write-offs need a second person", text: "A write-off above the small-difference limit needs the area manager's approval." },
      { title: "Closed periods stay closed", text: "Records in a closed period cannot be cancelled or back-dated." },
      { title: "Every entry links to its shift", text: "Each generated invoice, payment and journal points back to the shift that created it." },
    ],
    controlsSource: `${FMS} §6.7, §7.3, §8.9`,
    connections: [
      { name: "Bank statement import", text: "Statements brought in for reconciliation.", status: "Planned" },
      { name: "Mobile money providers", text: "Payment feeds that fill in the clearing account.", status: "Planned" },
      { name: "Card settlement files", text: "Batch settlements matched to card payments.", status: "Planned" },
      { name: "Tax authority systems", text: "Fiscal receipts and e-invoicing per country.", status: "Planned" },
      { name: "Email statements", text: "Customer statements sent by email on a schedule.", status: "By design" },
    ],
    connectionsSource: `${FMS} §8.4, §8.5, §12.2, §12.3`,
    roadmap: [
      { status: "In development", title: "Posting and reconciliation", text: "Automatic posting, payables, receivables, clearing accounts, margins and period close." },
      { status: "Planned", title: "Automatic payment feeds", text: "Mobile money, card settlement and bank statements arriving by themselves." },
      { status: "Planned", title: "Tax receipting", text: "A fiscal adapter for each country." },
    ],
    roadmapSource: `${FMS} §18 Phased roadmap`,
    related: ["erp-core", "inventory", "business-intelligence", "connections"],
    faq: [
      {
        q: "Do we still need an accountant?",
        a: "Yes. The design removes retyping, not judgement. The accountant still reconciles clearing accounts, books supplier invoices, reviews receivables and closes the period, with sales and takings already posted.",
      },
      {
        q: "How are mobile money payments reconciled?",
        a: "Each payment is recorded on its own with the provider's reference, time and till. Until automatic feeds are built, the provider's statement export is imported at shift close. Each statement line then matches one payment by reference and amount.",
      },
      {
        q: "Can we see profit for each branch?",
        a: "Yes. Every entry carries its site, so profit and loss, the balance sheet and receivables can be filtered or grouped by site, and by business line such as fuel, shop or car wash.",
      },
    ],
  },
  {
    slug: "business-intelligence",
    name: "Business intelligence",
    navLabel: "Business intelligence",
    group: "core",
    icon: BarChart3,
    short: "Reports by role, every figure traced to its source.",
    needs: ["numbers", "sites"],
    seoTitle: "Business intelligence without a recount",
    metaDescription:
      "Reports built from records that are never overwritten, exception views for managers, and every figure traced to the shift, reading and person behind it.",
    headline: "Read the business without a recount.",
    promise:
      "Reports are built from records that are never overwritten, so the same question gives the same answer, and any figure opens down to the entry behind it.",
    screen: "exceptions",
    workflowScreen: "dashboard",
    source: `${FMS} §2 P5, §11 Reporting and querying; ${CAT} §13 Reports, number cards and charts, §14 Workspaces`,
    problem:
      "Each report is a fresh export, rebuilt by hand and argued over in the meeting. When a number looks wrong, finding where it came from takes longer than the decision it was meant to support.",
    changes: [
      { outcome: "Managers start from what needs attention", mechanism: "Exception views list what is out of tolerance, not everything that happened." },
      { outcome: "Every figure can be questioned", mechanism: "Any number opens down to the shift, the reading and the person who entered it." },
      { outcome: "Each role sees its own picture", mechanism: "Number cards and charts are set per role and respect who may see which site." },
    ],
    steps: [
      { title: "Records are written once", text: "Each closed shift or sale writes flat records that are never edited afterwards.", detail: "Append-only records" },
      { title: "Reports read those records", text: "Reports by product, site, shift and person read the flat records, so they stay quick as data grows.", detail: "By product, site, shift" },
      { title: "Exceptions rise to the top", text: "Variances, write-offs and over-limit sales collect in one exception view.", detail: "Exceptions this week" },
      { title: "Drill down to the source", text: "Open a figure to see the records, the shift and the person behind it.", detail: "Report, shift, reading" },
    ],
    capabilities: [
      {
        title: "Reports",
        source: `${FMS} §11.2 to 11.4; ${CAT} §13.1 Reports`,
        items: [
          { title: "Sales by any cut", benefit: "Sales by product, tank, pump, nozzle, shift, cashier and site, each with its payment split." },
          { title: "Shift and daily reports", benefit: "A one-page shift report and a daily station report that covers every shift of the day." },
          { title: "Kitchen and cashier analytics", benefit: "Ticket times and late rates in the kitchen; shortages, payment mix and performance by cashier." },
        ],
      },
      {
        title: "Dashboards",
        source: `${CAT} §13.2 Number cards, §13.3 Dashboard charts, §14.3 Workspace contents; ${FMS} §11.3`,
        items: [
          { title: "Number cards by role", benefit: "Litres today, unmatched payments, open shifts, margin and losses, each shown to the roles that act on them." },
          { title: "Exception views", benefit: "Area managers work from a register of exceptions instead of browsing every record." },
          { title: "Site comparison", benefit: "Volume per day, margin per litre, losses and shortages for every site in one table." },
        ],
      },
      {
        title: "Delivery",
        status: "Planned",
        source: `${FMS} §12.6 Other integrations`,
        items: [
          { title: "Scheduled summaries and alerts", benefit: "A daily summary for directors, and alerts for out-of-tolerance variance and low stock, sent by message or email." },
        ],
      },
    ],
    roles: [
      { role: "Station manager", sees: "Shift and daily station reports, tank positions and open items for their own station." },
      { role: "Area manager", sees: "Wetstock, delivery and cashier exceptions across the area, with stations compared side by side." },
      { role: "Director or investor", sees: "A volume and margin dashboard: litres, margin per litre, losses, receivables and cash position." },
      { role: "Accountant", sees: "Cash position by site and the age of every open clearing balance." },
    ],
    rolesSource: `${FMS} §11.2 to 11.4; ${CAT} §2.5, §14.3`,
    controls: [
      { title: "Reports cannot drift from operations", text: "They read the same records operations writes, never a copy." },
      { title: "Corrections are visible", text: "Reports show corrected figures; the audit view shows the original and the correction side by side." },
      { title: "Access follows the person", text: "The same card shows one station to its manager and the whole group to a director." },
    ],
    controlsSource: `${FMS} §6.8, §11.1; ${CAT} §13.3`,
    connections: [
      { name: "Messaging and email", text: "Daily summaries and alerts delivered to the people who need them.", status: "Planned" },
    ],
    connectionsSource: `${FMS} §12.6 Other integrations`,
    roadmap: [
      { status: "In development", title: "Station reports and drill-down", text: "Shift and daily reports, sales by every cut, and the records behind them." },
      { status: "In development", title: "Exceptions and dashboards", text: "Variance, delivery and cashier reports, the exception register and role dashboards." },
      { status: "Planned", title: "Summaries and alerts by message", text: "Daily director summaries and tolerance alerts." },
    ],
    roadmapSource: `${FMS} §18 Phased roadmap`,
    related: ["finance", "multi-branch", "forecourt-management", "data-ownership"],
    faq: [
      {
        q: "Where do the numbers come from?",
        a: "From the records operations creates. Closed shifts and sales write flat records that are never edited; a correction is written as a new record that replaces the old one in reports, while the original stays in the audit view.",
      },
      {
        q: "Can each person see only their own sites?",
        a: "Yes. Reports and dashboards respect access by site and company, so a manager sees their station, an area manager their area and a director the companies they own.",
      },
      {
        q: "How current is the group view?",
        a: "The director's view is designed to show the position as of the last closed shifts, usually last night. Live figures during the day depend on the planned payment and device connections.",
      },
    ],
  },
  {
    slug: "multi-branch",
    name: "Multi-branch and groups",
    navLabel: "Multi-branch and groups",
    group: "core",
    icon: Store,
    short: "Many sites and companies, compared in one view.",
    needs: ["sites", "numbers"],
    seoTitle: "Multi-branch and group management",
    metaDescription:
      "Each branch, station or company keeps its own books while the group sees them side by side and combined, including company-owned and dealer-run sites.",
    headline: "Every site on its own books, every site in one view.",
    promise:
      "Each branch, station or company keeps its own records, and the group sees them side by side and combined without collecting spreadsheets.",
    screen: "branch-compare",
    workflowScreen: "group",
    source: `${FMS} §4 Organisation model; ${CAT} §2.2 Roles, §14 Workspaces`,
    problem:
      "Each branch sends its figures in its own format, a few days late. Company-owned and dealer-run sites cannot be combined without a week of spreadsheet work, and by then the problem has moved on.",
    changes: [
      { outcome: "Group figures without collecting files", mechanism: "Branches and companies roll up into group views as they close their days." },
      { outcome: "Mixed ownership stays clean", mechanism: "Company-owned and investor or dealer-owned sites are each their own legal entity, with consolidated views on top." },
      { outcome: "Approvals reach the right person", mechanism: "Area managers approve variances and price changes for the sites in their area." },
    ],
    steps: [
      { title: "Set up the structure", text: "The group, its legal companies, then the stations or branches under each company.", detail: "Group, company, site" },
      { title: "Group the sites", text: "Arrange sites by brand, region, area or investor portfolio for reporting.", detail: "Grouped by region" },
      { title: "Set prices and rules per site", text: "Each site has its own prices and settings, starting from company defaults.", detail: "Site price list" },
      { title: "Compare and consolidate", text: "See sites side by side, or combined at company and group level.", detail: "Side by side" },
    ],
    capabilities: [
      {
        title: "Structure",
        source: `${FMS} §4.1 The hierarchy, §4.2 Company versus station, §4.3 Station grouping`,
        items: [
          { title: "Group, company, site", benefit: "A hierarchy that matches the legal and physical business, from one site to many companies." },
          { title: "Mixed ownership", benefit: "Company-owned, dealer-owned and investor-owned sites, each its own company, all visible to the group." },
          { title: "Flexible site groups", benefit: "Brand, region, area and portfolio groupings that do not have to follow the legal structure." },
        ],
      },
      {
        title: "Running many sites",
        source: `${FMS} §4.4 Station as an accounting dimension, §5.6, §6.5a, §11.3, §14.2`,
        items: [
          { title: "Site on every entry", benefit: "Each accounting and stock entry carries its site, so standard financial reports split by site without extra work." },
          { title: "Per-site prices and settings", benefit: "Prices, tolerances and policies set for each site, with company defaults." },
          { title: "Area manager approvals", benefit: "Large variances and price changes go to the manager responsible for that area." },
          { title: "Side-by-side comparison", benefit: "Volume, margin per unit, losses and shortages for each site in one table." },
        ],
      },
    ],
    roles: [
      { role: "Area manager", sees: "The stations in their area, compared side by side, with approvals waiting for them." },
      { role: "Director or investor", sees: "Their own companies and portfolio, combined, as of the last closed day." },
      { role: "Station manager", sees: "Only their own station, with group defaults already applied." },
    ],
    rolesSource: `${FMS} §1.3, §14.1, §14.2; ${CAT} §2.5`,
    controls: [
      { title: "Access follows the structure", text: "Managers see their sites, area managers the sites in their area, directors and investors the companies they own." },
      { title: "The preparer never approves", text: "Approvals go to someone other than the person who entered the record." },
      { title: "One source for group reports", text: "Group figures read the same records as each site's own reports." },
    ],
    controlsSource: `${FMS} §6.2, §14.2, §4.2a`,
    connections: [
      { name: "Group view across separate systems", text: "Companies that run their own system feeding one group view.", status: "Planned" },
    ],
    connectionsSource: `${FMS} §4.2a Deployment options (not yet decided)`,
    roadmap: [
      { status: "In development", title: "Structure and consolidated reports", text: "Group, company and site, with site groupings and reports by site." },
      { status: "In development", title: "Approvals and comparison", text: "Area manager approvals and the station comparison report." },
      { status: "Planned", title: "Separately run companies", text: "Dealer or investor companies on their own system, feeding the group view." },
    ],
    roadmapSource: `${FMS} §18; §4.2a`,
    related: ["erp-core", "business-intelligence", "finance", "data-ownership"],
    faq: [
      {
        q: "Can dealer-run sites use the system without sharing their books?",
        a: "Yes, in the design. A dealer-run site is set up as its own company, so its books stay its own, while the group sees it through read-only access and site groupings. Whether it shares one system or runs separately is a setup choice still being finalised.",
      },
      {
        q: "Can prices differ by site?",
        a: "Yes. Each site keeps its own prices and settings. For fuel, a price change applies at that station from the moment it is approved.",
      },
      {
        q: "We have one shop today. Will this fit later?",
        a: "Start with one site and add branches or companies to the same structure when they open. Nothing has to be moved or rebuilt.",
      },
    ],
  },
  {
    slug: "data-ownership",
    name: "Data ownership and control",
    navLabel: "Data ownership",
    group: "core",
    icon: Lock,
    short: "Your records, your rules, every change on record.",
    needs: ["cash", "numbers"],
    seoTitle: "Data ownership, access and audit trail",
    metaDescription:
      "The business decides who sees and changes what. Records are corrected, never overwritten, and every entry carries who made it and where it came from.",
    headline: "Your data stays yours, and every change leaves a trail.",
    promise:
      "The business decides who can see and change what, and the system keeps a record of every entry and correction instead of overwriting it.",
    screen: "audit",
    source: `${COMPANY}; ${FMS} §2 P5, P7; §9.2 Built-in controls; §14 Security, roles and permissions`,
    problem:
      "In a shared spreadsheet anyone can change a figure and nobody knows who did. When staff leave, their access lingers, and a disputed number ends in an argument rather than an answer.",
    changes: [
      { outcome: "Mistakes are corrected, not erased", mechanism: "A correction is a new record that supersedes the old one; the original stays visible." },
      { outcome: "People see what their job needs", mechanism: "Access is set by role and by site, with the least access each job requires." },
      { outcome: "Every entry has an author", mechanism: "Each reading and entry records who made it and where it came from." },
    ],
    steps: [
      { title: "Give each person a role", text: "Assign roles and the sites or companies each one covers.", detail: "Role: station manager" },
      { title: "Work as normal", text: "Entries record their author and source as the work is done.", detail: "Entered by, with source" },
      { title: "Correct with approval", text: "Changes after close go through a correction that someone else approves.", detail: "Correction approved" },
      { title: "Review the trail", text: "The audit view shows the original, the correction and who approved it.", detail: "Original and correction" },
    ],
    capabilities: [
      {
        title: "Records",
        source: `${FMS} §2 P5, P7; §6.8; §9.2; §13 Multi-jurisdiction design`,
        items: [
          { title: "Append-only records", benefit: "Closed records are never edited in place; corrections are written as new records beside them." },
          { title: "Source on every entry", benefit: "Readings and entries show who entered them and whether they were typed, imported or sent by a device." },
          { title: "Evidence attachments", benefit: "Photos of readings, dips, receipts and deposit slips kept with the record they support." },
          { title: "Retention rules as settings", benefit: "How long each kind of record is kept is a setting, so it can follow local rules." },
        ],
      },
      {
        title: "Access",
        source: `${FMS} §14.1 to 14.3; ${CAT} §2.2 Roles`,
        items: [
          { title: "Roles and site permissions", benefit: "Roles decide who can create, approve, view or correct; site and company permissions decide where." },
          { title: "Separation of duties", benefit: "The person who prepares a shift or a correction cannot be the one who approves it." },
          { title: "One account per integration", benefit: "Each connected device or service gets its own narrowly scoped account that can be revoked on its own." },
        ],
      },
      {
        title: "Customer data",
        source: `${POS} §1.3, §5.5, §5.7, §9, §14`,
        items: [
          { title: "Consent and deletion requests", benefit: "Customer consent recorded, and requests to delete personal data handled through the system." },
          { title: "No card data held", benefit: "Card payments stay with the payment terminal, so card numbers never enter the system." },
        ],
      },
    ],
    roles: [
      { role: "Director", sees: "Every correction waiting for approval, with the original figures and the reason." },
      { role: "Administrator", sees: "Roles, site permissions and integration accounts, and who holds each." },
      { role: "Station manager", sees: "Only their own station's records, with their name on everything they enter." },
    ],
    rolesSource: `${FMS} §14.1 Roles; ${CAT} §2.5`,
    controls: [
      { title: "Two-step sign-in for senior roles", text: "Managers and above sign in with a second factor." },
      { title: "Higher approval for sensitive actions", text: "Price changes, write-offs and over-limit credit need a role above the person who entered the data." },
      { title: "Locked periods", text: "Once an accounting period is closed, nothing in it can be back-dated or cancelled." },
    ],
    controlsSource: `${FMS} §8.9, §14.3 Sensitive operations`,
    connections: [
      { name: "Integration accounts", text: "A separate, narrowly scoped account for each device and outside service.", status: "By design" },
    ],
    connectionsSource: `${CAT} §2.2 Roles; ${FMS} §14.3`,
    roadmap: [
      { status: "In development", title: "Roles, access and corrections", text: "Role and site permissions, append-only records, approved corrections and the audit view." },
      { status: "Planned", title: "Device and integration accounts", text: "Added as each planned connection arrives." },
    ],
    roadmapSource: `${FMS} §18`,
    related: ["erp-core", "multi-branch", "business-intelligence", "finance"],
    faq: [
      {
        q: "Who owns the data?",
        a: "The business does; that is one of the principles Awo is built on. Hosting, backups and export details are being confirmed and the team will answer them directly.",
      },
      {
        q: "Can someone quietly change a closed record?",
        a: "Not through normal use. Closed records are not edited; a correction needs approval from a different person and leaves the original visible in the audit view.",
      },
      {
        q: "What happens when someone leaves?",
        a: "Access belongs to their account and role, so removing either removes their access. Accounts for devices and integrations can be revoked one at a time.",
      },
    ],
  },
  {
    slug: "erp-core",
    name: "ERP core",
    navLabel: "ERP core",
    group: "core",
    icon: Network,
    short: "The shared record under every module.",
    needs: ["numbers", "sites", "stock", "cash"],
    seoTitle: "ERP core: one record for the whole business",
    metaDescription:
      "Operations, finance, inventory and reporting on one shared record, so a sale entered at the counter is already in stock, in the books and in the report.",
    headline: "One record under the whole business.",
    promise:
      "Operations, finance, inventory and reporting share one set of records, so a sale entered at the counter is already in stock, in the books and in the report.",
    screen: "dashboard",
    workflowScreen: "group",
    source: `${COMPANY}; ${FMS} §2 Design principles`,
    problem:
      "Most businesses run on separate tools that each hold part of the truth. The same sale is typed three times, and every month someone spends days making the copies agree.",
    changes: [
      { outcome: "Enter it once", mechanism: "The system fills in what it already knows; people type only what they alone can know." },
      { outcome: "Differences explained before the day closes", mechanism: "Variances are cleared when they happen instead of waiting in a pending list." },
      { outcome: "Start small, grow without switching", mechanism: "A single site is a group of one; branches, companies and modules join the same system." },
    ],
    steps: [
      { title: "Set up the core", text: "Companies, sites, people, items and accounts are set up once.", detail: "Core set up" },
      { title: "Add the modules you need", text: "Point of sale, forecourt, restaurant and the rest plug into the same records.", detail: "Modules added" },
      { title: "Work in one place", text: "Each module writes to the shared record as the work happens.", detail: "One shared record" },
      { title: "Trace and fix quickly", text: "Every record links back to its source, and each error says how to fix it.", detail: "Linked to source" },
    ],
    capabilities: [
      {
        title: "Operating principles",
        source: `${FMS} §2 P1, P2, P8`,
        items: [
          { title: "Enter once, derive the rest", benefit: "Opening values, prices and rosters are filled in by the system; totals and entries are worked out." },
          { title: "Sold, apart from paid", benefit: "Payments are reconciled to the person who collected them, so nobody guesses which product a payment was for." },
          { title: "Traceable records", benefit: "Every generated record links back to the shift, sale or event that created it." },
          { title: "Errors that explain themselves", benefit: "Each check that fails names the problem and the fix, so issues are solved at the site." },
        ],
      },
      {
        title: "Shared foundation",
        source: `${COMPANY}; ${FMS} §4.1, §2 P3`,
        items: [
          { title: "Companies, sites and people", benefit: "One structure for legal entities, physical sites and the people who work at them." },
          { title: "Items, customers and suppliers", benefit: "Master records every module shares, kept up to date in one place." },
          { title: "Modules that plug in", benefit: "Point of sale, forecourt, restaurant and the rest add to the core instead of keeping their own copies." },
          { title: "Grow without switching", benefit: "Begin with one site and add branches, companies and modules to the same system." },
        ],
      },
    ],
    roles: [
      { role: "Owner or director", sees: "One version of sales, stock and money across the business." },
      { role: "Accountant", sees: "Entries that arrive already linked to the operations that caused them." },
      { role: "Manager", sees: "Forms that are mostly filled in, asking only for what they counted." },
    ],
    rolesSource: `${FMS} §1.3 Who uses it`,
    controls: [
      { title: "All or nothing", text: "A close posts everything together in one step, or nothing at all, so there is never a half-posted record." },
      { title: "Checks before posting", text: "A record that fails a check is refused with a reason and a documented fix." },
      { title: "Every record links back", text: "Generated invoices, payments and stock entries all point to the record that created them." },
    ],
    controlsSource: `${FMS} §2 P4, P8; §6.6, §6.7`,
    connections: [
      { name: "One inbox for outside systems", text: "Payments, tax systems and devices arrive through the same stored, retryable path.", status: "Planned" },
    ],
    connectionsSource: `${FMS} §12.1 Integration architecture`,
    roadmap: [
      { status: "In development", title: "Shared core", text: "Finance, inventory, multi-site structure, roles and reports on one record." },
      { status: "In development", title: "Industry modules on the core", text: "Forecourt, point of sale and restaurant." },
      { status: "Planned", title: "Connections", text: "Payments, tax systems and devices through one inbox." },
    ],
    roadmapSource: `${FMS} §18; owner's brief B3`,
    related: ["finance", "inventory", "multi-branch", "data-ownership"],
    faq: [
      {
        q: "We have one shop. Is this too big for us?",
        a: "A single site is simply a group of one. It starts with the modules it needs and can add branches, companies or modules later without moving to another system.",
      },
      {
        q: "Can we start with one module?",
        a: "Yes, modules are designed to plug into the same core. Talk to the team about which modules are far enough along for your start date.",
      },
      {
        q: "What does one connected system mean in practice?",
        a: "It is designed so that a sale at the counter updates stock, posts to the accounts and appears in reports from the same record. Nobody copies it from one tool to another, so the figures cannot drift apart.",
      },
    ],
  },
  {
    slug: "connections",
    name: "Connections",
    navLabel: "Connections",
    group: "connections",
    icon: PlugZap,
    short: "Payments, tax systems and devices, one way in.",
    needs: ["connect", "cash"],
    seoTitle: "Connections: payments, tax systems, devices",
    metaDescription:
      "Planned connections to mobile money, card settlement, bank statements, tax systems and station devices, through one inbox that stores and retries.",
    headline: "Every outside system arrives one way, and nothing is lost on the way in.",
    promise:
      "Payments, tax systems and station devices are designed to connect through one inbox that stores each message first, ignores duplicates and retries failures.",
    screen: "payments-inbox",
    source: `${FMS} §12 Integrations and automation; ${POS} §5.7, §5.8, §8, §10`,
    problem:
      "Each integration is built differently, fails differently and is debugged by someone different. A payment notice that arrives twice is counted twice, and one that fails simply disappears.",
    changes: [
      { outcome: "Nothing is lost", mechanism: "Every incoming message is stored before it is processed, so it can be replayed." },
      { outcome: "Nothing counts twice", mechanism: "Duplicates are recognised by their outside reference and ignored." },
      { outcome: "Failures can be seen and fixed", mechanism: "A failed message shows its error and can be retried." },
    ],
    steps: [
      { title: "A message arrives", text: "A payment notice, a tax system reply or a device reading reaches the inbox.", detail: "Received" },
      { title: "Stored first", text: "The raw message is kept with its outside reference before anything else happens.", detail: "Stored with reference" },
      { title: "Processed in the background", text: "It becomes a payment, reading or transaction, with automatic retries if a step fails.", detail: "Retry scheduled" },
      { title: "Matched at close", text: "Payments land on the right cashier and shift without anyone typing them.", detail: "Matched to shift" },
    ],
    capabilities: [
      {
        title: "Payments",
        source: `${FMS} §12.2 Payments: mobile money, cards, banks`,
        items: [
          { title: "Mobile money providers", benefit: "Each payment arrives with its reference, amount, payer and till, ready to land on a cashier." },
          { title: "Card settlement files", benefit: "Daily settlement files from the card acquirer, with fees separated." },
          { title: "Bank statements", benefit: "Statements brought in for line-by-line reconciliation." },
        ],
      },
      {
        title: "Tax and fiscal",
        source: `${FMS} §12.3 Tax and fiscal systems, §13; ${POS} §8`,
        items: [
          { title: "An adapter for each country", benefit: "Fiscal receipts and e-invoicing handled at the edge, so the core never changes from country to country." },
          { title: "Receipt details on the sale", benefit: "Fiscal signatures, codes and receipt numbers stored with the sale and printed on the receipt." },
        ],
      },
      {
        title: "Devices",
        source: `${FMS} §12.4, §12.5; ${POS} §10`,
        items: [
          { title: "Station bridge", benefit: "A small service at the site talks to local devices, keeps working when the internet drops and sends what it holds when it returns." },
          { title: "Tank gauges and forecourt controllers", benefit: "Levels, deliveries and pump transactions read automatically, with manual entries kept for comparison." },
          { title: "Payment terminals, printers and scales", benefit: "Card terminals, receipt and label printers, and scales at the till." },
        ],
      },
    ],
    roles: [
      { role: "Accountant", sees: "Payments that arrive already matched, with only the exceptions left to assign." },
      { role: "Station manager", sees: "Fewer fields to type at close, as payments and readings fill themselves in." },
      { role: "Administrator", sees: "Failed messages with their error and a retry button." },
    ],
    rolesSource: `${FMS} §12.1, §12.2; ${CAT} §14.3 (Devices and Integrations)`,
    controls: [
      { title: "Stored before processed", text: "Every message is kept as it arrived, so it can be inspected or replayed later." },
      { title: "Manual and automatic side by side", text: "When a device fills a reading, a typed reading can still be entered and compared." },
      { title: "Narrow, revocable access", text: "Each device and service connects with its own account and only the access it needs." },
    ],
    controlsSource: `${FMS} §12.1, §12.5, §14.3`,
    connections: [
      { name: "Mobile money providers", text: "Per-payment notices and statement pulls.", status: "Planned" },
      { name: "Card settlement files", text: "Daily settlement and fees.", status: "Planned" },
      { name: "Bank statements", text: "Statement import for reconciliation.", status: "Planned" },
      { name: "Tax authority systems", text: "Fiscal receipts and e-invoicing per country.", status: "Planned" },
      { name: "Tank gauges", text: "Levels, deliveries and alarms.", status: "Planned" },
      { name: "Forecourt controllers", text: "Pump transactions and meter readings.", status: "Planned" },
      { name: "Payment terminals", text: "Card payments without holding card data.", status: "Planned" },
      { name: "Weighing scales", text: "Weights read at the till.", status: "Planned" },
      { name: "Barcode scanners and receipt printers", text: "Standard counter devices.", status: "By design" },
      { name: "Messaging", text: "Daily summaries and alerts by message or email.", status: "Planned" },
    ],
    connectionsSource: `${FMS} §12.2 to 12.6; ${POS} §5.7, §10`,
    roadmap: [
      { status: "In development", title: "Statement import at shift close", text: "Provider and terminal exports imported into the shift while automatic feeds are built." },
      { status: "Planned", title: "Payment feeds", text: "Mobile money, card settlement and bank statements." },
      { status: "Planned", title: "First tax adapter", text: "Fiscal receipting for the first country." },
      { status: "Planned", title: "Station bridge and device drivers", text: "Tank gauges and forecourt controllers." },
    ],
    roadmapSource: `${FMS} §6.4, §18`,
    related: ["finance", "forecourt-management", "point-of-sale", "data-ownership"],
    faq: [
      {
        q: "Which mobile money providers and tax systems will you support?",
        a: "Each provider and each country's tax system sits behind its own adapter. Which come first is still being decided, and none is live yet, so tell the team which ones matter to you.",
      },
      {
        q: "Do we need new pump or tank equipment?",
        a: "The plan is to read existing tank gauges and forecourt controllers through a small bridge at the station rather than replace them. The supported devices will be confirmed when that work starts.",
      },
      {
        q: "What happens when a connection fails?",
        a: "The message is kept, its error is shown, and it can be retried. Nothing is processed twice, because each message is recognised by its outside reference.",
      },
    ],
  },
];

/** Display order inside the menu groups. */
const order: ModuleSlug[] = [
  "erp-core", "finance", "inventory", "business-intelligence", "multi-branch", "data-ownership",
  "point-of-sale", "restaurant-kitchen", "forecourt-management",
  "connections",
];

export const modules: Module[] = order.map((slug) => {
  const m = list.find((x) => x.slug === slug);
  if (!m) throw new Error(`modules.ts: no entry for ${slug}`);
  return m;
});

export const moduleBySlug = (slug: string) => modules.find((m) => m.slug === slug);

export const statusOf = (slug: ModuleSlug): Status => moduleStatus[slug];

export const modulesInGroup = (group: ModuleGroup) => modules.filter((m) => m.group === group);

export const moduleHref = (slug: ModuleSlug) => `/platform/${slug}`;

/** Effective status of a capability: its own, else its group's, else the module's. */
export const capabilityStatus = (module: Module, group: CapabilityGroup, item: Capability): Status =>
  item.status ?? group.status ?? statusOf(module.slug);

/** Module name for use mid-sentence: "point of sale", but "ERP core". */
export const inSentence = (name: string) => (name.startsWith("ERP") ? name : name.charAt(0).toLowerCase() + name.slice(1));
