import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/*
 * Exports made by scripts/brand-assets.mjs from design/source/. Each variant
 * has a light-surface and a dark-surface file cut from the same crop, so the
 * two are pixel-aligned and swapping them never shifts the layout.
 */
const variants = {
  /** "Awo" wordmark only: stays legible at header height (28 to 40px). */
  header: { light: "/brand/logo-header-light.png", dark: "/brand/logo-header-dark.png", width: 402, height: 160 },
  /** Full "Awo Systems" lockup. */
  lockup: { light: "/brand/logo-light.png", dark: "/brand/logo-dark.png", width: 492, height: 200 },
} as const;

/**
 * `surface="auto"` follows the theme (two images, one hidden by the `dark:`
 * variant, so there is no flash and no shift). `surface="inverse"` is for the
 * navy bands, which are navy in both themes.
 */
export function Logo({ variant = "header", surface = "auto", height = 32, eager = false, className }: {
  variant?: keyof typeof variants;
  surface?: "auto" | "inverse";
  height?: number;
  /** True only for the above-the-fold header logo. */
  eager?: boolean;
  className?: string;
}) {
  const v = variants[variant];
  const size = { height, width: Math.round((height * v.width) / v.height) };
  const common = {
    width: v.width,
    height: v.height,
    // The link's aria-label names it; the images are presentation
    alt: "",
    style: size,
    loading: eager ? ("eager" as const) : ("lazy" as const),
    fetchPriority: eager ? ("high" as const) : undefined,
    sizes: `${size.width}px`,
  };
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center", className)} style={size} aria-label="Awo Systems home">
      {surface === "inverse" ? (
        <Image src={v.dark} {...common} />
      ) : (
        <>
          <Image src={v.light} {...common} className="dark:hidden" />
          <Image src={v.dark} {...common} className="hidden dark:block" />
        </>
      )}
    </Link>
  );
}
