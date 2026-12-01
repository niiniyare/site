import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { ProductScreen } from "@/components/screens/ProductScreen";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { TrialLink } from "@/components/ui/ActionLinks";
import { container } from "@/components/ui/SectionHeading";
import { heroPoints } from "@/content/home";
import { cn } from "@/lib/cn";
import { TourPlayer } from "./TourPlayer";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-white/60">
      <Backdrop tone="hero" />
      <div className={cn(container, "grid items-center gap-7 py-7 sm:py-12 lg:min-h-[min(calc(100svh-6.5rem),50rem)] lg:grid-cols-12 lg:gap-8 lg:py-16")}>
        <div className="max-w-2xl lg:col-span-5">
          <h1 id="hero-title" className="text-[2.125rem] leading-[1.08] font-semibold tracking-[-0.025em] sm:text-5xl lg:text-[3.625rem]">
            Every shop, sale and shilling.
            <span className="block text-brand-950">One clear system.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[0.9375rem] leading-[1.65] text-ink/90 sm:text-[1.0625rem]">
            Know what you sold, what is left and who still owes you, from the counter, the stock room and the back office.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <TrialLink className={buttonClass("navy", "lg")}>Try for free</TrialLink>
            <Link href="/#pricing" className={buttonClass("glass", "lg")}>See sample pricing <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-ink/15 pt-4 sm:grid-cols-3">
            {heroPoints.map((point) => (
              <li key={point} className="flex items-center gap-1.5 text-[0.6875rem] font-semibold text-ink sm:text-xs">
                <CircleCheck className="size-3.5 shrink-0 text-brand-700" aria-hidden />{point}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative lg:col-span-7">
          <div className="rounded-panel border border-white/70 bg-white/55 p-1.5 shadow-frame backdrop-blur sm:p-2.5">
            <ProductScreen id="dashboard" />
          </div>
          <TourPlayer />
        </div>
      </div>
    </section>
  );
}
