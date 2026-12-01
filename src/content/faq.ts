import { site } from "@/config/site";

export interface Question {
  id: string;
  topic: string;
  q: string;
  a: string;
}

export const questions: Question[] = [
  { id: "what", topic: "Overview", q: `What does ${site.name} cover?`, a: `${site.name} is a business system concept for shops, pharmacies, wholesalers and restaurants. It brings sales, stock, payments, customer credit and reports into one workspace.` },
  { id: "offline", topic: "Selling offline", q: "Can I sell when the internet is down?", a: "Offline selling depends on the product app, which this website does not include. Ask the team what is available before you rely on it." },
  { id: "stock", topic: "Stock", q: "How are stock counts kept up to date?", a: "Each saved sale reduces the quantity on hand. Reorder points flag items that are running low, and transfers move stock between shops." },
  { id: "payments", topic: "Mobile money & tax", q: "How are mobile money and credit sales recorded?", a: "The design records a payment type on every sale and keeps a balance for each credit customer. Direct connections to payment providers and tax systems are planned and not yet live." },
  { id: "shops", topic: "Branches", q: "Does it support several branches?", a: "Yes, the Growth and Business sample plans cover several shops, with totals for each one." },
  { id: "access", topic: "Staff access", q: "Who can see profit or give discounts?", a: "Roles decide who can sell, discount, refund, change stock or view profit." },
  { id: "devices", topic: "Devices", q: "Which devices can staff use?", a: "The interface is designed for phones, tablets and computers. Confirm supported printers and scanners with the team." },
  { id: "start", topic: "Getting started", q: "What happens after I get in touch?", a: "Send a message from the contact section with the type of business you run and how many shops you have. Setup is planned around that." },
];

/** Topic shortcuts in the help card; each opens one answer. */
export const faqShortcuts = [
  { label: "Stock counts", id: "stock" },
  { label: "Mobile money & tax", id: "payments" },
  { label: "Internet outages", id: "offline" },
];
