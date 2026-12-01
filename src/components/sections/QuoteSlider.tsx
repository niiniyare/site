"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { setupQuotes } from "@/content/home";

const control = "grid size-9 place-items-center rounded border border-sky-100 bg-white text-ink transition hover:border-brand-700 hover:text-brand-700";

export function QuoteSlider() {
  const [index, setIndex] = useState(0);
  const current = setupQuotes[index];
  const go = (by: number) => setIndex((i) => (i + by + setupQuotes.length) % setupQuotes.length);

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Sample setup quotes" className="mt-7 flex flex-1 flex-col">
      <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-sky-800 uppercase">In an owner&apos;s words · sample</p>
      <figure key={index} aria-live="polite" className="mt-3 flex flex-1 animate-swap flex-col">
        <blockquote className="text-xl leading-8 font-semibold text-ink sm:text-2xl sm:leading-9">“{current.quote}”</blockquote>
        <figcaption className="mt-auto flex min-h-24 items-end pt-5">
          <span className="w-full border-t border-sky-100 pt-5 pr-24">
            <span className="block text-sm font-semibold text-ink">{current.who}</span>
            <span className="block text-xs">{current.role}</span>
          </span>
        </figcaption>
      </figure>
      <div className="relative z-10 -mt-10 flex justify-end gap-2">
        <button type="button" className={control} aria-label="Previous quote" onClick={() => go(-1)}><ChevronLeft className="size-4" aria-hidden /></button>
        <button type="button" className={control} aria-label="Next quote" onClick={() => go(1)}><ChevronRight className="size-4" aria-hidden /></button>
      </div>
    </div>
  );
}
