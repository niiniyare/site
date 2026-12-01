"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CircleHelp } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Backdrop } from "@/components/ui/Backdrop";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { faqShortcuts, questions } from "@/content/faq";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { Contact } from "./Contact";

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(questions[0].id);

  function jump(id: string) {
    setOpenId(id);
    requestAnimationFrame(() => scrollToId(`faq-${id}`));
  }

  return (
    <section id="faq" data-anchor aria-labelledby="faq-title" className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="faq-title" eyebrow="Good to know" title="Questions owners ask before they switch." lead="Short answers about setup, selling, payments and who can see what.">
          <Link href="/faq" className="group mt-5 inline-flex items-center gap-2 py-1 text-sm font-semibold text-brand-950 hover:text-brand-700">
            Read every answer
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </SectionHeading>
        <div className="mt-12 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]">
          <div className="relative overflow-hidden rounded-card bg-white/95 p-6 shadow-card lg:sticky lg:top-20">
            <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-sky-400 via-accent to-brand-700" />
            <span className="grid size-11 place-items-center rounded-lg border border-sky-100 bg-sky-50 text-sky-700"><CircleHelp className="size-5" aria-hidden /></span>
            <h3 className="mt-5 text-2xl font-semibold">Still deciding?</h3>
            <p className="mt-3 text-sm leading-7">Start with the topic closest to your shop, or ask the team about devices, staff and payments.</p>
            <div className="mt-5 space-y-2">
              {faqShortcuts.map((s) => (
                <button key={s.id} type="button" onClick={() => jump(s.id)} className="flex min-h-11 w-full items-center rounded border border-sky-100 bg-sky-50/70 px-4 text-left text-[0.8125rem] font-semibold text-ink transition hover:border-sky-400">
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <Accordion items={questions} openId={openId} onToggle={(id) => setOpenId((o) => (o === id ? null : id))} />
        </div>
        <div className="mt-16">
          <Contact />
        </div>
      </div>
    </section>
  );
}
