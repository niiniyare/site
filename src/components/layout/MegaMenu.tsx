import { ArrowRight, ChevronRight, ShieldCheck } from "lucide-react";
import { ProductScreen } from "@/components/screens/ProductScreen";
import { TrialLink } from "@/components/ui/ActionLinks";
import { NavAnchor } from "@/components/ui/NavAnchor";
import { container } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import {
  connectLinks, guideLinks, learnLinks, organisationLinks, productColumns, productFooter,
  type MenuId, type NavLink,
} from "@/content/navigation";
import { cn } from "@/lib/cn";

const headingStyle = "text-[0.6875rem] font-semibold tracking-[0.14em] text-slate-500 uppercase";
const column = "border-r border-slate-100 pr-6";

function IconLinks({ links, clamp }: { links: NavLink[]; clamp?: boolean }) {
  return (
    <ul className="mt-3 space-y-1">
      {links.map(({ label, href, description, icon: Icon }) => (
        <li key={label}>
          <NavAnchor href={href} className="group flex gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-slate-50">
            {Icon && (
              <span className="grid size-8 shrink-0 place-items-center rounded-md border border-brand-100 bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                <Icon className="size-4" aria-hidden />
              </span>
            )}
            <span className="min-w-0">
              <span className="block text-[0.8125rem] font-semibold text-ink">{label}</span>
              <span className={cn("block text-xs leading-5 text-slate-500", clamp && "truncate")}>{description}</span>
            </span>
          </NavAnchor>
        </li>
      ))}
    </ul>
  );
}

function ProductsPanel() {
  return (
    <>
      <div className="grid grid-cols-3 gap-6">
        {productColumns.map((groups, i) => (
          <div key={groups[0].heading} className={cn(i < 2 && column)}>
            {groups.map((group, g) => (
              <div key={group.heading} className={cn(g > 0 && "mt-5")}>
                <h2 className={headingStyle}>{group.heading}</h2>
                <IconLinks links={group.links} clamp />
              </div>
            ))}
            {i === 2 && (
              <div className="relative mt-5 overflow-hidden rounded-card border border-brand-100 bg-brand-50/60 p-4">
                <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-sky-400 via-accent to-brand-700" />
                <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-brand-700 uppercase">One connected system</p>
                <p className="mt-1.5 text-sm font-semibold text-ink">See how the screens work together</p>
                <p className="mt-1 text-xs leading-5">Walk through selling, stock, money and branches with sample data.</p>
                <p className="mt-3 flex justify-between border-t border-brand-100 pt-3 text-xs font-semibold">
                  <NavAnchor href="/#inside" className="inline-flex items-center gap-1 py-1 text-brand-700 hover:underline">
                    Explore the screens <ChevronRight className="size-3.5" aria-hidden />
                  </NavAnchor>
                  <TrialLink className="inline-flex items-center gap-1 py-1 text-ink hover:underline">
                    Try for free <ArrowRight className="size-3.5" aria-hidden />
                  </TrialLink>
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
      <ul className="mt-5 flex gap-6 border-t border-slate-100 pt-4 text-[0.8125rem]">
        {productFooter.map((l, i) => (
          <li key={l.label}>
            <NavAnchor href={l.href} className={cn("inline-block py-1 hover:text-brand-700", i === 0 ? "text-brand-700" : "text-ink")}>{l.label}</NavAnchor>
          </li>
        ))}
      </ul>
    </>
  );
}

function ResourcesPanel() {
  return (
    <div className="grid grid-cols-[1fr_.8fr_1.2fr] gap-6">
      <div className={column}>
        <h2 className={headingStyle}>Learn &amp; support</h2>
        <IconLinks links={learnLinks} />
        <p className="mt-2 flex gap-5 border-t border-slate-100 pt-3 text-xs font-semibold text-ink">
          <NavAnchor href="/info/security" className="inline-flex items-center gap-1.5 py-1 hover:text-brand-700">
            <ShieldCheck className="size-3.5 text-brand-700" aria-hidden />Security
          </NavAnchor>
          <NavAnchor href="/info/status" className="py-1 hover:text-brand-700">System status</NavAnchor>
        </p>
      </div>
      <div className={column}>
        <h2 className={headingStyle}>Business guides</h2>
        <ul className="mt-3 space-y-1">
          {guideLinks.map((l) => (
            <li key={l.label}>
              <NavAnchor href={l.href} className="block rounded-lg px-2 py-2 transition-colors hover:bg-slate-50">
                <span className="block text-[0.8125rem] font-semibold text-ink">{l.label}</span>
                <span className="block text-xs text-slate-500">{l.description}</span>
              </NavAnchor>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className={headingStyle}>Featured guide</h2>
        <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-card border border-slate-200">
          <div className="grid items-center bg-linear-to-br from-sky-200 to-brand-200 p-3">
            <ProductScreen id="stock" />
          </div>
          <div className="p-4">
            <p className="inline-block rounded bg-brand-50 px-2 py-1 text-[0.625rem] font-semibold tracking-[0.12em] text-brand-700 uppercase">Business records</p>
            <p className="mt-2 text-sm leading-5 font-semibold text-ink">When one system beats five notebooks</p>
            <p className="mt-2 text-xs leading-5">Questions to settle before connecting sales, stock and accounts.</p>
            <NavAnchor href="/info/guide-erp" className="mt-3 inline-flex items-center gap-1.5 py-1 text-xs font-semibold text-brand-700 hover:underline">
              Open guide <ArrowRight className="size-3.5" aria-hidden />
            </NavAnchor>
          </div>
        </div>
      </div>
    </div>
  );
}

function CompanyPanel() {
  return (
    <div className="grid grid-cols-[1fr_1fr_1.1fr] gap-6">
      <div className={column}>
        <h2 className={headingStyle}>Organisation</h2>
        <IconLinks links={organisationLinks} />
      </div>
      <div className={column}>
        <h2 className={headingStyle}>Connect &amp; partner</h2>
        <IconLinks links={connectLinks} />
      </div>
      <div className="on-dark flex flex-col rounded-card bg-[linear-gradient(155deg,#060b1e,#09122b_55%,#1e1b4b)] p-5 text-slate-300">
        <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-sky-300 uppercase">{site.name}</p>
        <p className="mt-2 text-base leading-6 font-semibold text-white">Made for shops, wholesalers and growing teams.</p>
        <p className="mt-2 text-xs leading-5">Paper books and scattered apps give way to one record of sales, stock and money.</p>
        <p className="mt-auto flex justify-between border-t border-white/15 pt-3 text-xs font-semibold">
          <NavAnchor href="/info/about" className="inline-flex items-center gap-1.5 py-1 text-sky-300 hover:underline">
            About us <ArrowRight className="size-3.5" aria-hidden />
          </NavAnchor>
          <NavAnchor href="/contact?topic=sales" className="inline-flex items-center gap-1 py-1 text-white hover:underline">
            Talk to sales <ChevronRight className="size-3.5" aria-hidden />
          </NavAnchor>
        </p>
      </div>
    </div>
  );
}

const panels = { products: ProductsPanel, resources: ResourcesPanel, company: CompanyPanel };

export function MegaMenu({ menu }: { menu: MenuId }) {
  const Panel = panels[menu];
  return (
    <div className={cn(container, "py-5")}>
      <Panel />
    </div>
  );
}
