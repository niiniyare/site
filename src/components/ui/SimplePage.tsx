import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ContactLink } from "./ActionLinks";
import { Backdrop } from "./Backdrop";
import { buttonClass } from "./Button";
import { Eyebrow, container, headingClass } from "./SectionHeading";

export function SimplePage({ eyebrow, title, summary, note, children }: {
  eyebrow: string; title: string; summary: string; note?: string; children?: ReactNode;
}) {
  return (
    <div className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, "flex flex-col items-center py-20 text-center lg:py-28")}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className={cn(headingClass, "mt-4 max-w-2xl")}>{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:text-[1.0625rem]">{summary}</p>
        {note && <p className="mt-6 max-w-xl rounded-card border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-900">{note}</p>}
        {children}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonClass("navy")}>Back to home</Link>
          <ContactLink topic="sales" className={buttonClass("outline")}>Contact sales</ContactLink>
        </div>
      </div>
    </div>
  );
}
