import Link from "next/link";
import { ArrowRight, CircleCheck, Headphones } from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ActionLinks";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { setupPillars, setupPoints, setupStats } from "@/content/home";
import { cn } from "@/lib/cn";
import { QuoteSlider } from "./QuoteSlider";
import { SupportPanel } from "./SupportPanel";

export function Setup() {
  return (
    <section id="setup" data-anchor aria-labelledby="setup-title" className="relative isolate">
      <Backdrop tone="plain" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="setup-title" eyebrow="Guided onboarding" title="Rehearse before your first selling day."
          lead="Practise on your own products before a real customer is waiting. The team helps you load items, coach staff and settle the early questions." />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <div className="grid overflow-hidden rounded-card border border-sky-200/60 bg-white shadow-card md:grid-cols-2 lg:col-span-7">
            <div className="on-dark relative overflow-hidden bg-[linear-gradient(155deg,#060b1e,#09122b_55%,#1e1b4b)] p-5 text-white sm:p-8">
              <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-sky-400 via-accent to-brand-700" />
              <span aria-hidden className="absolute -top-16 -right-12 size-48 rounded-full bg-sky-500/20" />
              <span aria-hidden className="absolute -bottom-20 -left-16 size-44 rounded-full bg-brand-700/25" />
              <div className="relative">
                <span className="grid size-11 place-items-center rounded-lg border border-white/15 bg-white/10 text-sky-300"><Headphones className="size-5" aria-hidden /></span>
                <h3 className="mt-6 text-2xl leading-tight font-semibold text-white">A guide beside you for the first sales.</h3>
                <p className="mt-3 text-[0.8125rem] leading-6 text-slate-200">We work from your real details: products, prices, opening counts, shops, receipts and who may do what.</p>
                <ul className="mt-6 space-y-3">
                  {setupPoints.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.8125rem] leading-6 font-medium text-slate-100">
                      <CircleCheck className="mt-1 size-4 shrink-0 text-sky-300" aria-hidden />{point}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row md:flex-col xl:flex-row">
                  <ContactLink topic="setup" className={buttonClass("sky")}>Book a setup call <ArrowRight className="size-4" aria-hidden /></ContactLink>
                  <Link href="/#pricing" className={buttonClass("ghostLight")}>View plans</Link>
                </div>
              </div>
            </div>
            <SupportPanel />
          </div>

          <div className="flex flex-col rounded-card border border-sky-200/70 bg-[linear-gradient(135deg,#e0f2fe,#eff6ff_55%,#e0e7ff)] p-5 shadow-card sm:p-8 lg:col-span-5">
            <dl className="grid grid-cols-3 gap-2 sm:gap-3">
              {setupStats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end rounded-lg bg-white/85 p-3">
                  <dt className="mt-1 text-[0.625rem] leading-4 font-semibold tracking-[0.1em] text-slate-600 uppercase">{stat.label}</dt>
                  <dd className="text-base font-semibold text-brand-950">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <QuoteSlider />
          </div>
        </div>

        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {setupPillars.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-card border border-slate-100 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lift">
              <span className="grid size-11 place-items-center rounded-lg border border-sky-100 bg-sky-100/80 text-sky-700"><Icon className="size-5" aria-hidden /></span>
              <h3 className="mt-5 text-[1.0625rem] font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
