import Link from "next/link";
import {
  Boxes, Briefcase, Building2, ChevronRight, Fuel, HardHat, HeartPulse,
  Hotel, Sprout, Store, Truck, UtensilsCrossed, type LucideIcon,
} from "lucide-react";
import { industries, type Industry } from "@/content/industries";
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

/**
 * The bento layout, three columns from `lg`.
 *
 * It has to tile exactly: ten tiles with no hole and no lone tile left on the
 * last row (a plain three-column grid leaves Healthcare stranded by itself).
 * With three featured industries and seven standard ones, one arrangement
 * does that — a 2x2 hero, two tiles two columns wide, and seven single cells,
 * which is 4 + 2 + 2 + 7 = 15 cells, exactly five full rows of three.
 *
 * The order below is the order those spans need in order to fall into place
 * under normal grid flow; it is a layout concern, not a ranking, so it lives
 * here rather than in the content file that feeds the rest of the site.
 */
const FEATURED = {
  "petroleum-energy": "lg:col-span-2 lg:row-span-2",
  "retail-wholesale": "lg:col-span-2",
  "restaurants-food-service": "lg:col-span-2",
} as const;

const BENTO_ORDER = [
  "petroleum-energy",
  "manufacturing-production",
  "distribution-supply-chain",
  "retail-wholesale",
  "hospitality-accommodation",
  "restaurants-food-service",
  "agriculture-agribusiness",
  "professional-business-services",
  "construction-property",
  "healthcare-medical-services",
];

const isFeatured = (slug: string): slug is keyof typeof FEATURED => slug in FEATURED;

/** Bento order for the home page and the index; content order anywhere else. */
function arrange(bento: boolean): Industry[] {
  if (!bento) return industries;
  const bySlug = new Map(industries.map((i) => [i.slug, i]));
  const ordered = BENTO_ORDER.map((slug) => bySlug.get(slug)).filter((i): i is Industry => Boolean(i));
  // Never silently drop an industry if the content file gains or renames one
  return [...ordered, ...industries.filter((i) => !BENTO_ORDER.includes(i.slug))];
}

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
    // Two columns on tablet, where all ten tiles are the same size and fill
    // five rows exactly; one column on phones, where PhoneReveal hides the
    // tail of the list until it is asked for.
    <ul data-industry-grid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {arrange(withDepthPreview).map((industry) => {
        const Icon = icons[industry.slug] ?? Building2;
        const big = withDepthPreview && isFeatured(industry.slug);
        return (
          <li key={industry.slug} className={cn(big && FEATURED[industry.slug as keyof typeof FEATURED])}>
            <Link href={`/industries/${industry.slug}`}
              className="group flex h-full flex-col rounded-card border border-line bg-surface p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-lift sm:p-6">
              <span className="grid size-9 place-items-center rounded-full border border-accent-line bg-accent-soft text-accent-text sm:size-11"><Icon className="size-4 sm:size-5" aria-hidden /></span>
              <Heading className="mt-3.5 text-[1.0625rem] leading-snug font-semibold text-ink sm:mt-5">{industry.title}</Heading>
              <p className="mt-2 text-sm leading-6 text-body">{industry.capability}</p>
              {big && (
                <ul className="mt-4 space-y-1.5 border-t border-line pt-4 max-sm:hidden">
                  {industry.connects.slice(0, 3).map((c) => (
                    <li key={c} className="text-xs leading-5 text-muted">{c}</li>
                  ))}
                </ul>
              )}
              {/* The whole tile is the link, so the phone layout drops the
                  repeated call to action rather than the content. */}
              <span className="mt-auto flex items-center gap-1.5 pt-4 text-[0.8125rem] font-semibold text-accent-text max-sm:hidden sm:pt-5">
                See the industry <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
