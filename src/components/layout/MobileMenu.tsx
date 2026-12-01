import { ChevronDown, ChevronRight } from "lucide-react";
import { NavAnchor } from "@/components/ui/NavAnchor";
import { mainNav, menuGroups } from "@/content/navigation";

/** Phone and tablet menu: each desktop menu becomes an expandable group. */
export function MobileMenu() {
  return (
    <nav aria-label="Menu" className="px-2 pb-24 sm:px-6">
      {mainNav.map((entry) =>
        "menu" in entry ? (
          <details key={entry.label} open={entry.menu === "products"} className="group border-b border-slate-200">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-semibold text-ink group-open:text-brand-700 [&::-webkit-details-marker]:hidden">
              {entry.label}
              <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            {menuGroups[entry.menu].map((group) => (
              <div key={group.heading} className="pb-3">
                <h2 className="py-2 text-[0.6875rem] font-semibold tracking-[0.14em] text-slate-500 uppercase">{group.heading}</h2>
                <ul>
                  {group.links.map(({ label, href, description, icon: Icon }) => (
                    <li key={label}>
                      <NavAnchor href={href} className="flex items-center gap-3 rounded-md py-2 hover:bg-white">
                        {Icon && <Icon className="size-4 shrink-0 text-brand-700" aria-hidden />}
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
          <NavAnchor key={entry.label} href={entry.href} className="flex min-h-12 items-center border-b border-slate-200 text-sm font-semibold text-ink hover:text-brand-700">
            {entry.label}
          </NavAnchor>
        ),
      )}
    </nav>
  );
}
