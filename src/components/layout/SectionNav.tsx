"use client";

import { useEffect, useRef, useState } from "react";
import { sectionNav } from "@/content/navigation";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink, TrialLink } from "@/components/ui/ActionLinks";
import { container } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/** In-page menu that sticks to the top, marks the section being read and shows reading progress. */
export function SectionNav() {
  const [state, setState] = useState({ active: "overview", stuck: false, progress: 0 });
  const nav = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // A scroll can land after the menu has left the page but before cleanup runs
      if (!nav.current) return;
      const box = nav.current.getBoundingClientRect();
      const line = box.bottom + 40;
      let active = "overview";
      for (const { id } of sectionNav) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) active = id;
      }
      const room = document.documentElement.scrollHeight - window.innerHeight;
      setState({ active, stuck: box.top <= 0, progress: room > 0 ? Math.min(1, window.scrollY / room) : 0 });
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

  useEffect(() => {
    const list = track.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (list && link) list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2 });
  }, [state.active]);

  return (
    <nav ref={nav} data-subnav aria-label="On this page" className={cn("sticky top-0 z-30 h-(--subnav-h) border-b border-slate-200 bg-white/95 backdrop-blur", state.stuck && "shadow-card")}>
      {state.stuck && <span aria-hidden className="absolute top-0 left-0 h-0.5 w-full origin-left bg-linear-to-r from-sky-400 via-accent to-brand-950" style={{ transform: `scaleX(${state.progress})` }} />}
      <div className={cn(container, "flex h-full items-center gap-4")}>
        {state.stuck && (
          <a href="#main" className="hidden shrink-0 items-center gap-2 pr-2 text-[0.8125rem] font-semibold text-ink xl:flex">
            <span aria-hidden className="size-2 rounded-full bg-brand-700" />{site.name}
          </a>
        )}
        <ul ref={track} className="scrollbar-none relative flex h-full min-w-0 flex-1 overflow-x-auto">
          {sectionNav.map(({ id, label }) => {
            const on = state.active === id;
            return (
              <li key={id} className="shrink-0">
                <a href={`#${id}`} aria-current={on ? "true" : undefined}
                  className={cn("relative inline-flex h-full items-center px-3 text-[0.8125rem] transition-colors focus-visible:-outline-offset-2 lg:px-4", on ? "font-semibold text-ink" : "text-slate-600 hover:text-brand-700")}>
                  {label}
                  {on && <span aria-hidden className="absolute inset-x-3 bottom-0 h-0.5 bg-linear-to-r from-sky-400 via-accent to-brand-700 lg:inset-x-4" />}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <ContactLink topic="sales" className="py-2 text-[0.8125rem] text-slate-700 hover:text-brand-700">Contact sales</ContactLink>
          <TrialLink className={buttonClass("navy", "sm")}>Try for free</TrialLink>
        </div>
      </div>
    </nav>
  );
}
