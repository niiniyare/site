import {
  BarChart3, BookOpen, Briefcase, Building2, CircleHelp, FileText, Handshake,
  LayoutGrid, MessageSquare, PackageSearch, ShieldCheck, ShoppingCart, Store, Truck, UserRound,
  Users, Wallet, type LucideIcon,
} from "lucide-react";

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

export const productColumns: LinkGroup[][] = [
  [
    {
      heading: "Run the shop",
      links: [
        { label: "Business dashboard", href: "/#inside-dashboard", description: "Sales, margin and stock value in one view", icon: LayoutGrid },
        { label: "Point of sale", href: "/#inside-pos", description: "Counter, wholesale and credit checkout", icon: ShoppingCart },
        { label: "Books", href: "/info/accounting", description: "Income, expenses and margin as you trade", icon: BookOpen },
        { label: "Documents", href: "/info/documents", description: "Quotes, invoices and receipts on file", icon: FileText },
      ],
    },
  ],
  [
    {
      heading: "Stock & shops",
      links: [
        { label: "Stock control", href: "/#inside-stock", description: "Levels, transfers and reorder alerts", icon: PackageSearch },
        { label: "Multiple shops", href: "/#inside-branches", description: "Compare branches side by side", icon: Store },
      ],
    },
    {
      heading: "Customers & orders",
      links: [
        { label: "Customer credit", href: "/info/customers", description: "Balances, history and follow-up", icon: Users },
        { label: "Dispatch", href: "/info/delivery", description: "Follow an order from packing to the door", icon: Truck },
      ],
    },
  ],
  [
    {
      heading: "Money & insight",
      links: [
        { label: "Money and receipts", href: "/#inside-money", description: "Cash, mobile money, bank and credit", icon: Wallet },
        { label: "Reports", href: "/#how-it-works", description: "Read the day without a recount", icon: BarChart3 },
      ],
    },
  ],
];

export const productFooter: NavLink[] = [
  { label: "All screens", href: "/#inside" },
  { label: "Compare plans", href: "/#pricing" },
  { label: "By type of business", href: "/info/industries" },
  { label: "Connections roadmap", href: "/#tools" },
];

export const learnLinks: NavLink[] = [
  { label: "Blog", href: "/info/blog", description: "Notes for people who run shops.", icon: BookOpen },
  { label: "FAQs", href: "/faq", description: "Setup, offline selling and staff access.", icon: CircleHelp },
  { label: "Customer stories", href: "/#stories", description: "Sample stories by type of business.", icon: MessageSquare },
];

export const guideLinks: NavLink[] = [
  { label: "Choosing a point of sale", href: "/info/guide-pos", description: "Checkout speed, receipts and support." },
  { label: "Retail stock control", href: "/info/guide-stock", description: "Counts, reorder points and transfers." },
  { label: "Mobile money at the till", href: "/info/guide-mobile-money", description: "Keeping payments beside receipts." },
  { label: "Wholesale and credit", href: "/info/wholesale", description: "Bulk prices and customer balances." },
];

export const organisationLinks: NavLink[] = [
  { label: "About", href: "/info/about", description: "What this system is for.", icon: Users },
  { label: "Careers", href: "/info/careers", description: "Working with the team.", icon: Briefcase },
  { label: "Industries", href: "/info/industries", description: "Retail, pharmacy, wholesale and food.", icon: Building2 },
];

export const connectLinks: NavLink[] = [
  { label: "Partner programme", href: "/info/partners", description: "For resellers and setup specialists.", icon: Handshake },
  { label: "Contact sales", href: "/contact?topic=sales", description: "Plans, walkthroughs and branch setups.", icon: UserRound },
  { label: "Privacy, terms and legal", href: "/info/legal", description: "Notices and policies.", icon: ShieldCheck },
];

/** Shown beside the logo, naming the product family. */
export const productLabel = "Retail Suite";

export type MenuId = "products" | "resources" | "company";

export const mainNav: ({ label: string; href: string } | { label: string; menu: MenuId })[] = [
  { label: "Products", menu: "products" },
  { label: "Plans & Pricing", href: "/#pricing" },
  { label: "Industries", href: "/info/industries" },
  { label: "Partners", href: "/info/partners" },
  { label: "Resources", menu: "resources" },
  { label: "Company", menu: "company" },
];

export const menuGroups: Record<MenuId, LinkGroup[]> = {
  products: productColumns.flat(),
  resources: [
    { heading: "Learn & support", links: learnLinks },
    { heading: "Business guides", links: guideLinks },
  ],
  company: [
    { heading: "Organisation", links: organisationLinks },
    { heading: "Connect & partner", links: connectLinks },
  ],
};

export const sectionNav = [
  { id: "overview", label: "Overview" },
  { id: "how-it-works", label: "How it works" },
  { id: "setup", label: "Setup" },
  { id: "inside", label: "Product tour" },
  { id: "tools", label: "Connections" },
  { id: "pricing", label: "Pricing" },
  { id: "stories", label: "Stories" },
  { id: "faq", label: "FAQ" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Products",
    links: [
      { label: "All screens", href: "/#inside" },
      { label: "Business dashboard", href: "/#inside-dashboard" },
      { label: "Point of sale", href: "/#inside-pos" },
      { label: "Stock control", href: "/#inside-stock" },
      { label: "Money and receipts", href: "/#inside-money" },
      { label: "Multiple shops", href: "/#inside-branches" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Platform features", href: "/#how-it-works" },
      { label: "Guided setup", href: "/#setup" },
      { label: "Connected tools", href: "/#tools" },
      { label: "Industries", href: "/info/industries" },
      { label: "Plans and pricing", href: "/#pricing" },
      { label: "Customer stories", href: "/#stories" },
      { label: "Partners", href: "/info/partners" },
      { label: "FAQs", href: "/faq" },
    ],
  },
  {
    title: "Business guides",
    links: [
      { label: "Choosing a POS", href: "/info/guide-pos" },
      { label: "Running on one system", href: "/info/guide-erp" },
      { label: "Mobile money at the till", href: "/info/guide-mobile-money" },
      { label: "Wholesale management", href: "/info/wholesale" },
      { label: "Retail stock control", href: "/info/guide-stock" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/info/about" },
      { label: "Careers", href: "/info/careers" },
      { label: "Contact sales", href: "/contact?topic=sales" },
      { label: "Blog", href: "/info/blog" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Security", href: "/info/security" },
      { label: "Privacy", href: "/info/privacy" },
      { label: "Terms", href: "/info/terms" },
      { label: "Legal notice", href: "/info/legal" },
      { label: "System status", href: "/info/status" },
    ],
  },
];

export const legalLinks = footerColumns[4].links.slice(0, 4);
