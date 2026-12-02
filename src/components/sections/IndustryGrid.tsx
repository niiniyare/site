import Link from "next/link";
import {
  Boxes, Briefcase, Building2, ChevronRight, Fuel, HardHat, HeartPulse,
  Hotel, Sprout, Store, Truck, UtensilsCrossed, type LucideIcon,
} from "lucide-react";
import { industries } from "@/content/industries";
import { cn } from "@/lib/cn";

const icons: Record<string, LucideIcon> = {
  "retail-wholesale": Store,
  "petroleum-energy": Fuel,
  "restaurants-food-service": UtensilsCrossed,
  "manufacturing-production": Boxes,
  "distribution-supply-chain": Truck,
  "hospitality-accommodation": Hotel,
  "agriculture-agribusiness": Sprout,
  "professional-business-services": Briefcase,
  "construction-property": HardHat,
  "healthcare-medical-services": HeartPulse,
};

const large = new Set(["retail-wholesale", "petroleum-energy", "restaurants-food-service"]);

/**
 * The bento grid of all ten industries, shared by the home page section and the
 * /industries index. The card heading level differs between the two: on the home
 * page the cards sit under the section's own <h2>, so they are <h3>; on the
 * index page they sit directly under the page <h1>, so they must be <h2> or the
 * heading order skips a level.
 */
export function IndustryGrid({ withDepthPreview = false, headingLevel = 3 }: {
  withDepthPreview?: boolean;
  headingLevel?: 2 | 3;
}) {
  const Heading = `h${headingLevel}` as const;
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {industries.map((industry) => {
        const Icon = icons[industry.slug] ?? Building2;
        const big = withDepthPreview && large.has(industry.slug);
        return (
          <li key={industry.slug} className={cn(big && "lg:row-span-2")}>
            <Link href={`/industries/${industry.slug}`}
              className="group flex h-full flex-col rounded-card border border-line bg-surface p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-lift">
              <span className="grid size-11 place-items-center rounded-full border border-accent-line bg-accent-soft text-accent-text"><Icon className="size-5" aria-hidden /></span>
              <Heading className="mt-5 text-[1.0625rem] leading-snug font-semibold text-ink">{industry.title}</Heading>
              <p className="mt-2.5 text-sm leading-6 text-body">{industry.capability}</p>
              {big && (
                <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                  {industry.connects.slice(0, 3).map((c) => (
                    <li key={c} className="text-xs leading-5 text-muted">{c}</li>
                  ))}
                </ul>
              )}
              <span className="mt-auto flex items-center gap-1.5 pt-5 text-[0.8125rem] font-semibold text-accent-text">
                See the industry <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
