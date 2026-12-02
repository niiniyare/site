import type { Metadata } from "next";
import { Backdrop } from "@/components/ui/Backdrop";
import { Eyebrow, container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { IndustryGrid } from "@/components/sections/IndustryGrid";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Industries",
  description: `The ten industries ${site.name} is built for, from retail and petroleum to healthcare and construction.`,
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <div className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Industries</Eyebrow>
          <h1 className={cn(headingClass, "mt-3")}>Ten industries, one connected system.</h1>
          <p className="mt-5 text-base leading-7 text-slate-700 sm:text-[1.0625rem]">
            Each industry gets the records and workflows it actually needs, built on the same ERP core.
          </p>
        </div>
        <div className="mt-14">
          <IndustryGrid withDepthPreview headingLevel={2} />
        </div>
      </div>
    </div>
  );
}
