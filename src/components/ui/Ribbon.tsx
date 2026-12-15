import { cn } from "@/lib/cn";

/** Fixed logo colours (globals.css --ribbon-*), bright enough for both themes. */
const strokes = {
  green: "var(--ribbon-green)",
  orange: "var(--ribbon-orange)",
  red: "var(--ribbon-red)",
  cyan: "var(--ribbon-cyan)",
  royal: "var(--ribbon-royal)",
};

/**
 * The logo's looped ribbon, resolving into a straight line — the site's one
 * recurring motif ("order emerging from complexity"). Pure SVG, no images.
 * `hero` is a large background composition, `divider` a thin horizontal
 * section break, `empty` a compact mark for 404/empty states.
 */
export function Ribbon({ variant, className }: { variant: "hero" | "divider" | "empty"; className?: string }) {
  if (variant === "divider") {
    return (
      <svg viewBox="0 0 400 24" className={cn("w-full", className)} aria-hidden preserveAspectRatio="none">
        <path
          className="animate-ribbon-draw"
          pathLength={1}
          d="M0 12 C40 2 60 22 100 12 S160 2 200 12 S280 22 400 12"
          fill="none"
          stroke={strokes.royal}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === "empty") {
    return (
      <svg viewBox="0 0 220 220" className={cn("size-full", className)} aria-hidden>
        <g fill="none" strokeWidth="10" strokeLinecap="round">
          <path className="animate-ribbon-draw" style={{ animationDelay: "0ms" }} pathLength={1} stroke={strokes.green}
            d="M110 110 C70 90 60 40 100 25 C140 10 170 40 150 75 C135 100 110 110 110 110" />
          <path className="animate-ribbon-draw" style={{ animationDelay: "90ms" }} pathLength={1} stroke={strokes.orange}
            d="M110 110 C100 70 115 35 140 30" />
          <path className="animate-ribbon-draw" style={{ animationDelay: "180ms" }} pathLength={1} stroke={strokes.red}
            d="M110 110 C130 80 170 65 195 85 C215 101 210 130 185 135 C155 141 125 125 110 110" />
          <path className="animate-ribbon-draw" style={{ animationDelay: "270ms" }} pathLength={1} stroke={strokes.cyan}
            d="M110 110 C150 115 190 135 185 165" />
          <path className="animate-ribbon-draw" style={{ animationDelay: "360ms" }} pathLength={1} stroke={strokes.royal}
            d="M110 110 C80 140 40 150 20 185" />
        </g>
      </svg>
    );
  }

  /*
   * The motif read as a mistake before: `slice` cropped this composition to
   * whatever box it was given, so all a visitor saw was a vertical sliver of
   * coloured arcs cut off against the product window. It now uses `meet`, so
   * the whole thing is always visible, and it is drawn for the job it does —
   * tangled at the left, strands sweeping right and passing behind the
   * window, resolving into one straight line that runs off the right edge.
   * The line reaching the edge is what makes the occlusion read as deliberate.
   */
  return (
    <svg viewBox="0 0 1000 520" className={cn("size-full", className)} aria-hidden preserveAspectRatio="xMidYMid meet">
      <g fill="none" strokeWidth="15" strokeLinecap="round">
        <path className="animate-ribbon-draw" style={{ animationDelay: "0ms" }} pathLength={1} stroke={strokes.green}
          d="M170 285 C95 262 72 176 148 138 C218 103 283 149 250 214 C226 260 181 279 170 285" />
        <path className="animate-ribbon-draw" style={{ animationDelay: "120ms" }} pathLength={1} stroke={strokes.orange}
          d="M170 285 C158 208 180 148 224 131" />
        <path className="animate-ribbon-draw" style={{ animationDelay: "240ms" }} pathLength={1} stroke={strokes.red}
          d="M170 285 C208 225 284 198 332 236 C373 266 362 319 316 328 C262 338 202 312 170 285" />
        <path className="animate-ribbon-draw" style={{ animationDelay: "360ms" }} pathLength={1} stroke={strokes.cyan}
          d="M170 285 C248 296 318 330 352 386" />
        {/* The one that resolves: it leaves the tangle, flattens, and exits the frame */}
        <path className="animate-ribbon-draw" style={{ animationDelay: "480ms" }} pathLength={1} stroke={strokes.royal}
          d="M170 285 C360 356 620 404 1000 410" />
      </g>
    </svg>
  );
}
