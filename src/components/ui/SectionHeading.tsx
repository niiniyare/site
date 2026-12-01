import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const container = "mx-auto w-full max-w-7xl px-2 sm:px-6 lg:px-10 xl:px-0";
export const sectionSpacing = "py-20 sm:py-24 lg:py-28";

/** A short italic tagline-style accent line, not the old dot+uppercase eyebrow. */
export function Eyebrow({ children, light, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={cn("text-sm font-semibold italic", light ? "text-cyan" : "text-royal", className)}>
      {children}
    </p>
  );
}

export const headingClass =
  "text-[2rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.5rem] sm:leading-[1.06] lg:text-[3rem] lg:leading-[1.02]";

/** Heading on the left and the lead on the right from desktop width; stacked below it. */
export function SectionHeading({ eyebrow, title, lead, id, children }: {
  eyebrow: string; title: string; lead: string; id: string; children?: ReactNode;
}) {
  return (
    <div className="grid items-end gap-x-8 gap-y-5 lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)]">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className={cn(headingClass, "mt-3")}>{title}</h2>
      </div>
      <div className="lg:pl-4">
        <p className="text-base leading-[1.7] text-slate-700 sm:text-[1.0625rem]">{lead}</p>
        {children}
      </div>
    </div>
  );
}
