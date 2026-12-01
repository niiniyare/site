"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { TrialLink } from "@/components/ui/ActionLinks";
import { announcement } from "@/content/home";

const KEY = "announcement-dismissed";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) setVisible(false);
    } catch {
      // Storage can be blocked; the bar then simply shows
    }
  }, []);

  if (!visible) return null;
  return (
    <aside aria-label="Announcement" className="on-dark relative flex min-h-12 items-center bg-ink py-2 pr-12 pl-2 text-xs font-semibold text-white sm:justify-center sm:px-12 sm:text-center">
      <p>
        {announcement}{" "}
        <TrialLink className="ml-1 inline-block underline decoration-white/60 underline-offset-4 hover:text-sky-200">Get started</TrialLink>
      </p>
      <button type="button" aria-label="Dismiss announcement" className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center rounded hover:bg-white/10"
        onClick={() => {
          setVisible(false);
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {}
        }}>
        <X className="size-4" aria-hidden />
      </button>
    </aside>
  );
}
