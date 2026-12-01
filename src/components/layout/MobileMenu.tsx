import { ChevronDown, ChevronRight } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink, TrialLink } from "@/components/ui/ActionLinks";
import { NavAnchor } from "@/components/ui/NavAnchor";
import { mainNav, menuGroups } from "@/content/navigation";

/** Full-screen slide-in sheet: each desktop menu becomes an expandable group. */
export function MobileMenu() {
  return (
    <nav aria-label="Menu" className="flex min-h-full flex-col px-2 pb-6 sm:px-6">
      <div className="flex-1">
        {mainNav.map((entry) =>
          "menu" in entry ? (
            <details key={entry.label} open={entry.menu === "platform"} className="group border-b border-ink/10">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-semibold text-ink group-open:text-royal [&::-webkit-details-marker]:hidden">
                {entry.label}
                <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              {menuGroups[entry.menu].map((group) => (
                <div key={group.heading} className="pb-3">
                  <h2 className="py-2 text-[0.6875rem] font-semibold tracking-[0.14em] text-slate-500 uppercase">{group.heading}</h2>
                  <ul>
                    {group.links.map(({ label, href, description, icon: Icon }) => (
                      <li key={label}>
                        <NavAnchor href={href} className="flex items-center gap-3 rounded-md py-2 hover:bg-brand-50">
                          {Icon && <Icon className="size-4 shrink-0 text-royal" aria-hidden />}
                          <span className="min-w-0 flex-1">
                            <span className="block text-[0.8125rem] font-semibold text-ink">{label}</span>
                            <span className="block truncate text-xs text-slate-500">{description}</span>
                          </span>
                          <ChevronRight className="size-4 shrink-0 text-slate-400" aria-hidden />
                        </NavAnchor>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
          ) : (
            <NavAnchor key={entry.label} href={entry.href} className="flex min-h-12 items-center border-b border-ink/10 text-sm font-semibold text-ink hover:text-royal">
              {entry.label}
            </NavAnchor>
          ),
        )}
      </div>
      <div className="sticky bottom-0 mt-6 flex gap-2.5 bg-white pt-3 pb-2">
        <ContactLink topic="sales" className={buttonClass("outline", "md", "flex-1")}>Contact</ContactLink>
        <TrialLink className={buttonClass("brand", "md", "flex-1")}>Book a demo</TrialLink>
      </div>
    </nav>
  );
}
