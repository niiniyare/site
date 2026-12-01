"use client";

import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ActionLinks";
import { Eyebrow, container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { site, whatsappHref } from "@/config/site";
import { currencies, plans, type Currency } from "@/content/home";
import { cn } from "@/lib/cn";

const format = (value: number, currency: Currency) =>
  `${currency === "KES" ? "KSh " : "$"}${value.toLocaleString("en-US")}`;

export function Pricing() {
  const [currency, setCurrency] = useState<Currency>("KES");

  return (
    <section id="pricing" data-anchor aria-labelledby="pricing-title" className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <Eyebrow>Sample plans</Eyebrow>
            <h2 id="pricing-title" className={cn(headingClass, "mt-3")}>Pay for the size of shop you run.</h2>
            <p className="mt-5 max-w-lg text-base leading-[1.7] text-slate-700 sm:text-[1.0625rem]">Start with one counter and move up as you add shops and staff.</p>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <fieldset className="inline-flex rounded-lg border border-sky-100 bg-white p-1 shadow-card">
              <legend className="sr-only">Currency</legend>
              {currencies.map((c) => (
                <label key={c} className="cursor-pointer">
                  <input type="radio" name="currency" value={c} checked={currency === c} onChange={() => setCurrency(c)} className="peer sr-only" />
                  <span className="inline-flex h-9 min-w-16 items-center justify-center rounded-md px-4 text-[0.8125rem] font-semibold text-slate-600 transition peer-checked:bg-brand-950 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">{c}</span>
                </label>
              ))}
            </fieldset>
            <p className="rounded bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">Sample prices for layout only, not an offer</p>
          </div>
        </div>

        <ul className="mx-auto mt-10 grid max-w-md gap-5 lg:max-w-none lg:grid-cols-3">
          {plans.map((plan) => (
            <li key={plan.id} className="flex">
              <article className={cn("relative flex w-full flex-col overflow-hidden rounded-card border bg-white/95 p-7 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift", plan.featured ? "border-brand-700" : "border-white")}>
                {plan.featured && <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-sky-400 via-accent to-brand-700" />}
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  {plan.featured && <p className="rounded border border-sky-100 bg-sky-50 px-2 py-1 text-[0.6875rem] font-semibold tracking-[0.12em] text-sky-800 uppercase">Suggested</p>}
                </div>
                <p className="mt-1.5 text-sm">{plan.text}</p>
                <p className="mt-6 flex items-baseline gap-1.5" aria-live="polite">
                  <span className="text-4xl font-semibold tracking-tight text-ink">{format(plan.price[currency], currency)}</span>
                  <span className="text-sm">/ month</span>
                </p>
                <ul className="mt-6 mb-8 space-y-3 border-t border-slate-100 pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-[0.8125rem] font-medium text-slate-700">
                      <Check className="size-4 shrink-0 text-sky-600" aria-hidden />{f}
                    </li>
                  ))}
                </ul>
                <ContactLink topic={`plan-${plan.id}`} className={buttonClass(plan.featured ? "navy" : "outline", "md", "mt-auto")}>Ask about {plan.name}</ContactLink>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-col justify-between gap-5 rounded-card border border-white bg-white/95 p-6 shadow-card md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-semibold">Not sure which plan fits?</h3>
            <p className="mt-1 text-sm">Tell us how many shops and staff you have, and what you sell.</p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <ContactLink topic="sales" className={buttonClass("navy")}>Contact sales</ContactLink>
            <a href={whatsappHref(`Hello ${site.name}, I need help choosing a plan.`)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>
              WhatsApp us <MessageCircle className="size-4 text-emerald-600" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
