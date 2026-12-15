"use client";

import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { Shell } from "./primitives";

const products = [
  { name: "Maize flour 2kg", price: 190 },
  { name: "Cooking oil 1L", price: 320 },
  { name: "Sugar 1kg", price: 170 },
  { name: "Milk 500ml", price: 65 },
  { name: "Rice 5kg", price: 890 },
  { name: "Bar soap", price: 140 },
  { name: "Tea leaves 250g", price: 155 },
  { name: "Salt 1kg", price: 40 },
  { name: "Bread 400g", price: 70 },
];

const methods = ["Cash", "Mobile money", "Credit"];

/**
 * 44px, not 24px: `.screen` renders this layout at a fixed logical size and
 * scales it down with a transform, so a control's on-screen size is its logical
 * size times that scale (as low as ~0.56 in the product tour's column). 44px
 * survives that and still clears the 24px WCAG 2.2 target-size minimum, which a
 * 24px logical control does not — it lands at ~15px and is genuinely hard to tap.
 */
const stepper = "grid size-11 shrink-0 place-items-center rounded-md bg-screen hover:bg-screen-line";

/** A working counter demo. Nothing is sent or stored. */
export function PosScreen() {
  const [cart, setCart] = useState<Record<string, number>>({ "Maize flour 2kg": 2, "Milk 500ml": 3 });
  const [method, setMethod] = useState(methods[0]);
  const [message, setMessage] = useState("");

  const lines = products.filter((p) => cart[p.name]);
  const total = lines.reduce((sum, p) => sum + p.price * cart[p.name], 0);

  function change(name: string, by: number) {
    setMessage("");
    setCart((c) => {
      const next = { ...c, [name]: Math.max(0, (c[name] ?? 0) + by) };
      if (!next[name]) delete next[name];
      return next;
    });
  }

  return (
    <Shell compact active="Point of sale" title="Counter" subtitle="Demo till · nothing is saved">
      <div data-focus className="flex min-h-0 flex-1 flex-col gap-3 sm:flex-row">
        <div className="grid grid-cols-3 content-start gap-2 sm:flex-[1.5]">
          {products.map((p, i) => (
            <button
              key={p.name}
              type="button"
              onClick={() => change(p.name, 1)}
              aria-label={`Add ${p.name}, KSh ${p.price}`}
              className={cn(
                "rounded-xl border border-screen-line bg-screen-panel p-2.5 text-left transition hover:border-accent hover:shadow-card active:scale-95",
                i > 5 && "hidden sm:block",
              )}
            >
              <span className="mb-2 hidden h-14 place-items-center rounded-lg bg-accent-soft text-lg font-semibold text-accent-text sm:grid">
                {p.name.slice(0, 2)}
              </span>
              <span className="block truncate text-[11px] font-semibold text-screen-ink max-md:text-[13px]">{p.name}</span>
              <span className="block text-xs font-semibold text-accent-text">KSh {p.price}</span>
            </button>
          ))}
        </div>
        <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-screen-line bg-screen-panel p-3">
          <p className="text-xs font-bold text-screen-ink">Current sale</p>
          <ul className="mt-1.5 min-h-0 flex-1 overflow-y-auto">
            {!lines.length && <li className="py-4 text-center text-xs">Tap a product to add it.</li>}
            {lines.map((p) => (
              <li key={p.name} className="flex items-center gap-1.5 border-b border-screen-line py-1.5 text-[11px] max-md:text-[13px]">
                <span className="min-w-0 flex-1 truncate font-semibold text-screen-ink">{p.name}</span>
                <button type="button" onClick={() => change(p.name, -1)} aria-label={`Remove one ${p.name}`} className={stepper}>
                  <Minus className="size-4" />
                </button>
                <span className="w-4 text-center font-bold">{cart[p.name]}</span>
                <button type="button" onClick={() => change(p.name, 1)} aria-label={`Add one ${p.name}`} className={stepper}>
                  <Plus className="size-4" />
                </button>
                <span className="w-12 text-right font-bold text-screen-ink">{p.price * cart[p.name]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-semibold">Total</span>
            <span className="text-xl font-semibold text-screen-ink">KSh {total.toLocaleString("en-KE")}</span>
          </div>
          <div className="mt-2 flex gap-1.5" role="group" aria-label="Payment method">
            {methods.map((m) => (
              <button key={m} type="button" aria-pressed={m === method} onClick={() => setMethod(m)}
                className={cn("h-11 flex-1 rounded-lg border px-1 text-[10px] font-bold max-md:text-[12px]",
                  m === method ? "border-accent bg-accent-soft text-accent-text" : "border-screen-line")}>
                {m}
              </button>
            ))}
          </div>
          <div className="mt-2 flex gap-1.5">
            <button type="button" disabled={!total} aria-label="Clear sale" onClick={() => { setCart({}); setMessage(""); }}
              className="grid size-11 shrink-0 place-items-center rounded-lg border border-screen-line disabled:opacity-40">
              <Trash2 className="size-4" />
            </button>
            <button type="button" disabled={!total}
              onClick={() => { setMessage(`Demo sale of KSh ${total.toLocaleString("en-KE")} (${method.toLowerCase()}) completed.`); setCart({}); }}
              className="h-11 flex-1 rounded-lg bg-accent text-xs font-bold text-on-accent hover:bg-accent-hover disabled:opacity-40">
              Complete demo sale
            </button>
          </div>
          <p role="status" className={cn("text-[11px] font-semibold text-ok max-md:text-[13px]", message && "mt-1.5")}>{message}</p>
        </div>
      </div>
    </Shell>
  );
}
