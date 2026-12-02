import { ProductScreen } from "@/components/screens/ProductScreen";
import { Backdrop } from "@/components/ui/Backdrop";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { orgSample } from "@/content/home";
import { cn } from "@/lib/cn";

export function WhoItsFor() {
  return (
    <section id="who-for" data-anchor aria-labelledby="who-for-title" className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="who-for-title" eyebrow="Who Awo is for" title="Organisations with more than one moving part."
          lead="Multi-department, multi-location, multi-activity and multi-subsidiary organisations, whether they sell products, manufacture goods, distribute inventory or provide services." />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-center">
          <div className="rounded-panel border border-line bg-surface p-6 shadow-card sm:p-10">
            <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">Illustrative structure &middot; sample data</p>
            <div className="mt-5 flex flex-col items-center gap-6">
              <div className="rounded-full border border-accent/30 bg-accent-soft px-6 py-3 text-sm font-semibold text-accent-text">{orgSample.group}</div>
              <div className="h-6 w-px bg-line-strong" aria-hidden />
              <div className="grid w-full gap-4">
                {orgSample.subsidiaries.map((sub) => (
                  <div key={sub.name} className="rounded-card border border-line bg-accent-soft/40 p-4 text-center">
                    <p className="text-sm font-semibold text-ink">{sub.name}</p>
                    <p className="mt-1 text-xs text-muted">{sub.branches} {sub.branches === 1 ? "branch" : "branches"}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-panel border border-line bg-surface p-3">
            <ProductScreen id="group" />
          </div>
        </div>
      </div>
    </section>
  );
}
