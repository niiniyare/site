import { site } from "@/config/site";

export interface Question {
  id: string;
  topic: string;
  q: string;
  a: string;
}

export const questions: Question[] = [
  { id: "what", topic: "Overview", q: `What does ${site.name} cover?`, a: `${site.name} is designed to connect operations, finance and inventory in one ERP core, with domain-specific solutions for industries such as retail, fuel retail, restaurants, distribution and services. Every module is in development or planned, with the status of each on the platform page.` },
  { id: "industries", topic: "Industries", q: "Which industries does this cover?", a: "Ten industries today, from retail and wholesale to petroleum and energy, restaurants, manufacturing, distribution, hospitality, agriculture, professional services, construction and healthcare. See the Industries pages for detail." },
  { id: "ownership", topic: "Data ownership", q: "Who owns the business data?", a: "The business does. Data ownership is a stated principle of the design, with access governed by roles the business sets." },
  { id: "integrations", topic: "Integrations", q: "Are the payment, tax and device integrations live?", a: "No. Every integration on this site is labelled Planned or By design, matching what is actually built. Ask the team for current status before relying on one." },
  { id: "branches", topic: "Structure", q: "Does it support several branches or subsidiaries?", a: "Yes. The Growth and Group tiers are built for multi-branch and multi-subsidiary organisations, with consolidated reporting." },
  { id: "access", topic: "Staff access", q: "Who can see financial data or approve changes?", a: "Roles and permissions decide who can sell, approve, view financial data or change records." },
  { id: "start", topic: "Getting started", q: "What happens after I get in touch?", a: "Send a message with the type of business, its structure and what it needs connected. Setup is planned around that." },
];

/** Topic shortcuts in the help card; each opens one answer. */
export const faqShortcuts = [
  { label: "Industries", id: "industries" },
  { label: "Data ownership", id: "ownership" },
  { label: "Integrations", id: "integrations" },
];
