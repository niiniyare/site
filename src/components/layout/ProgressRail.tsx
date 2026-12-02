"use client";

import { useEffect, useState } from "react";
import { sectionNav } from "@/content/navigation";
import { cn } from "@/lib/cn";

/** Desktop-only side rail: a dot per home-page section, with its label shown on hover/focus. */
export function ProgressRail() {
  const [active, setActive] = useState(sectionNav[0].id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = sectionNav[0].id;
      for (const { id } of sectionNav) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      setActive(current);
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

  return (
    <nav aria-label="On this page" className="fixed top-1/2 right-4 z-20 hidden -translate-y-1/2 lg:block">
      <ul className="flex flex-col items-end gap-3">
        {sectionNav.map(({ id, label }) => {
          const on = id === active;
          return (
            <li key={id} className="group relative flex items-center gap-2">
              <span aria-hidden className="pointer-events-none rounded-full bg-ink px-2.5 py-1 text-[0.6875rem] font-semibold whitespace-nowrap text-bg opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                {label}
              </span>
              <a href={`#${id}`} aria-current={on ? "true" : undefined}
                className={cn("block rounded-full transition-all focus-visible:outline-offset-4", on ? "size-2.5 bg-accent" : "size-2 bg-line-strong hover:bg-muted")}>
                <span className="sr-only">{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
