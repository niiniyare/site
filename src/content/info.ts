import type { ScreenId } from "@/components/screens/ProductScreen";

/** Short placeholder pages so every navigation and footer link leads somewhere honest. */
export const infoPages: Record<string, { title: string; summary: string; legal?: boolean; screen?: ScreenId; links?: string[] }> = {
  industries: { title: "Industries", summary: "How the same records serve different kinds of business.", links: ["retail", "pharmacy", "wholesale", "restaurant"] },
  accounting: { title: "Books", summary: "Income, expenses and margin building up as the shop trades.", screen: "accounting" },
  customers: { title: "Customer credit", summary: "Who owes what, with the history behind each balance.", screen: "customers" },
  documents: { title: "Documents", summary: "Quotes, invoices and receipts kept where you can find them.", screen: "documents" },
  delivery: { title: "Dispatch", summary: "Orders followed from packing to the customer's door.", screen: "delivery" },
  retail: { title: "Retail shops", summary: "Fast checkout, live stock and a clear day-end total for shops and mini-markets." },
  pharmacy: { title: "Pharmacies", summary: "Batch and expiry tracking, reorder points and tighter staff permissions." },
  wholesale: { title: "Wholesale management", summary: "Bulk price lists, customer accounts, delivery notes and credit follow-up." },
  restaurant: { title: "Restaurants", summary: "Orders, kitchen flow, table or counter service and daily takings." },
  partners: { title: "Partners", summary: "Resellers, installers and accountants who help businesses get set up." },
  guides: { title: "Business guides", summary: "Practical guides on selling, stock, payments and records." },
  "guide-pos": { title: "Choosing a point of sale", summary: "Questions to ask about checkout speed, receipts, hardware and support." },
  "guide-erp": { title: "Running on one system", summary: "When it makes sense to connect sales, stock, accounts and people." },
  "guide-mobile-money": { title: "Mobile money at the till", summary: "Recording and reconciling mobile money without losing track of receipts." },
  "guide-stock": { title: "Retail stock control", summary: "Counting, reorder points and transfers for small retailers." },
  about: { title: "About", summary: "A system that helps owners see sales, stock and money clearly." },
  careers: { title: "Careers", summary: "No roles are listed here yet." },
  blog: { title: "Blog", summary: "No articles are published here yet." },
  security: { title: "Security", summary: "Describe real access controls, backups and data handling here before launch." },
  privacy: { title: "Privacy", summary: "This is not a privacy policy. Add a reviewed policy before collecting personal data.", legal: true },
  terms: { title: "Terms", summary: "These are not terms of service. Add reviewed terms before offering the product.", legal: true },
  legal: { title: "Legal notice", summary: "Add the registered business name, address and notices before launch.", legal: true },
  status: { title: "System status", summary: "No service monitoring is connected, so no status can be reported." },
};
