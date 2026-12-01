"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, CircleCheck } from "lucide-react";
import { ProductScreen } from "@/components/screens/ProductScreen";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { TrialLink } from "@/components/ui/ActionLinks";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { showcase } from "@/content/home";
import { SHOWCASE_EVENT } from "@/lib/events";
import { cn } from "@/lib/cn";

const fromHash = (hash: string) => showcase.find((s) => hash === `#inside-${s.id}`)?.id;
const arrow = "grid w-11 shrink-0 place-items-center text-ink transition hover:bg-sky-50 hover:text-brand-700";

export function Showcase() {
  const [active, setActive] = useState(showcase[0].id);
  const index = showcase.findIndex((s) => s.id === active);
  const current = showcase[index];
  const track = useRef<HTMLDivElement>(null);
  const Icon = current.icon;

  // Links such as /#inside-pos select a tab, including repeat clicks on the same link
  useEffect(() => {
    const select = (hash: string) => {
      const id = fromHash(hash);
      if (id) setActive(id);
      return id;
    };
    const onHash = () => select(window.location.hash);
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      if (link) select(link.hash);
    };
    const onEvent = (event: Event) => setActive((event as CustomEvent<string>).detail);
    // On first load, scroll once the page has laid out
    if (select(window.location.hash))
      requestAnimationFrame(() => document.getElementById("inside")?.scrollIntoView());
    window.addEventListener("hashchange", onHash);
    window.addEventListener(SHOWCASE_EVENT, onEvent);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener(SHOWCASE_EVENT, onEvent);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  // Keep the selected tab visible without moving the page
  useEffect(() => {
    const list = track.current;
    const tab = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (list && tab) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2 });
  }, [active]);

  const step = (by: number) => setActive(showcase[(index + by + showcase.length) % showcase.length].id);

  function onKeyDown(event: KeyboardEvent) {
    const next = {
      ArrowRight: (index + 1) % showcase.length,
      ArrowLeft: (index - 1 + showcase.length) % showcase.length,
      Home: 0,
      End: showcase.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(showcase[next].id);
    track.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus({ preventScroll: true });
  }

  return (
    <section id="inside" data-anchor aria-labelledby="inside-title" className="relative isolate">
      <Backdrop tone="tint" />
      {showcase.map((s) => <span key={s.id} id={`inside-${s.id}`} data-anchor className="absolute top-0" />)}
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="inside-title" eyebrow="Product tour" title="Walk through the screens before you commit."
          lead="Choose a screen to see how a sale is rung up, how stock is followed, how payments are matched and how branches compare." />

        <div className="mt-12 overflow-hidden rounded-panel border border-white bg-white shadow-card">
          <div className="flex border-b border-slate-100">
            <button type="button" aria-label="Previous screen" className={cn(arrow, "border-r border-slate-100")} onClick={() => step(-1)}><ChevronLeft className="size-4" aria-hidden /></button>
            <div ref={track} role="tablist" aria-label="Product screens" onKeyDown={onKeyDown} className="scrollbar-none relative flex flex-1 overflow-x-auto">
              {showcase.map(({ id, label, icon: TabIcon }) => {
                const selected = id === active;
                return (
                  <button key={id} type="button" role="tab" id={`showcase-tab-${id}`} aria-selected={selected} aria-controls="showcase-panel" tabIndex={selected ? 0 : -1} onClick={() => setActive(id)}
                    className={cn("relative flex h-16 min-w-44 flex-1 shrink-0 items-center gap-3 border-r border-slate-100 px-4 text-[0.8125rem] font-semibold whitespace-nowrap transition focus-visible:-outline-offset-2", selected ? "bg-sky-50 text-ink" : "text-slate-600 hover:bg-sky-50/60 hover:text-ink")}>
                    <span className={cn("grid size-9 place-items-center rounded-lg", selected ? "bg-brand-950 text-white" : "border border-sky-100 bg-sky-50 text-sky-700")}><TabIcon className="size-4" aria-hidden /></span>
                    {label}
                    {selected && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-sky-400 via-accent to-brand-700" />}
                  </button>
                );
              })}
            </div>
            <button type="button" aria-label="Next screen" className={arrow} onClick={() => step(1)}><ChevronRight className="size-4" aria-hidden /></button>
          </div>

          <div id="showcase-panel" role="tabpanel" aria-labelledby={`showcase-tab-${active}`} tabIndex={0}>
            <div key={active} className="grid animate-swap items-center lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
              <div className="p-5 sm:p-9 lg:border-r lg:border-slate-100">
                <p className="flex items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.14em] text-sky-800 uppercase">
                  <span className="grid size-10 place-items-center rounded-lg bg-brand-950 text-white"><Icon className="size-5" aria-hidden /></span>
                  {current.label}
                </p>
                <h3 className="mt-5 text-2xl leading-tight font-semibold sm:text-[1.75rem]">{current.title}</h3>
                <p className="mt-3 text-sm leading-7">{current.text}</p>
                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                  {current.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-[0.8125rem] font-semibold text-ink">
                      <CircleCheck className="size-4 text-sky-600" aria-hidden />{p}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <TrialLink className={buttonClass("navy")}>Try for free</TrialLink>
                  <Link href="/#tools" className="inline-flex items-center gap-2 py-1 text-[0.8125rem] font-semibold text-ink hover:text-brand-700">
                    Planned connections <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
              <div className="p-3 sm:p-6">
                <ProductScreen id={current.screen} framed />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
