import Link from "next/link";
import { ArrowRight, Building2, ChevronRight, CircleCheck, ShieldCheck } from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { features, steps } from "@/content/home";
import { cn } from "@/lib/cn";

export function Overview() {
  return (
    <section id="overview" data-anchor aria-labelledby="overview-title" className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="overview-title" eyebrow="The case for one record" title="Close the day without hunting for numbers."
          lead="When sales sit in one book, stock in another and debts in someone's memory, the day never quite adds up. Tillora keeps them in one record, so you can see what moved, what is owed and which shop needs a look.">
          <div className="mt-5 flex flex-col items-start gap-3 text-sm font-semibold sm:flex-row sm:gap-7">
            <a href="#how-it-works" className="group inline-flex items-center gap-2 py-1 text-brand-950 hover:text-brand-700">Follow a sale <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></a>
            <a href="#inside" className="group inline-flex items-center gap-1.5 py-1 text-brand-700 hover:text-brand-900">Browse the screens <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></a>
          </div>
        </SectionHeading>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <div className="on-dark relative overflow-hidden rounded-card border border-accent/30 bg-[linear-gradient(155deg,#060b1e,#09122b_52%,#1e1b4b)] p-5 text-white shadow-lift sm:p-8 lg:col-span-5">
            <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-sky-400 via-accent to-brand-700" />
            <span aria-hidden className="absolute -top-24 -right-16 size-72 rounded-full bg-sky-500/20" />
            <span aria-hidden className="absolute -bottom-28 -left-20 size-64 rounded-full bg-brand-700/25" />
            <div className="relative">
              <p className="flex items-center gap-4 text-[0.6875rem] font-semibold tracking-[0.14em] text-sky-300 uppercase">
                <span className="grid size-11 place-items-center rounded-lg border border-white/15 bg-white/10"><Building2 className="size-5" aria-hidden /></span>
                From scattered notes to one view
              </p>
              <h3 className="mt-6 text-2xl leading-tight font-semibold text-white sm:text-[1.75rem]">One entry at the counter reaches every record.</h3>
              <p className="mt-3 text-sm leading-7 text-slate-200">Retail or wholesale, cash or credit: saving the sale adjusts stock, updates the customer balance, files the receipt and feeds the day's report.</p>
              <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                {steps.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} className="rounded-lg border border-white/15 bg-white/8 p-4">
                    <div className="flex items-center justify-between text-sky-300">
                      <Icon className="size-4" aria-hidden />
                      <span className="text-[0.6875rem] font-semibold" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h4 className="mt-3 text-[0.8125rem] font-semibold text-white">{title}</h4>
                    <p className="mt-1.5 text-xs leading-5 text-slate-300">{text}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 flex gap-3 border-t border-white/15 pt-5 text-[0.8125rem] leading-6 font-medium text-slate-200">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-sky-300" aria-hidden />
                Owners can read the day's figures without phoning each branch.
              </p>
            </div>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {features.map(({ id, label, icon: Icon, title, text, tags }) => (
              <li key={id} className="flex">
                <Link href={`/#inside-${id}`} className="group flex w-full flex-col rounded-card border border-white/80 bg-white/90 p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lift sm:p-7">
                  <span className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-lg border border-sky-100 bg-sky-100/80 text-sky-700"><Icon className="size-5" aria-hidden /></span>
                    <span className="rounded border border-sky-100 bg-sky-50 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.12em] text-sky-800 uppercase">{label}</span>
                  </span>
                  <h3 className="mt-5 text-[1.1875rem] leading-snug font-semibold">{title}</h3>
                  <p className="mt-2.5 text-sm leading-6">{text}</p>
                  <span className="mt-4 mb-5 block space-y-2">
                    {tags.map((tag) => (
                      <span key={tag} className="flex items-center gap-2.5 text-[0.8125rem] font-medium text-slate-700">
                        <CircleCheck className="size-4 text-sky-600" aria-hidden />{tag}
                      </span>
                    ))}
                  </span>
                  <span className="mt-auto flex items-center gap-1.5 border-t border-slate-100 pt-4 text-[0.8125rem] font-semibold text-brand-950">
                    See the screen <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div id="how-it-works" data-anchor className="mt-6 rounded-card border border-white/80 bg-white/90 p-5 shadow-card sm:p-6">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
            <h3 className="text-[0.6875rem] font-semibold tracking-[0.14em] text-brand-950 uppercase">The path of a sale</h3>
            <p className="text-xs font-medium text-slate-500">From the counter to the closing report</p>
          </div>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative flex gap-3 rounded-lg border border-sky-100 bg-sky-50/70 p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-950 text-white"><Icon className="size-4" aria-hidden /></span>
                <div className="pr-3">
                  <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-sky-800 uppercase">Step {i + 1}</p>
                  <h4 className="mt-1 text-sm font-semibold">{title}</h4>
                  <p className="mt-1 text-xs leading-5">{text}</p>
                </div>
                <ArrowRight className="absolute top-4 right-3 size-3.5 text-slate-400" aria-hidden />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
