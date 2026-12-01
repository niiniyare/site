import { cn } from "@/lib/cn";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-[0.8125rem] font-semibold whitespace-nowrap transition duration-200 hover:-translate-y-px active:translate-y-0";

/**
 * Primary = royal pill, secondary = navy outline, on-dark = white pill.
 * White text only ever sits on royal/royal-pressed/ink — never on cyan,
 * which fails contrast at this weight (checked: ~2.2:1, well under the
 * 3:1 UI-component floor).
 */
const variants = {
  brand: "bg-royal text-white hover:bg-royal-pressed",
  navy: "bg-brand-950 text-white shadow-[0_10px_22px_-12px_rgb(10_35_71/0.8)] hover:bg-ink/90",
  sky: "bg-royal-pressed text-white hover:bg-brand-950",
  outline: "border border-ink/25 bg-white text-ink hover:border-royal hover:text-royal",
  glass: "border border-ink/15 bg-white/70 text-ink hover:bg-white",
  white: "bg-white text-ink hover:bg-white/90",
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
