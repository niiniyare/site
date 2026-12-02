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

  return (
    <svg viewBox="0 0 900 420" className={cn("size-full", className)} aria-hidden preserveAspectRatio="xMidYMid slice">
      <g fill="none" strokeWidth="14" strokeLinecap="round">
        <path className="animate-ribbon-draw" style={{ animationDelay: "0ms" }} pathLength={1} stroke={strokes.green}
          d="M160 230 C90 210 70 130 140 95 C205 62 265 105 235 165 C212 208 170 225 160 230" />
        <path className="animate-ribbon-draw" style={{ animationDelay: "120ms" }} pathLength={1} stroke={strokes.orange}
          d="M160 230 C150 160 170 105 210 90" />
        <path className="animate-ribbon-draw" style={{ animationDelay: "240ms" }} pathLength={1} stroke={strokes.red}
          d="M160 230 C195 175 265 150 310 185 C348 213 338 262 295 270 C245 279 190 255 160 230" />
        <path className="animate-ribbon-draw" style={{ animationDelay: "360ms" }} pathLength={1} stroke={strokes.cyan}
          d="M160 230 C230 238 300 268 320 320" />
        <path className="animate-ribbon-draw" style={{ animationDelay: "480ms" }} pathLength={1} stroke={strokes.royal}
          d="M160 230 C340 272 560 272 880 236" />
      </g>
    </svg>
  );
}
