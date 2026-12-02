import Link from "next/link";
import { industries } from "@/content/industries";
import { moduleHref, modules } from "@/content/modules";
import { cn } from "@/lib/cn";

/**
 * Industries x modules. "Core" means the module is part of how Awo serves
 * that industry; "Planned" means it will be. Headers link to the pages.
 * Scrolls sideways inside its own box on narrow screens.
 */
export function IndustryMatrix() {
  return (
    <div className="relative overflow-x-auto rounded-card border border-line bg-surface" tabIndex={0} role="region" aria-label="Industries and modules table, scrolls sideways on small screens">
      <table className="w-full min-w-[60rem] border-collapse text-left text-xs">
        <caption className="sr-only">Modules used by each industry: Core, Planned or not used</caption>
        <thead>
          <tr className="border-b border-line bg-surface-2">
            <th scope="col" className="sticky left-0 z-10 bg-surface-2 p-3 font-semibold text-ink">Industry</th>
            {modules.map((m) => (
              <th key={m.slug} scope="col" className="p-2 align-bottom font-semibold">
                <Link href={moduleHref(m.slug)} className="block py-1 text-accent-text hover:underline">{m.navLabel}</Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {industries.map((i) => (
            <tr key={i.slug} className="border-b border-line last:border-0">
              <th scope="row" className="sticky left-0 z-10 bg-surface p-3 font-semibold">
                <Link href={`/industries/${i.slug}`} className="block py-1 text-ink hover:text-accent-text hover:underline">{i.title}</Link>
              </th>
              {modules.map((m) => {
                const fit = i.modules[m.slug];
                return (
                  <td key={m.slug} className="p-2 text-center">
                    {fit ? (
                      <Link href={moduleHref(m.slug)} aria-label={`${m.name} for ${i.title}: ${fit}`}
                        className={cn("inline-block rounded-full border px-2 py-1 font-semibold whitespace-nowrap",
                          fit === "Core" ? "border-accent-line bg-accent-soft text-accent-text" : "border-dashed border-line-strong text-body")}>
                        {fit}
                      </Link>
                    ) : (
                      <span className="text-muted"><span aria-hidden>·</span><span className="sr-only">Not used</span></span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
