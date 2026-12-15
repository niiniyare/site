import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * The one container used by the header, every section and the footer, so the
 * three always line up. The padding is never dropped: `max-w-7xl` is exactly
 * 80rem, so resetting it to zero at `xl` took the gutter away completely at a
 * 1280px viewport and put the logo, headings, cards and buttons on the screen
 * edge. The width cap alone does the limiting now, and the gutter always
 * stays: 20px on phones, 24px from `sm`, 40px from `lg`.
 */
export const container = "mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-10";
/**
 * Section padding. Cut from 80/96/112px: the home page ran to ~25,800px at
 * 390px, and on a phone this padding alone accounted for a screenful of
 * scrolling between every section. About a quarter less on phones, a seventh
 * less from `sm`.
 */
export const sectionSpacing = "py-12 sm:py-16 lg:py-20";

/** A short italic tagline-style accent line, not the old dot+uppercase eyebrow. */
export function Eyebrow({ children, light, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={cn("text-sm font-semibold italic", light ? "text-inverse-accent" : "text-accent-text", className)}>
      {children}
    </p>
  );
}

export const headingClass =
  "text-[2rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.5rem] sm:leading-[1.06] lg:text-[3rem] lg:leading-[1.02]";

/**
 * A single stacked block — eyebrow, large heading, then a narrower lead
 * paragraph directly beneath it — read top to bottom at every width. Not the
 * previous heading-left/lead-right split that ran identically on every
 * section regardless of content.
 */
export function SectionHeading({ eyebrow, title, lead, id, children }: {
  eyebrow: string; title: string; lead: string; id: string; children?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className={cn(headingClass, "mt-3")}>{title}</h2>
      <p className="mt-5 max-w-xl text-base leading-[1.7] text-body sm:text-[1.0625rem]">{lead}</p>
      {children}
    </div>
  );
}
