"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { ProductScreen } from "@/components/screens/ProductScreen";
import { showcase } from "@/content/home";

const control = "grid size-10 place-items-center rounded border border-white/30 text-white transition hover:bg-white/15";

/** Play button over the hero screen. Opens a slideshow of the product screens. */
export function TourPlayer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const slide = showcase[index];
  const go = (by: number) => setIndex((i) => (i + by + showcase.length) % showcase.length);

  useEffect(() => {
    if (!open || !playing) return;
    const timer = setTimeout(() => go(1), 4500);
    return () => clearTimeout(timer);
  }, [open, playing, index]);

  function start() {
    setIndex(0);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setOpen(true);
    dialog.current?.showModal();
  }

  return (
    <>
      <button type="button" onClick={start} aria-label="Play the product tour" aria-haspopup="dialog"
        className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full border border-white/45 bg-brand-700/95 text-white shadow-frame transition hover:scale-105 hover:bg-brand-800 sm:size-[4.25rem]">
        <Play className="size-6 translate-x-0.5 fill-current" aria-hidden />
      </button>
      <dialog ref={dialog} aria-label="Product tour" onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="on-dark m-auto w-[min(64rem,calc(100%-1rem))] rounded-panel bg-ink p-3 text-white backdrop:bg-ink/75 sm:p-5">
        {open && (
          <>
            <div className="flex items-center justify-between gap-4 pb-3">
              <p className="text-sm font-semibold" aria-live={playing ? "off" : "polite"}>
                {slide.label} <span className="font-normal text-slate-300">· {index + 1} of {showcase.length}</span>
              </p>
              <button type="button" className={control} aria-label="Close tour" onClick={() => dialog.current?.close()}><X className="size-4" aria-hidden /></button>
            </div>
            <div key={slide.id} className="animate-swap" onPointerDown={() => setPlaying(false)}>
              <ProductScreen id={slide.screen} />
            </div>
            <div className="flex flex-col items-center gap-3 pt-4 sm:flex-row sm:justify-between">
              <p className="text-center text-sm text-slate-300 sm:text-left">{slide.title}. Sample data.</p>
              <div className="flex gap-2">
                <button type="button" className={control} aria-label="Previous slide" onClick={() => { setPlaying(false); go(-1); }}><ChevronLeft className="size-4" aria-hidden /></button>
                <button type="button" className={control} aria-label={playing ? "Pause tour" : "Resume tour"} onClick={() => setPlaying((p) => !p)}>
                  {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
                </button>
                <button type="button" className={control} aria-label="Next slide" onClick={() => { setPlaying(false); go(1); }}><ChevronRight className="size-4" aria-hidden /></button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
