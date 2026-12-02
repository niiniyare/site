"use client";

import { useRef, useSyncExternalStore, type KeyboardEvent } from "react";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import {
  THEME_KEY, applyTheme, isThemeMode, readStoredMode, storeMode,
  type ResolvedTheme, type ThemeMode,
} from "@/lib/theme";
import { cn } from "@/lib/cn";

/*
 * One tiny store shared by every toggle on the page (header, mobile menu,
 * footer). <html data-theme-mode / data-theme> is the source of truth: the
 * head script sets it before paint, and this store only reads and updates it.
 */
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
let started = false;

function start() {
  if (started) return;
  started = true;
  // The OS setting may have changed between the head script and hydration
  if (currentMode() === "system") applyTheme("system");
  // System mode follows the OS live, while the page is open
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (currentMode() === "system") {
      applyTheme("system");
      emit();
    }
  });
  // Another tab changed the choice
  window.addEventListener("storage", (e) => {
    if (e.key !== THEME_KEY && e.key !== null) return;
    applyTheme(readStoredMode());
    emit();
  });
}

function currentMode(): ThemeMode {
  const mode = document.documentElement.getAttribute("data-theme-mode");
  return isThemeMode(mode) ? mode : "system";
}

function subscribe(listener: () => void) {
  start();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const snapshot = () => `${currentMode()}:${document.documentElement.getAttribute("data-theme") ?? "light"}`;
const serverSnapshot = () => "system:light";

export function setThemeMode(mode: ThemeMode) {
  storeMode(mode);
  applyTheme(mode);
  emit();
}

const options: { mode: ThemeMode; label: string; icon: LucideIcon }[] = [
  { mode: "light", label: "Light", icon: Sun },
  { mode: "dark", label: "Dark", icon: Moon },
  { mode: "system", label: "System", icon: Monitor },
];

const tones = {
  default: {
    group: "border-line bg-surface-2",
    on: "bg-surface text-ink shadow-card ring-1 ring-line",
    off: "text-muted hover:text-ink",
  },
  inverse: {
    group: "border-inverse-line bg-white/5",
    on: "bg-white/15 text-inverse-text",
    off: "text-inverse-muted hover:text-inverse-text",
  },
} as const;

/**
 * Light / Dark / System as an accessible radio group: arrow keys move and
 * select, one tab stop, and the System option names the theme it resolves to
 * ("System, currently dark"). `compact` is the icon-only desktop header form.
 */
export function ThemeToggle({ compact, tone = "default", className }: {
  compact?: boolean;
  tone?: keyof typeof tones;
  className?: string;
}) {
  const [mode, resolved] = useSyncExternalStore(subscribe, snapshot, serverSnapshot).split(":") as [ThemeMode, ResolvedTheme];
  const group = useRef<HTMLDivElement>(null);
  const style = tones[tone];

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const at = options.findIndex((o) => o.mode === mode);
    const next = options[(at + step + options.length) % options.length];
    setThemeMode(next.mode);
    group.current?.querySelector<HTMLElement>(`[data-mode="${next.mode}"]`)?.focus();
  }

  return (
    <div ref={group} role="radiogroup" aria-label="Colour theme" onKeyDown={onKeyDown}
      className={cn("inline-flex shrink-0 gap-0.5 rounded-full border p-0.5", style.group, className)}>
      {options.map(({ mode: m, label, icon: Icon }) => {
        const checked = m === mode;
        const name = m === "system" ? `System, currently ${resolved}` : label;
        return (
          <button key={m} type="button" role="radio" data-mode={m} aria-checked={checked} tabIndex={checked ? 0 : -1}
            aria-label={compact ? name : undefined} title={compact ? name : undefined}
            onClick={() => setThemeMode(m)}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-colors",
              compact ? "size-8" : "min-h-11 min-w-11 flex-1 px-3",
              checked ? style.on : style.off,
            )}>
            <Icon className="size-4 shrink-0" aria-hidden />
            {!compact && (
              <span>
                {label}
                {m === "system" && <span className="sr-only">, currently {resolved}</span>}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
