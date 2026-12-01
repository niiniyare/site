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
      <div className="flex min-h-0 flex-1 flex-col gap-3 sm:flex-row">
        <div className="grid grid-cols-3 content-start gap-2 sm:flex-[1.5]">
          {products.map((p, i) => (
            <button
              key={p.name}
              type="button"
              onClick={() => change(p.name, 1)}
              aria-label={`Add ${p.name}, KSh ${p.price}`}
              className={cn(
                "rounded-xl border border-slate-200 bg-white p-2.5 text-left transition hover:border-brand-500 hover:shadow-card active:scale-95",
                i > 5 && "hidden sm:block",
              )}
            >
              <span className="mb-2 hidden h-14 place-items-center rounded-lg bg-brand-50 text-lg font-semibold text-brand-700 sm:grid">
                {p.name.slice(0, 2)}
              </span>
              <span className="block truncate text-[11px] font-semibold text-slate-800">{p.name}</span>
              <span className="block text-xs font-semibold text-brand-700">KSh {p.price}</span>
            </button>
          ))}
        </div>
        <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-xs font-bold text-slate-900">Current sale</p>
          <ul className="mt-1.5 min-h-0 flex-1 overflow-y-auto">
            {!lines.length && <li className="py-4 text-center text-xs">Tap a product to add it.</li>}
            {lines.map((p) => (
              <li key={p.name} className="flex items-center gap-1.5 border-b border-slate-100 py-1.5 text-[11px]">
                <span className="min-w-0 flex-1 truncate font-semibold text-slate-800">{p.name}</span>
                <button type="button" onClick={() => change(p.name, -1)} aria-label={`Remove one ${p.name}`} className="grid size-6 place-items-center rounded-md bg-slate-100 hover:bg-slate-200">
                  <Minus className="size-3" />
                </button>
                <span className="w-4 text-center font-bold">{cart[p.name]}</span>
                <button type="button" onClick={() => change(p.name, 1)} aria-label={`Add one ${p.name}`} className="grid size-6 place-items-center rounded-md bg-slate-100 hover:bg-slate-200">
                  <Plus className="size-3" />
                </button>
                <span className="w-12 text-right font-bold text-slate-900">{p.price * cart[p.name]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-semibold">Total</span>
            <span className="text-xl font-semibold text-slate-900">KSh {total.toLocaleString("en-KE")}</span>
          </div>
          <div className="mt-2 flex gap-1.5" role="group" aria-label="Payment method">
            {methods.map((m) => (
              <button key={m} type="button" aria-pressed={m === method} onClick={() => setMethod(m)}
                className={cn("flex-1 rounded-lg border px-1 py-1.5 text-[10px] font-bold",
                  m === method ? "border-brand-700 bg-brand-50 text-brand-800" : "border-slate-200")}>
                {m}
              </button>
            ))}
          </div>
          <div className="mt-2 flex gap-1.5">
            <button type="button" disabled={!total} aria-label="Clear sale" onClick={() => { setCart({}); setMessage(""); }}
              className="grid w-10 place-items-center rounded-lg border border-slate-200 disabled:opacity-40">
              <Trash2 className="size-3.5" />
            </button>
            <button type="button" disabled={!total}
              onClick={() => { setMessage(`Demo sale of KSh ${total.toLocaleString("en-KE")} (${method.toLowerCase()}) completed.`); setCart({}); }}
              className="flex-1 rounded-lg bg-brand-700 py-2.5 text-xs font-bold text-white hover:bg-brand-800 disabled:opacity-40">
              Complete demo sale
            </button>
          </div>
          <p role="status" className={cn("text-[11px] font-semibold text-emerald-700", message && "mt-1.5")}>{message}</p>
        </div>
      </div>
    </Shell>
  );
}
