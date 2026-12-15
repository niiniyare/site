"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Expand, X } from "lucide-react";

/**
 * The phone affordance for a cropped screen: a control that opens the whole
 * screen in the platform's own <dialog>, which gives the modal behaviour
 * (focus trap, inert background, Escape) for free rather than rebuilt by hand.
 *
 * Only rendered below `md`, where ProductScreen shows a crop. On larger
 * screens the whole thing is visible already and there is nothing to open.
 */
export function ScreenDialog({ title, children }: { title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  // showModal() is what makes it a real modal; the `open` attribute alone does not
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <div className="md:hidden">
      <button ref={opener} type="button" onClick={() => setOpen(true)}
        className="flex min-h-11 w-full items-center justify-center gap-2 border-t border-line bg-surface text-[0.8125rem] font-semibold text-accent-text">
        <Expand className="size-4" aria-hidden />
        Tap to see the full screen
      </button>

      <dialog ref={dialog}
        // Escape fires `cancel`, and the backdrop fires `close`; both have to
        // put the component's own state back or the dialog cannot reopen.
        onCancel={() => setOpen(false)}
        onClose={() => { setOpen(false); opener.current?.focus(); }}
        aria-label={`${title}, full screen`}
        className="m-0 max-h-dvh min-h-dvh w-dvw max-w-dvw border-0 bg-bg p-0 text-ink">
        {open && (
          <div className="flex h-dvh flex-col">
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-2">
              <p className="min-w-0 truncate text-sm font-semibold text-ink">{title}</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close"
                className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-accent-soft">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            {/* Scrollable and pinch-zoomable: the full screen is drawn far wider
                than a phone, so it is given room rather than squeezed again. */}
            <div className="min-h-0 flex-1 touch-pinch-zoom overflow-auto overscroll-contain p-3">
              <div className="w-[48rem] max-w-none">{children}</div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
