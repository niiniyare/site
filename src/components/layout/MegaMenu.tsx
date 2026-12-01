import { ArrowRight, ShieldCheck } from "lucide-react";
import { TrialLink } from "@/components/ui/ActionLinks";
import { NavAnchor } from "@/components/ui/NavAnchor";
import { container } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import {
  companyLinks, guideLinks, industryLinks, platformLinks, resourceLinks,
  type MenuId, type NavLink,
} from "@/content/navigation";
import { cn } from "@/lib/cn";

const headingStyle = "text-[0.6875rem] font-semibold tracking-[0.14em] text-slate-500 uppercase";
const column = "border-r border-ink/10 pr-6";

function IconLinks({ links, clamp }: { links: NavLink[]; clamp?: boolean }) {
  return (
    <ul className="mt-3 space-y-1">
      {links.map(({ label, href, description, icon: Icon }) => (
        <li key={label}>
          <NavAnchor href={href} className="group flex gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-brand-50">
            {Icon && (
              <span className="grid size-8 shrink-0 place-items-center rounded-md border border-brand-100 bg-brand-50 text-royal transition-colors group-hover:bg-royal group-hover:text-white">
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

function PlatformPanel() {
  return (
    <div className="grid grid-cols-[1.3fr_1fr] gap-6">
      <div className={column}>
        <h2 className={headingStyle}>Platform</h2>
        <IconLinks links={platformLinks} />
      </div>
      <div className="relative overflow-hidden rounded-card border border-brand-100 bg-brand-50/60 p-5">
        <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-royal" />
        <p className="text-sm font-semibold italic text-royal">One connected system</p>
        <p className="mt-2 text-sm font-semibold text-ink">See how the modules work together</p>
        <p className="mt-1.5 text-xs leading-5">Operations, finance and inventory, with sample data.</p>
        <p className="mt-4 flex justify-between border-t border-brand-100 pt-3 text-xs font-semibold">
          <NavAnchor href="/platform" className="inline-flex items-center gap-1 py-1 text-royal hover:underline">
            Explore the platform <ArrowRight className="size-3.5" aria-hidden />
          </NavAnchor>
          <TrialLink className="inline-flex items-center gap-1 py-1 text-ink hover:underline">
            Book a demo
          </TrialLink>
        </p>
      </div>
    </div>
  );
}

function IndustriesPanel() {
  return (
    <>
      <h2 className={headingStyle}>Industries</h2>
      <div className="mt-3 grid grid-cols-2 gap-x-6">
        <IconLinks links={industryLinks.slice(0, 5)} clamp />
        <IconLinks links={industryLinks.slice(5)} clamp />
      </div>
      <p className="mt-2 border-t border-ink/10 pt-3 text-xs font-semibold">
        <NavAnchor href="/industries" className="inline-flex items-center gap-1 py-1 text-royal hover:underline">
          See every industry <ArrowRight className="size-3.5" aria-hidden />
        </NavAnchor>
      </p>
    </>
  );
}

function ResourcesPanel() {
  return (
    <div className="grid grid-cols-2 gap-6">
      <div className={column}>
        <h2 className={headingStyle}>Learn</h2>
        <IconLinks links={guideLinks} />
      </div>
      <div>
        <h2 className={headingStyle}>Support &amp; trust</h2>
        <IconLinks links={resourceLinks} />
      </div>
    </div>
  );
}

function CompanyPanel() {
  return (
    <div className="grid grid-cols-[1fr_1fr] gap-6">
      <div className={column}>
        <h2 className={headingStyle}>Company</h2>
        <IconLinks links={companyLinks} />
      </div>
      <div className="on-dark flex flex-col rounded-card bg-[linear-gradient(145deg,#041029,#0a2347_58%,#0b2a52)] p-5 text-slate-300">
        <p className="text-sm font-semibold italic text-cyan">{site.name}</p>
        <p className="mt-2 text-base leading-6 font-semibold text-white">{site.tagline}</p>
        <p className="mt-2 text-xs leading-5">One connected system, replacing fragmented tools.</p>
        <p className="mt-auto flex justify-between border-t border-white/15 pt-3 text-xs font-semibold">
          <NavAnchor href="/about" className="inline-flex items-center gap-1.5 py-1 text-cyan hover:underline">
            <ShieldCheck className="size-3.5" aria-hidden />About us
          </NavAnchor>
          <NavAnchor href="/contact?topic=sales" className="inline-flex items-center gap-1 py-1 text-white hover:underline">
            Talk to sales <ArrowRight className="size-3.5" aria-hidden />
          </NavAnchor>
        </p>
      </div>
    </div>
  );
}

const panels = { platform: PlatformPanel, industries: IndustriesPanel, resources: ResourcesPanel, company: CompanyPanel };

export function MegaMenu({ menu }: { menu: MenuId }) {
  const Panel = panels[menu];
  return (
    <div className={cn(container, "py-5")}>
      <Panel />
    </div>
  );
}
