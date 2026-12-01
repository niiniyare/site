"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Search, X } from "lucide-react";
import { NavAnchor } from "@/components/ui/NavAnchor";
import { search } from "@/content/search";

export function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const router = useRouter();
  const results = search(query);

  useEffect(() => input.current?.focus({ preventScroll: true }), []);

  // Arrow keys move between the field and the results
  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const links = [...(list.current?.querySelectorAll("a") ?? [])];
    const stops: HTMLElement[] = [input.current!, ...links];
    const at = stops.indexOf(document.activeElement as HTMLElement);
    stops[Math.max(0, Math.min(stops.length - 1, at + (event.key === "ArrowDown" ? 1 : -1)))].focus();
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-3 py-4" onKeyDown={onKeyDown}>
      <form role="search" className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25"
        onSubmit={(e) => {
          e.preventDefault();
          if (!query.trim() || !results[0]) return;
          onClose();
          router.push(results[0].href);
        }}>
        <Search className="size-4 shrink-0 text-slate-500" aria-hidden />
        <input ref={input} type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search this site"
          placeholder="Search screens, pages and questions" autoComplete="off"
          className="h-11 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-slate-500 [&::-webkit-search-cancel-button]:hidden" />
        <button type="button" aria-label="Close search" onClick={onClose} className="grid size-8 place-items-center rounded hover:bg-slate-100">
          <X className="size-4" aria-hidden />
        </button>
      </form>
      <p className="sr-only" role="status">{query ? `${results.length} results` : "Suggested pages"}</p>
      <ul ref={list} className="mt-2 max-h-[min(26rem,60dvh)] overflow-y-auto">
        {results.map((r) => (
          <li key={r.href} className="border-b border-slate-100 last:border-0">
            <NavAnchor href={r.href} onClick={onClose} className="flex items-center gap-3 rounded-md px-2 py-2.5 hover:bg-slate-50 focus-visible:-outline-offset-2">
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate text-[0.8125rem] font-semibold text-ink">{r.title}</span>
                  <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[0.625rem] font-semibold tracking-wider text-slate-600 uppercase">{r.tag}</span>
                </span>
                <span className="block truncate text-xs text-slate-500">{r.description}</span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-slate-400" aria-hidden />
            </NavAnchor>
          </li>
        ))}
      </ul>
      {!results.length && (
        <p className="px-2 py-6 text-center text-sm">
          Nothing matches “{query}”.{" "}
          <NavAnchor href="/contact?topic=sales" onClick={onClose} className="font-semibold text-brand-700 underline">Ask the team</NavAnchor>
        </p>
      )}
    </div>
  );
}
