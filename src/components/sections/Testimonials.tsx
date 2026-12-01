"use client";

import { useState, type CSSProperties } from "react";
import { ArrowRight, Pause, Play, Quote, ShieldCheck, Store, Users } from "lucide-react";
import Link from "next/link";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink, TrialLink } from "@/components/ui/ActionLinks";
import { container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { stories } from "@/content/home";
import { cn } from "@/lib/cn";

type Story = (typeof stories)[number];

function Card({ story }: { story: Story }) {
  return (
    <figure className="flex h-full w-[19rem] flex-col rounded-card border border-white/15 bg-white/[0.07] p-6 transition hover:border-sky-300/50 hover:bg-white/10 sm:w-96">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.6875rem] font-semibold tracking-[0.12em] text-slate-300 uppercase">Sample story</span>
        <span className="rounded border border-white/15 bg-white/8 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-sky-200 uppercase">{story.tag}</span>
      </div>
      <blockquote className="mt-5 mb-6 flex gap-3 text-sm leading-6 text-slate-100">
        <Quote className="mt-0.5 size-4 shrink-0 text-sky-300" aria-hidden />{story.quote}
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3 border-t border-white/15 pt-4">
        <span aria-hidden className="grid size-9 place-items-center rounded-lg bg-linear-to-br from-sky-300 to-indigo-300 text-ink"><Store className="size-4" /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.8125rem] font-semibold text-white">Sample customer</span>
          <span className="block text-xs text-slate-300">{story.type}</span>
        </span>
        <ShieldCheck className="size-4 text-sky-300" aria-hidden />
      </figcaption>
    </figure>
  );
}

/** One looping row. The second copy only fills the loop and is hidden from assistive tech. */
function Row({ items, seconds, reverse }: { items: Story[]; seconds: number; reverse?: boolean }) {
  return (
    <div className="marquee-track" data-reverse={reverse} style={{ "--duration": `${seconds}s` } as CSSProperties}>
      {[false, true].map((copy) => (
        <ul key={String(copy)} aria-hidden={copy || undefined} className={cn("flex gap-5 pr-5", copy && "marquee-copy")}>
          {items.map((story) => <li key={story.type}><Card story={story} /></li>)}
        </ul>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [paused, setPaused] = useState(false);
  const half = Math.ceil(stories.length / 2);

  return (
    <section id="stories" data-anchor aria-labelledby="stories-title" className="on-dark relative isolate overflow-hidden">
      <Backdrop tone="dark" />
      <div className={sectionSpacing}>
        <div className={cn(container, "flex flex-col justify-between gap-7 lg:flex-row lg:items-end")}>
          <div className="max-w-3xl">
            <h2 id="stories-title" className={cn(headingClass, "text-white")}>Made for the way different shops trade.</h2>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-slate-200 sm:text-[1.0625rem]">These cards are placeholders that show where real, approved customer quotes will go.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <TrialLink className={buttonClass("white")}>Try for free <ArrowRight className="size-4" aria-hidden /></TrialLink>
            <ContactLink topic="callback" className={buttonClass("ghostLight")}>Book a call</ContactLink>
            <button type="button" onClick={() => setPaused((p) => !p)} className={buttonClass("ghostLight", "md", "w-11 px-0! motion-reduce:hidden")} aria-label={paused ? "Resume moving stories" : "Pause moving stories"}>
              {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
            </button>
          </div>
        </div>

        <div role="region" aria-label="Sample customer stories" tabIndex={0} data-paused={paused} className="marquee scrollbar-none mt-12 space-y-5 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent)]">
          <Row items={stories.slice(0, half)} seconds={42} />
          <Row items={stories.slice(half)} seconds={46} reverse />
        </div>

        <div className={cn(container, "mt-12")}>
          <div className="flex flex-col justify-between gap-5 rounded-card border border-white/15 bg-white/[0.07] p-5 sm:p-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/10 text-sky-300"><Users className="size-5" aria-hidden /></span>
              <div>
                <h3 className="text-lg font-semibold text-white">Want to see it with your own products?</h3>
                <p className="mt-1 text-sm text-slate-300">Look through the screens first, or ask for a walk-through.</p>
              </div>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Link href="/#inside" className={buttonClass("ghostLight")}>See the screens <ArrowRight className="size-4" aria-hidden /></Link>
              <TrialLink className={buttonClass("sky")}>Try for free <ArrowRight className="size-4" aria-hidden /></TrialLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
