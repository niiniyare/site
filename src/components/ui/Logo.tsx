import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-1.5", className)} aria-label={`${site.name} home`}>
      <svg viewBox="0 0 36 36" className="size-6 shrink-0" aria-hidden>
        <rect width="36" height="36" rx="9" fill="#4338ca" />
        <g fill="#fff">
          <rect x="8" y="9" width="20" height="5" rx="2.5" />
          <rect x="15.5" y="16" width="5" height="12" rx="2.5" />
          <circle cx="26" cy="24.5" r="3" opacity="0.6" />
        </g>
      </svg>
      <span className="text-[0.9375rem] font-bold tracking-tight text-ink">{site.name}</span>
    </Link>
  );
}
