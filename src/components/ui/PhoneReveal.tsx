"use client";

import { useState, type ReactNode } from "react";

/**
 * Shows the first few items of a long list on phones, with a button for the
 * rest. Wider screens always show everything.
 *
 * It wraps the list rather than being part of it so that the list itself stays
 * a server component: making a grid of ten industries a client component would
 * ship the whole content file to the browser for the sake of a toggle. Nothing
 * is removed from the markup either — the extra items are hidden in CSS (see
 * `[data-phone-reveal]` in globals.css), so every link is still crawlable and
 * still reachable with JavaScript off.
 */
export function PhoneReveal({ limit, label, children }: {
  /** How many items stay visible on phones before the button. */
  limit: number;
  /** The button's text, e.g. "Show all 10 industries". */
  label: string;
  children: ReactNode;
}) {
  const [all, setAll] = useState(false);
  return (
    <div data-phone-reveal={limit} {...(all && { "data-all": "" })}>
      {children}
      {!all && (
        <button type="button" onClick={() => setAll(true)}
          className="mt-5 min-h-11 w-full rounded-full border border-line-strong bg-surface px-5 text-[0.8125rem] font-semibold text-ink hover:border-accent hover:text-accent-text sm:hidden">
          {label}
        </button>
      )}
    </div>
  );
}
