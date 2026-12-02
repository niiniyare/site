import Link from "next/link";
import {
  Boxes, Briefcase, Building2, ChevronRight, Fuel, HeartPulse, Leaf,
  Sprout, Store, UtensilsCrossed, type LucideIcon,
} from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { industries } from "@/content/industries";
import { cn } from "@/lib/cn";

const icons: Record<string, LucideIcon> = {
  "retail-wholesale": Store,
  "petroleum-energy": Fuel,
  "restaurants-food-service": UtensilsCrossed,
  "manufacturing-production": Boxes,
  "distribution-supply-chain": Building2,
  "hospitality-accommodation": Building2,
  "agriculture-agribusiness": Sprout,
  "professional-business-services": Briefcase,
  "construction-property": Leaf,
  "healthcare-medical-services": HeartPulse,
};

const large = new Set(["retail-wholesale", "petroleum-energy", "restaurants-food-service"]);

export function Industries() {
  return (
    <section id="industries" data-anchor aria-labelledby="industries-title" className="relative isolate">
      <Backdrop tone="plain" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="industries-title" eyebrow="Built for different operations" title="One platform, shaped to the way each industry works."
          lead="Awo connects the records that matter most for the business, whatever it sells, makes, moves or delivers." />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = icons[industry.slug];
            const big = large.has(industry.slug);
            return (
              <li key={industry.slug} className={cn(big && "lg:col-span-1 lg:row-span-2")}>
                <Link href={`/industries/${industry.slug}`}
                  className="group flex h-full flex-col rounded-card border border-ink/10 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-royal/30 hover:shadow-lift">
                  <span className="grid size-11 place-items-center rounded-full border border-brand-100 bg-brand-50 text-royal"><Icon className="size-5" aria-hidden /></span>
                  <h3 className="mt-5 text-[1.0625rem] leading-snug font-semibold text-ink">{industry.title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">{industry.capability}</p>
                  {big && (
                    <ul className="mt-4 space-y-1.5 border-t border-ink/10 pt-4">
                      {industry.connects.slice(0, 3).map((c) => (
                        <li key={c} className="text-xs leading-5 text-slate-500">{c}</li>
                      ))}
                    </ul>
                  )}
                  <span className="mt-auto flex items-center gap-1.5 pt-5 text-[0.8125rem] font-semibold text-royal">
                    See the industry <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
