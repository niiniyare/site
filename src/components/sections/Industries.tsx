import { Backdrop } from "@/components/ui/Backdrop";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { IndustryGrid } from "./IndustryGrid";

export function Industries() {
  return (
    <section id="industries" data-anchor aria-labelledby="industries-title" className="relative isolate">
      <Backdrop tone="plain" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="industries-title" eyebrow="Built for different operations" title="One platform, shaped to the way each industry works."
          lead="Awo is designed to connect the records that matter most for the business, whatever it sells, makes, moves or delivers." />

        <div className="mt-12">
          <IndustryGrid withDepthPreview />
        </div>
      </div>
    </section>
  );
}
