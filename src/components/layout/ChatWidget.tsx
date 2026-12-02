"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, ExternalLink, Headset, Mail, MessageCircle, Phone, X } from "lucide-react";
import { NavAnchor } from "@/components/ui/NavAnchor";
import { site, whatsappHref } from "@/config/site";
import { cn } from "@/lib/cn";

const row = "flex items-center gap-3 rounded-card border border-line bg-surface p-3 transition hover:border-accent/30 hover:shadow-card";
const tile = "grid size-9 shrink-0 place-items-center rounded-lg";

/** Floating contact button. It lists ways to reach the team; it is not a live chat. */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onPointer = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("pointerdown", onPointer);
    return () => window.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const phone = site.phone;
  const contacts = [
    {
      label: "WhatsApp", detail: site.whatsapp ? `+${site.whatsapp}` : "Choose who to send it to",
      href: whatsappHref(`Hello, I have a question about ${site.name}.`), external: true, icon: MessageCircle, colour: "bg-ok/15 text-ok",
    },
    {
      label: phone ? "Call us" : "Ask for a call", detail: phone ?? "No phone number is set yet",
      href: phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "/contact?topic=sales", external: false, icon: Phone, colour: "bg-accent text-on-accent",
    },
    {
      label: "Email", detail: site.isPlaceholderEmail ? `${site.email} (sample)` : site.email,
      href: `mailto:${site.email}`, external: false, icon: Mail, colour: "border border-accent/15 bg-accent/8 text-accent-text",
    },
  ];

  return (
    <div ref={root} data-chat className="fixed right-3 bottom-3 z-30 sm:right-5 sm:bottom-5" onKeyDown={(e) => e.key === "Escape" && open && close()}>
      {open && (
        <div id="chat-panel" role="dialog" aria-label="Talk to us" className="absolute right-0 bottom-14 w-[min(20rem,calc(100vw-1.5rem))] animate-drop overflow-hidden rounded-panel border border-line bg-surface-2 shadow-frame">
          <div className="on-dark flex items-center gap-3 bg-inverse-band p-3.5 text-white">
            <span className="grid size-10 place-items-center rounded-lg bg-white/15"><Headset className="size-5" aria-hidden /></span>
            <p className="flex-1 text-sm font-semibold">{site.name} help desk<span className="block text-xs font-normal text-white/70">Reach the team directly</span></p>
            <button ref={closeButton} type="button" aria-label="Close" onClick={close} className="grid size-8 place-items-center rounded bg-white/10 hover:bg-white/20"><X className="size-4" aria-hidden /></button>
          </div>
          <div className="max-h-[55dvh] overflow-y-auto p-3">
            <p className="text-xs leading-5">Questions about pricing, the counter, stock or setup? Pick how to reach us.</p>
            <ul className="mt-3 space-y-2">
              {contacts.map(({ label, detail, href, external, icon: Icon, colour }) => (
                <li key={label}>
                  <NavAnchor href={href} className={row} onClick={() => setOpen(false)} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
                    <span className={cn(tile, colour)}><Icon className="size-4" aria-hidden /></span>
                    <span className="min-w-0 flex-1 text-[0.8125rem] font-semibold text-ink">
                      {label}<span className="block truncate text-xs font-normal text-muted">{detail}</span>
                    </span>
                    <ExternalLink className="size-3.5 text-muted" aria-hidden />
                  </NavAnchor>
                </li>
              ))}
            </ul>
          </div>
          <p className="flex items-center justify-between gap-2 border-t border-line bg-surface px-3.5 py-2.5 text-xs">
            <span className="flex items-center gap-1.5 text-muted"><Clock className="size-3.5" aria-hidden />Sample hours: Mon–Fri, 8–6</span>
            <NavAnchor href="/contact" onClick={() => setOpen(false)} className="inline-flex items-center gap-1 py-1 font-semibold text-accent-text hover:underline">
              Contact page <ArrowRight className="size-3.5" aria-hidden />
            </NavAnchor>
          </p>
        </div>
      )}
      <button ref={toggle} type="button" aria-expanded={open} aria-controls="chat-panel" onClick={() => setOpen((v) => !v)}
        className="on-dark flex items-center gap-2.5 rounded-full border border-white/15 bg-inverse py-1.5 pr-4 pl-1.5 text-[0.8125rem] font-semibold text-white shadow-frame transition hover:-translate-y-0.5">
        <span className="grid size-8 place-items-center rounded-full bg-accent text-on-accent">
          <Headset className="size-4" aria-hidden />
        </span>
        Talk to us
      </button>
    </div>
  );
}
