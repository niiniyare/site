import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { container } from "@/components/ui/SectionHeading";
import { StatusChip } from "@/components/ui/Status";
import { moduleGroups, moduleHref, modulesInGroup, statusOf } from "@/content/modules";
import { cn } from "@/lib/cn";

/** Navy band listing every module by group, with its status. */
export function ModulesGlance() {
  return (
    <section id="modules" data-anchor aria-labelledby="modules-title" className="on-dark bg-inverse-band text-inverse-muted">
      <div className={cn(container, "py-12 sm:py-16")}>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold italic text-inverse-accent">Modules at a glance</p>
            <h2 id="modules-title" className="mt-2 text-[1.75rem] leading-tight font-bold tracking-[-0.02em] text-inverse-text sm:text-[2rem]">
              Ten modules, one record, and an honest status on each.
            </h2>
          </div>
          <Link href="/platform" className="inline-flex shrink-0 items-center gap-1 py-1 text-sm font-semibold text-inverse-accent hover:underline">
            Explore the platform <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr_1fr]">
          {moduleGroups.map((g) => (
            <div key={g.id}>
              <h3 className="border-b border-inverse-line pb-2 text-[0.6875rem] font-semibold tracking-[0.14em] text-inverse-text uppercase">{g.label}</h3>
              <ul className={cn("mt-3 grid grid-cols-2 gap-2 max-[380px]:grid-cols-1 lg:grid-cols-1", g.id === "core" && "lg:grid-cols-2")}>
                {modulesInGroup(g.id).map((m) => (
                  <li key={m.slug}>
                    <Link href={moduleHref(m.slug)} className="flex h-full flex-col gap-2 rounded-card border border-inverse-line bg-white/5 p-4 transition hover:border-inverse-accent">
                      <span className="flex flex-wrap items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-sm font-semibold text-inverse-text">
                          <m.icon className="size-4 text-inverse-accent" aria-hidden />{m.navLabel}
                        </span>
                        <StatusChip status={statusOf(m.slug)} />
                      </span>
                      <span className="text-[0.8125rem] leading-5">{m.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
