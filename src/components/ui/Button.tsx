import { cn } from "@/lib/cn";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-[0.8125rem] font-semibold whitespace-nowrap transition duration-200 hover:-translate-y-px active:translate-y-0";

/**
 * brand = accent pill, navy = ink pill (navy in light, near-white in dark),
 * outline = hairline pill, white / ghostLight = for the navy inverse bands.
 * Text on the accent fill always uses --on-accent, which is white on the
 * light-theme blue and navy on the lighter dark-theme blue, so both pass AA.
 */
const variants = {
  brand: "bg-accent text-on-accent hover:bg-accent-hover",
  navy: "bg-ink text-bg hover:opacity-90",
  outline: "border border-line-strong bg-surface text-ink hover:border-accent hover:text-accent-text",
  white: "bg-white text-inverse hover:bg-white/90",
  ghostLight: "border border-white/35 bg-white/8 text-white hover:bg-white/15",
} as const;

const sizes = {
  sm: "h-8 px-3.5",
  md: "h-11 px-5",
  lg: "h-12 px-6",
} as const;

export function buttonClass(
  variant: keyof typeof variants = "navy",
  size: keyof typeof sizes = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}
