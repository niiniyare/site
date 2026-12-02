import { ArrowRight, ShieldCheck } from "lucide-react";
import { DemoLink } from "@/components/ui/ActionLinks";
import { NavAnchor } from "@/components/ui/NavAnchor";
import { container } from "@/components/ui/SectionHeading";
import { StatusDot } from "@/components/ui/Status";
import { site } from "@/config/site";
import {
  companyLinks, guideLinks, industryLinks, platformGroups, resourceLinks,
  type MenuId, type NavLink,
} from "@/content/navigation";
import { cn } from "@/lib/cn";

const headingStyle = "text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase";
const column = "border-r border-line pr-6";

function IconLinks({ links }: { links: NavLink[] }) {
  return (
    <ul className="mt-3 space-y-1">
      {links.map(({ label, href, description, icon: Icon, status }) => (
        <li key={label}>
          <NavAnchor href={href} className="group flex gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-accent-soft">
            {Icon && (
              <span className="grid size-8 shrink-0 place-items-center rounded-md border border-accent-line bg-accent-soft text-accent-text transition-colors group-hover:bg-accent group-hover:text-on-accent">
                <Icon className="size-4" aria-hidden />
              </span>
            )}
            <span className="min-w-0">
              <span className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
                {label}
                {status && <StatusDot status={status} />}
              </span>
              <span className="block text-xs leading-5 text-muted">{description}</span>
            </span>
          </NavAnchor>
        </li>
      ))}
    </ul>
  );
}

function PlatformPanel() {
  const [core, sales, connections] = platformGroups;
  return (
    <div className="grid grid-cols-[1.9fr_1fr_1fr] gap-6">
      <div className={column}>
        <h2 className={headingStyle}>{core.heading}</h2>
        <div className="grid grid-cols-2 gap-x-4">
          <IconLinks links={core.links.slice(0, 3)} />
          <IconLinks links={core.links.slice(3)} />
        </div>
      </div>
      <div className={column}>
        <h2 className={headingStyle}>{sales.heading}</h2>
        <IconLinks links={sales.links} />
      </div>
      <div className="flex flex-col">
        <h2 className={headingStyle}>{connections.heading}</h2>
        <IconLinks links={connections.links} />
        <div className="mt-auto rounded-card border border-accent-line bg-accent-soft/60 p-4">
          <p className="text-sm font-semibold text-ink">One connected system</p>
          <p className="mt-1 text-xs leading-5">Every module shares one record. Status shows how far each one is.</p>
          <p className="mt-3 flex flex-wrap gap-x-4 text-xs font-semibold">
            <NavAnchor href="/platform" className="inline-flex items-center gap-1 py-1 text-accent-text hover:underline">
              Explore the platform <ArrowRight className="size-3.5" aria-hidden />
            </NavAnchor>
            <DemoLink className="inline-flex items-center gap-1 py-1 text-ink hover:underline">Book a demo</DemoLink>
          </p>
        </div>
      </div>
    </div>
  );
}

function IndustriesPanel() {
  return (
    <>
      <h2 className={headingStyle}>Industries</h2>
      <div className="mt-3 grid grid-cols-2 gap-x-6">
        <IconLinks links={industryLinks.slice(0, 5)} />
        <IconLinks links={industryLinks.slice(5)} />
      </div>
      <p className="mt-2 border-t border-line pt-3 text-xs font-semibold">
        <NavAnchor href="/industries" className="inline-flex items-center gap-1 py-1 text-accent-text hover:underline">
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
      <div className="on-dark flex flex-col rounded-card bg-inverse-band p-5 text-inverse-muted">
        <p className="text-sm font-semibold italic text-inverse-accent">{site.name}</p>
        <p className="mt-2 text-base leading-6 font-semibold text-inverse-text">{site.tagline}</p>
        <p className="mt-2 text-xs leading-5">One connected system, replacing fragmented tools.</p>
        <p className="mt-auto flex justify-between border-t border-inverse-line pt-3 text-xs font-semibold">
          <NavAnchor href="/about" className="inline-flex items-center gap-1.5 py-1 text-inverse-accent hover:underline">
            <ShieldCheck className="size-3.5" aria-hidden />About us
          </NavAnchor>
          <NavAnchor href="/contact?topic=sales" className="inline-flex items-center gap-1 py-1 text-inverse-text hover:underline">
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
