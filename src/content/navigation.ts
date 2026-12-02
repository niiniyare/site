import {
  Briefcase, CircleHelp, Database, FileText, Handshake, Lock, UserRound, type LucideIcon,
} from "lucide-react";
import { industries } from "./industries";
import { moduleGroups, moduleHref, modules, statusOf } from "./modules";
import type { Status } from "./status";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
  status?: Status;
}

export interface LinkGroup {
  heading: string;
  links: NavLink[];
}

/** Module links in their menu groups: Core, Sales and operations, Connections. */
export const platformGroups: LinkGroup[] = moduleGroups.map((g) => ({
  heading: g.label,
  links: modules.filter((m) => m.group === g.id).map((m) => ({
    label: m.navLabel,
    href: moduleHref(m.slug),
    description: m.short,
    icon: m.icon,
    status: statusOf(m.slug),
  })),
}));

export const industryLinks: NavLink[] = industries.map((i) => ({
  label: i.title,
  href: `/industries/${i.slug}`,
  description: i.short,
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
  platform: platformGroups,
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
  { id: "modules", label: "Modules" },
  { id: "principles", label: "Principles" },
  { id: "who-for", label: "Who it's for" },
  { id: "integrations", label: "Integrations" },
  { id: "pricing", label: "Plans" },
  { id: "outcomes", label: "Why Awo" },
  { id: "faq", label: "FAQ" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Modules",
    links: [{ label: "Platform overview", href: "/platform" }, ...modules.map((m) => ({ label: m.navLabel, href: moduleHref(m.slug) }))],
  },
  {
    title: "Industries",
    links: [...industryLinks.map(({ label, href }) => ({ label, href })), { label: "All industries", href: "/industries" }],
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
