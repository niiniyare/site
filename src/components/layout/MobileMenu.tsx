import { ChevronDown, ChevronRight } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink, DemoLink } from "@/components/ui/ActionLinks";
import { NavAnchor } from "@/components/ui/NavAnchor";
import { StatusDot } from "@/components/ui/Status";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { mainNav, menuGroups } from "@/content/navigation";

/**
 * Full-screen sheet: each desktop menu becomes an expandable group.
 * The link list scrolls on its own and the action bar sits below it in the
 * layout (never on top of it), padded for the phone's safe area.
 */
export function MobileMenu() {
  return (
    <nav aria-label="Menu" className="flex h-full flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 [scroll-padding-bottom:1rem] sm:px-6">
        {mainNav.map((entry) => {
          if (!("menu" in entry))
            return (
              <NavAnchor key={entry.label} href={entry.href} className="flex min-h-12 items-center border-b border-line text-sm font-semibold text-ink hover:text-accent-text">
                {entry.label}
              </NavAnchor>
            );
          const groups = menuGroups[entry.menu];
          return (
            <details key={entry.label} open={entry.menu === "platform"} className="group border-b border-line">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-semibold text-ink group-open:text-accent-text [&::-webkit-details-marker]:hidden">
                {entry.label}
                <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              {groups.map((group) => (
                <div key={group.heading} className="pb-3">
                  {/* A lone group would only repeat the row's own name, so it gets no label */}
                  {groups.length > 1 && (
                    <h2 className="py-2 text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase">{group.heading}</h2>
                  )}
                  <ul>
                    {group.links.map(({ label, href, description, icon: Icon, status }) => (
                      <li key={label}>
                        <NavAnchor href={href} className="flex min-h-11 items-center gap-3 rounded-md py-2.5 hover:bg-accent-soft">
                          {Icon && <Icon className="size-4 shrink-0 self-start mt-0.5 text-accent-text" aria-hidden />}
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
                              {label}
                              {status && <StatusDot status={status} />}
                            </span>
                            {description && <span className="block text-xs leading-5 text-muted">{description}</span>}
                          </span>
                          <ChevronRight className="size-4 shrink-0 text-muted" aria-hidden />
                        </NavAnchor>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
          );
        })}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
          <p className="text-sm font-semibold text-ink">Theme</p>
          <ThemeToggle />
        </div>
      </div>
      <div data-menu-bar className="flex shrink-0 gap-2.5 border-t border-line bg-surface px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-6">
        <ContactLink topic="sales" className={buttonClass("outline", "md", "flex-1")}>Contact</ContactLink>
        <DemoLink className={buttonClass("brand", "md", "flex-1")}>Book a demo</DemoLink>
      </div>
    </nav>
  );
}
