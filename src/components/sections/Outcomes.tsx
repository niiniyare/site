import { ArrowRight, Check, MessageSquareDashed, X } from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { TrialLink } from "@/components/ui/ActionLinks";
import { SectionHeading, container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { outcomes } from "@/content/home";
import { cn } from "@/lib/cn";

export function Outcomes() {
  return (
    <section id="outcomes" data-anchor aria-labelledby="outcomes-title" className="relative isolate">
      <Backdrop tone="plain" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="outcomes-title" eyebrow="Why Awo" title="What changes when the system is connected."
          lead="Not a testimonial — a plain comparison of how these problems usually play out, against what one connected system changes." />

        <div className="mt-12 overflow-hidden rounded-panel border border-ink/10 bg-white shadow-card">
          <div className="grid border-b border-ink/10 sm:grid-cols-2">
            <p className="p-5 text-[0.6875rem] font-semibold tracking-[0.14em] text-slate-500 uppercase sm:border-r sm:border-ink/10">Fragmented systems</p>
            <p className="p-5 text-[0.6875rem] font-semibold tracking-[0.14em] text-royal uppercase">One connected system</p>
          </div>
          {outcomes.map(({ before, after }) => (
            <div key={before} className="grid border-b border-ink/10 last:border-0 sm:grid-cols-2">
              <p className="flex items-start gap-3 p-5 text-sm leading-6 text-slate-600 sm:border-r sm:border-ink/10">
                <X className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />{before}
              </p>
              <p className="flex items-start gap-3 p-5 text-sm leading-6 font-medium text-ink">
                <Check className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden />{after}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-card border border-dashed border-ink/15 bg-brand-50/40 p-6 text-center sm:p-8">
          <MessageSquareDashed className="mx-auto size-7 text-royal" aria-hidden />
          <h3 className={cn(headingClass, "mt-3 text-xl")}>Customer stories coming soon.</h3>
          <p className="mt-2 text-sm text-slate-600">This slot is reserved for real, consented customer stories once they exist.</p>
          <div className="mt-5">
            <TrialLink className={buttonClass("brand")}>Book a demo <ArrowRight className="size-4" aria-hidden /></TrialLink>
          </div>
        </div>
      </div>
    </section>
  );
}
