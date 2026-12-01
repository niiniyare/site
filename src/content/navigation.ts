import {
  Banknote, Boxes, Briefcase, CircleHelp, Database, FileText, Handshake,
  LayoutGrid, Lock, Network, Store, UserRound, type LucideIcon,
} from "lucide-react";
import { industries } from "./industries";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
}

export interface LinkGroup {
  heading: string;
  links: NavLink[];
}

export const platformLinks: NavLink[] = [
  { label: "ERP core", href: "/platform#erp-core", description: "Operations, finance, inventory and insight in one record.", icon: Network },
  { label: "Finance", href: "/platform#finance", description: "Reliable, consistent financial data as the business trades.", icon: Banknote },
  { label: "Inventory", href: "/platform#inventory", description: "Stock levels, movement and valuation, connected to sales.", icon: Boxes },
  { label: "Business intelligence", href: "/platform#business-intelligence", description: "Read the business without a recount.", icon: LayoutGrid },
  { label: "Multi-branch", href: "/platform#multi-branch", description: "Compare branches and subsidiaries side by side.", icon: Store },
  { label: "Data ownership", href: "/platform#data-ownership", description: "The business keeps control of its own data.", icon: Lock },
];

export const industryLinks: NavLink[] = industries.map((i) => ({
  label: i.title,
  href: `/industries/${i.slug}`,
  description: i.capability,
}));

export const guideLinks: NavLink[] = [
  { label: "Guides", href: "/info/guides", description: "No guides published yet.", icon: FileText },
];

export const resourceLinks: NavLink[] = [
  { label: "FAQ", href: "/faq", description: "Setup, data ownership and integrations.", icon: CircleHelp },
  { label: "Security", href: "/info/security", description: "Access controls, backups and data handling.", icon: Lock },
  { label: "System status", href: "/info/status", description: "No service monitoring is connected yet.", icon: Database },
];

export const companyLinks: NavLink[] = [
  { label: "About", href: "/about", description: "What Awo Systems is for.", icon: UserRound },
  { label: "Partners", href: "/info/partners", description: "Resellers and setup specialists.", icon: Handshake },
  { label: "Careers", href: "/info/careers", description: "No roles are listed here yet.", icon: Briefcase },
  { label: "Contact", href: "/contact?topic=sales", description: "Talk to the team.", icon: UserRound },
];

export type MenuId = "platform" | "industries" | "resources" | "company";

export const mainNav: ({ label: string; href: string } | { label: string; menu: MenuId })[] = [
  { label: "Platform", menu: "platform" },
  { label: "Industries", menu: "industries" },
  { label: "Resources", menu: "resources" },
  { label: "Company", menu: "company" },
];

export const menuGroups: Record<MenuId, LinkGroup[]> = {
  platform: [{ heading: "Platform", links: platformLinks }],
  industries: [{ heading: "Industries", links: industryLinks }],
  resources: [
    { heading: "Learn", links: guideLinks },
    { heading: "Support & trust", links: resourceLinks },
  ],
  company: [{ heading: "Company", links: companyLinks }],
};

/** Home-page sections the side progress rail tracks, in document order. */
export const sectionNav = [
  { id: "philosophy", label: "Philosophy" },
  { id: "system", label: "One system" },
  { id: "industries", label: "Industries" },
  { id: "tour", label: "Product tour" },
  { id: "principles", label: "Principles" },
  { id: "who-for", label: "Who it's for" },
  { id: "integrations", label: "Integrations" },
  { id: "pricing", label: "Plans" },
  { id: "outcomes", label: "Why Awo" },
  { id: "faq", label: "FAQ" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Platform",
    links: platformLinks.map(({ label, href }) => ({ label, href })),
  },
  {
    title: "Industries",
    links: industryLinks.slice(0, 6).map(({ label, href }) => ({ label, href })),
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Partners", href: "/info/partners" },
      { label: "Careers", href: "/info/careers" },
      { label: "Contact sales", href: "/contact?topic=sales" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Security", href: "/info/security" },
      { label: "Privacy", href: "/info/privacy" },
      { label: "Terms", href: "/info/terms" },
      { label: "System status", href: "/info/status" },
    ],
  },
];

export const legalLinks = footerColumns[3].links;
