import { cn } from "@/lib/cn";

const base =
  "inline-flex items-center justify-center gap-2 rounded text-[0.8125rem] font-semibold whitespace-nowrap transition duration-200 hover:-translate-y-px active:translate-y-0";

const variants = {
  brand: "bg-brand-700 text-white hover:bg-brand-800",
  navy: "bg-brand-950 text-white shadow-[0_10px_22px_-12px_rgb(30_27_75/0.8)] hover:bg-brand-900",
  sky: "bg-sky-700 text-white hover:bg-sky-800",
  outline: "border border-slate-300 bg-white text-ink hover:border-brand-700 hover:text-brand-700",
  glass: "border border-ink/70 bg-white/75 text-ink hover:bg-white",
  white: "bg-white text-ink hover:bg-sky-50",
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
