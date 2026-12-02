import type { Metadata } from "next";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { TrialLink } from "@/components/ui/ActionLinks";
import { Eyebrow, container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { platformLinks } from "@/content/navigation";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Platform",
  description: `The ${site.name} ERP core: operations, finance, inventory and business intelligence in one system.`,
  alternates: { canonical: "/platform" },
};

export default function PlatformPage() {
  return (
    <div className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>The platform</Eyebrow>
          <h1 className={cn(headingClass, "mt-3")}>One ERP core, six places to look.</h1>
          <p className="mt-5 text-base leading-7 text-slate-700 sm:text-[1.0625rem]">
            Awo connects operations, finance and decision-making in one system, so a change made
            in one place is already reflected everywhere else.
          </p>
          <div className="mt-7 flex justify-center">
            <TrialLink className={buttonClass("brand")}>Book a demo</TrialLink>
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {platformLinks.map(({ label, href, description, icon: Icon }) => {
            const id = href.split("#")[1];
            return (
              <div key={label} id={id} data-anchor className="rounded-card border border-ink/10 bg-white p-6 shadow-card">
                {Icon && <span className="grid size-11 place-items-center rounded-full border border-brand-100 bg-brand-50 text-royal"><Icon className="size-5" aria-hidden /></span>}
                <h2 className="mt-5 text-[1.0625rem] font-semibold text-ink">{label}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
