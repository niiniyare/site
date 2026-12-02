import type { ConnectionStatus } from "@/content/status";
import { cn } from "@/lib/cn";

/*
 * Maturity labels. Colour is never the only signal: the chip always shows
 * the words, and the dot carries the words for screen readers.
 */

const tone: Record<ConnectionStatus, { dot: string; chip: string }> = {
  Available: { dot: "bg-ok", chip: "border-ok/40 bg-ok/10 text-ok" },
  "In development": { dot: "bg-accent", chip: "border-accent-line bg-accent-soft text-accent-text" },
  Planned: { dot: "border-2 border-muted bg-transparent", chip: "border-line-strong bg-surface-2 text-body" },
  "By design": { dot: "bg-ink", chip: "border-line bg-surface text-ink" },
};

export function StatusChip({ status, className }: { status: ConnectionStatus; className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", tone[status].chip, className)}>
      <span aria-hidden className={cn("size-1.5 rounded-full", tone[status].dot)} />
      {status}
    </span>
  );
}

/** Small dot for menus; the status is read out as text. */
export function StatusDot({ status, className }: { status: ConnectionStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center", className)} title={status}>
      <span aria-hidden className={cn("size-2 rounded-full", tone[status].dot)} />
      <span className="sr-only">, {status}</span>
    </span>
  );
}
