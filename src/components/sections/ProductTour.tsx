"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CircleCheck } from "lucide-react";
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
          lead="Each step changes the screen alongside it. On a touch screen, the steps stack with their own screens." />

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-12">
          <div className="hidden lg:block">
            <div className="sticky top-24 rounded-panel border border-ink/10 bg-white p-4 shadow-frame">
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
                    on ? "border-royal/30 bg-white shadow-card lg:opacity-100" : "border-ink/10 bg-white lg:opacity-60")}>
                  <p className="flex items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.14em] text-royal uppercase">
                    <span className="grid size-9 place-items-center rounded-full bg-brand-950 text-white"><Icon className="size-4" aria-hidden /></span>
                    {step.label}
                  </p>
                  <h3 className="mt-4 text-xl leading-tight font-semibold text-ink sm:text-2xl">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600">{step.text}</p>
                  <ul className="mt-4 space-y-2 border-t border-ink/10 pt-4">
                    {step.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-[0.8125rem] font-medium text-slate-700">
                        <CircleCheck className="size-4 text-royal" aria-hidden />{p}
                      </li>
                    ))}
                  </ul>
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
          <Link href="/#integrations" className="inline-flex items-center gap-2 py-1 text-[0.8125rem] font-semibold text-ink hover:text-royal">
            See planned integrations
          </Link>
        </div>
      </div>
    </section>
  );
}
