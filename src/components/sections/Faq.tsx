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
        <SectionHeading id="faq-title" eyebrow="Good to know" title="Questions people ask before they switch." lead="Short answers about industries, data ownership, integrations and access.">
          <Link href="/faq" className="group mt-5 inline-flex items-center gap-2 py-1 text-sm font-semibold text-ink hover:text-accent-text">
            Read every answer
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </SectionHeading>
        <div className="mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:mt-12">
          <div className="relative hidden overflow-hidden rounded-card bg-surface p-6 shadow-card sm:block lg:sticky lg:top-24">
            <span className="grid size-11 place-items-center rounded-full border border-accent-line bg-accent-soft text-accent-text"><CircleHelp className="size-5" aria-hidden /></span>
            <h3 className="mt-5 text-2xl font-semibold text-ink">Still deciding?</h3>
            <p className="mt-3 text-sm leading-7 text-body">Start with the topic closest to the business, or ask the team directly.</p>
            <div className="mt-5 space-y-2">
              {faqShortcuts.map((s) => (
                <button key={s.id} type="button" onClick={() => jump(s.id)} className="flex min-h-11 w-full items-center rounded-full border border-line bg-accent-soft/60 px-4 text-left text-[0.8125rem] font-semibold text-ink transition hover:border-accent/40">
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <Accordion items={questions} openId={openId} onToggle={(id) => setOpenId((o) => (o === id ? null : id))} />
        </div>
      </div>
    </section>
  );
}
