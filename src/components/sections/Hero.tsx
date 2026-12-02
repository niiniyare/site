"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import { ProductScreen } from "@/components/screens/ProductScreen";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { Ribbon } from "@/components/ui/Ribbon";
import { TrialLink } from "@/components/ui/ActionLinks";
import { container } from "@/components/ui/SectionHeading";
import { heroIndustries } from "@/content/home";
import { cn } from "@/lib/cn";

export function Hero() {
  const [active, setActive] = useState(0);
  const current = heroIndustries[active];

  function onKeyDown(event: KeyboardEvent) {
    const next = {
      ArrowRight: (active + 1) % heroIndustries.length,
      ArrowLeft: (active - 1 + heroIndustries.length) % heroIndustries.length,
      Home: 0,
      End: heroIndustries.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    document.querySelectorAll<HTMLElement>('[data-hero-tab]')[next]?.focus();
  }

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <Backdrop tone="hero" />
      <div className={cn(container, "grid items-center gap-7 py-10 sm:py-14 lg:grid-cols-12 lg:gap-8 lg:py-20")}>
        <div className="max-w-2xl lg:col-span-5">
          <p className="text-sm font-semibold italic text-royal">{"Let complexity find its order."}</p>
          <h1 id="hero-title" className="mt-3 text-[2.125rem] leading-[1.06] font-bold tracking-[-0.03em] sm:text-5xl lg:text-[3.375rem]">
            One connected system for every part of the business.
          </h1>
          <p className="mt-5 max-w-xl text-[0.9375rem] leading-[1.65] text-slate-700 sm:text-[1.0625rem]">
            Awo Systems connects operations, finance and decision-making, replacing fragmented
            tools with one systematic way of running the business.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <TrialLink className={buttonClass("brand", "lg")}>Book a demo</TrialLink>
            <Link href="/industries" className={buttonClass("outline", "lg")}>Explore industries <ArrowRight className="size-4" aria-hidden /></Link>
          </div>

          <div className="mt-9 border-t border-ink/10 pt-5">
            <p className="text-xs font-semibold tracking-[0.1em] text-slate-500 uppercase" id="hero-switcher-label">I run a</p>
            <div role="tablist" aria-labelledby="hero-switcher-label" onKeyDown={onKeyDown} className="mt-3 flex flex-wrap gap-2">
              {heroIndustries.map((industry, i) => {
                const selected = i === active;
                return (
                  <button key={industry.id} type="button" role="tab" data-hero-tab id={`hero-tab-${industry.id}`}
                    aria-selected={selected} aria-controls="hero-value" tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    className={cn("rounded-full border px-4 py-2 text-[0.8125rem] font-semibold transition",
                      selected ? "border-royal bg-royal text-white" : "border-ink/15 bg-white text-ink hover:border-royal/40")}>
                    {industry.label}
                  </button>
                );
              })}
            </div>
            <p id="hero-value" aria-live="polite" className="mt-4 text-sm font-medium text-slate-700">{current.value}</p>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="pointer-events-none absolute -inset-10 -z-10 hidden lg:block">
            <Ribbon variant="hero" />
          </div>
          <div key={current.id} className="animate-swap rounded-panel border border-ink/10 bg-white p-1.5 shadow-frame sm:p-2.5">
            <ProductScreen id={current.screen} />
          </div>
        </div>
      </div>
    </section>
  );
}
