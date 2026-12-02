import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = {
  /** Navy "Awo" wordmark, no "Systems" line — stays legible at header height (~28px). */
  header: { src: "/brand/logo-header.png", width: 350, height: 115 },
  /** Full navy "Awo Systems" lockup, for surfaces with more vertical room. */
  light: { src: "/brand/logo-light.png", width: 480, height: 200 },
  /** White-on-transparent lockup, for navy/dark surfaces. */
  dark: { src: "/brand/logo-dark.png", width: 480, height: 174 },
} as const;

export function Logo({ variant = "header", className, height = 28, priority = false }: {
  variant?: keyof typeof variants;
  className?: string;
  height?: number;
  /** Pass true only for the above-the-fold header logo, so other placements don't preload it. */
  priority?: boolean;
}) {
  const { src, width, height: naturalHeight } = variants[variant];
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center", className)} aria-label="Awo Systems home">
      <Image
        src={src}
        width={width}
        height={naturalHeight}
        alt="Awo Systems"
        priority={priority}
        style={{ height, width: "auto" }}
      />
    </Link>
  );
}
