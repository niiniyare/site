"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { ProductScreen } from "@/components/screens/ProductScreen";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { DemoLink } from "@/components/ui/ActionLinks";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { tourSteps } from "@/content/home";
import { cn } from "@/lib/cn";

/**
 * Desktop: a sticky screen beside the step list, where only the step being
 * read is expanded and the rest are one line each — with every step expanded
 * the list ran about 2,000px against a 400px screen, so the two could never be
 * seen together.
 *
 * Phones: the same five steps as one tabbed panel showing one screen at a
 * time, rather than five stacked cards each carrying its own screen, which was
 * the single largest block on the page.
 */
export function ProductTour() {
  const [active, setActive] = useState(tourSteps[0].id);
  const refs = useRef<Record<string, HTMLLIElement | null>>({});
  /** Set while a step is being opened deliberately, so scrolling to it does not pick its neighbour. */
  const pinned = useRef(0);

  useEffect(() => {
    // Which step is being read is decided by whichever one sits nearest the
    // reading line. Measuring positions beats IntersectionObserver ratios
    // here: collapsed steps are short enough that several are fully inside
    // any sensible band at once, and equal ratios make the winner arbitrary.
    let frame = 0;
    const update = () => {
      frame = 0;
      if (Date.now() < pinned.current) return;
      const line = window.innerHeight * 0.4;
      let best: { id: string; distance: number } | null = null;
      for (const step of tourSteps) {
        const box = refs.current[step.id]?.getBoundingClientRect();
        if (!box) continue;
        const distance = Math.abs(box.top + box.height / 2 - line);
        if (!best || distance < best.distance) best = { id: step.id, distance };
      }
      if (best) setActive(best.id);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /** Opening a step deliberately wins over the scroll position for a moment. */
  const open = (id: string) => {
    pinned.current = Date.now() + 600;
    setActive(id);
  };

  const current = tourSteps.find((s) => s.id === active) ?? tourSteps[0];

  function onTabKeyDown(event: KeyboardEvent) {
    const at = tourSteps.findIndex((s) => s.id === active);
    const next = {
      ArrowRight: (at + 1) % tourSteps.length,
      ArrowLeft: (at - 1 + tourSteps.length) % tourSteps.length,
      Home: 0,
      End: tourSteps.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    open(tourSteps[next].id);
    document.querySelectorAll<HTMLElement>("[data-tour-tab]")[next]?.focus();
  }

  return (
    <section id="tour" data-anchor aria-labelledby="tour-title" className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="tour-title" eyebrow="Product tour" title="Walk through the system, step by step."
          lead="From the till to the group view. Every figure is sample data." />

        {/* Phones and tablets: one step at a time */}
        <div className="mt-8 lg:hidden">
          <div role="tablist" aria-label="Product tour steps" onKeyDown={onTabKeyDown}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 scrollbar-none sm:-mx-6 sm:px-6">
            {tourSteps.map((step) => {
              const on = step.id === active;
              return (
                <button key={step.id} type="button" role="tab" data-tour-tab id={`tour-tab-${step.id}`}
                  aria-selected={on} aria-controls="tour-panel" tabIndex={on ? 0 : -1}
                  onClick={() => open(step.id)}
                  className={cn("min-h-11 shrink-0 rounded-full border px-4 text-[0.8125rem] font-semibold whitespace-nowrap transition",
                    on ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-ink")}>
                  {step.label}
                </button>
              );
            })}
          </div>

          <div id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${current.id}`} tabIndex={0}
            className="mt-4 rounded-card border border-line bg-surface p-5 shadow-card">
            <h3 className="text-xl leading-tight font-semibold text-ink">{current.title}</h3>
            <p className="mt-2 text-sm leading-6 text-body">{current.text}</p>
            <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
              {current.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-[0.8125rem] font-medium text-body">
                  <CircleCheck className="size-4 shrink-0 text-accent-text" aria-hidden />{p}
                </li>
              ))}
            </ul>
            <div className="mt-4"><ProductScreen id={current.screen} /></div>
            <Link href={`/platform/${current.module}`} className="mt-4 inline-flex min-h-11 items-center gap-1 text-[0.8125rem] font-semibold text-accent-text hover:underline">
              More on {current.label.toLowerCase()} <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Desktop: sticky screen, with only the step being read expanded */}
        <div className="mt-10 hidden gap-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div>
            <div className="sticky top-24 rounded-panel border border-line bg-surface p-4 shadow-frame">
              <ProductScreen id={current.screen} />
            </div>
          </div>

          {/*
            Collapsing the steps made the list shorter than the viewport, which
            left the sticky screen nothing to stay pinned over and no scroll
            range for the steps to take their turn in. The list keeps a height
            that guarantees both, with the steps spread through it.
          */}
          <ol className="flex min-h-[125vh] flex-col justify-between gap-6">
            {tourSteps.map((step) => {
              const Icon = step.icon;
              const on = step.id === active;
              return (
                <li key={step.id} data-step={step.id} ref={(el) => { refs.current[step.id] = el; }}
                  tabIndex={0} onFocus={() => open(step.id)} onClick={() => open(step.id)}
                  aria-current={on ? "step" : undefined}
                  className={cn("rounded-card border p-5 transition",
                    on ? "border-accent/30 bg-surface shadow-card" : "border-transparent hover:border-line")}>
                  <p className={cn("flex items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.14em] uppercase",
                    on ? "text-accent-text" : "text-muted")}>
                    <span className={cn("grid size-7 shrink-0 place-items-center rounded-full",
                      on ? "bg-ink text-bg" : "bg-surface-2 text-muted")}>
                      <Icon className="size-3.5" aria-hidden />
                    </span>
                    {step.label}
                  </p>

                  {/* Collapsed: the title alone. The detail is removed rather than
                      hidden, so nothing inside it is reachable by keyboard. */}
                  <h3 className={cn("font-semibold text-ink", on ? "mt-3 text-2xl leading-tight" : "mt-2 text-base")}>
                    {step.title}
                  </h3>

                  {on && (
                    <>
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
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <DemoLink className={buttonClass("brand")}>Book a demo</DemoLink>
          <Link href="/platform" className="inline-flex items-center gap-2 py-1 text-[0.8125rem] font-semibold text-ink hover:text-accent-text">
            See every module
          </Link>
        </div>
      </div>
    </section>
  );
}
