"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { ProductScreen } from "@/components/screens/ProductScreen";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { DemoLink } from "@/components/ui/ActionLinks";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { tourSteps } from "@/content/home";
import { cn } from "@/lib/cn";

/** Sticky screen on desktop, tracked by which step's text is most in view. Stacked cards on mobile. */
export function ProductTour() {
  const [active, setActive] = useState(tourSteps[0].id);
  const refs = useRef<Record<string, HTMLLIElement | null>>({});

  useEffect(() => {
    // Swapping which step's screen is shown is a content change, not motion —
    // it stays on even when prefers-reduced-motion is set (only the sticky
    // card's own transition, if any, needs to respect it).
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.getAttribute("data-step")!);
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    Object.values(refs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = tourSteps.find((s) => s.id === active)!;

  return (
    <section id="tour" data-anchor aria-labelledby="tour-title" className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="tour-title" eyebrow="Product tour" title="Walk through the system, step by step."
          lead="From the till to the group view. Each step changes the screen alongside it; every figure is sample data." />

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-12">
          <div className="hidden lg:block">
            <div className="sticky top-24 rounded-panel border border-line bg-surface p-4 shadow-frame">
              <ProductScreen id={current.screen} />
            </div>
          </div>

          <ol className="space-y-6 lg:space-y-16">
            {tourSteps.map((step) => {
              const Icon = step.icon;
              const on = step.id === active;
              return (
                <li key={step.id} data-step={step.id} ref={(el) => { refs.current[step.id] = el; }}
                  tabIndex={0} onFocus={() => setActive(step.id)}
                  className={cn("rounded-card border p-6 transition sm:p-7 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none",
                    on ? "border-accent/30 bg-surface shadow-card lg:opacity-100" : "border-line bg-surface lg:opacity-60")}>
                  <p className="flex items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.14em] text-accent-text uppercase">
                    <span className="grid size-9 place-items-center rounded-full bg-ink text-bg"><Icon className="size-4" aria-hidden /></span>
                    {step.label}
                  </p>
                  <h3 className="mt-4 text-xl leading-tight font-semibold text-ink sm:text-2xl">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-body">{step.text}</p>
                  <ul className="mt-4 space-y-2 border-t border-line pt-4">
                    {step.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-[0.8125rem] font-medium text-body">
                        <CircleCheck className="size-4 text-accent-text" aria-hidden />{p}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/platform/${step.module}`} className="mt-4 inline-flex items-center gap-1 py-1 text-[0.8125rem] font-semibold text-accent-text hover:underline">
                    More on {step.label.toLowerCase()} <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                  <div className="mt-5 lg:hidden">
                    <ProductScreen id={step.screen} />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
          <DemoLink className={buttonClass("brand")}>Book a demo</DemoLink>
          <Link href="/platform" className="inline-flex items-center gap-2 py-1 text-[0.8125rem] font-semibold text-ink hover:text-accent-text">
            See every module
          </Link>
        </div>
      </div>
    </section>
  );
}
