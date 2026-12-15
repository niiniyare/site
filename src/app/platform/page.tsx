import type { Metadata } from "next";
import { IndustryMatrix } from "@/components/platform/IndustryMatrix";
import { ModuleExplorer } from "@/components/platform/ModuleExplorer";
import { SystemDiagram } from "@/components/sections/ConnectedSystem";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { DemoLink } from "@/components/ui/ActionLinks";
import { Eyebrow, container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { statusHelp } from "@/content/status";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Platform and modules",
  description:
    "Ten modules on one shared record: finance, inventory, reporting, multi-branch, point of sale, restaurant, forecourt and connections, each with its status.",
  alternates: { canonical: "/platform" },
};

export default function PlatformPage() {
  return (
    <>
      <section className="relative isolate">
        <Backdrop tone="tint" />
        <div className={cn(container, "pt-16 pb-12 sm:pt-20")}>
          <div className="max-w-3xl">
            <Eyebrow>The platform</Eyebrow>
            <h1 className={cn(headingClass, "mt-3")}>One record under the whole business, with a module for each part of it.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-body sm:text-[1.0625rem]">
              Awo is designed so that a sale at the counter updates stock, posts to the accounts and
              appears in reports from the same record. Each module below says how far along it is, so
              nothing here is a promise it cannot keep.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <DemoLink className={buttonClass("brand")}>Book a demo</DemoLink>
              <a href="#explorer" className={buttonClass("outline")}>Find a module</a>
            </div>
          </div>
          <dl className="mt-10 grid gap-3 text-sm sm:grid-cols-3">
            {(["In development", "Planned", "By design"] as const).map((s) => (
              <div key={s} className="rounded-card border border-line bg-surface p-4">
                <dt className="font-semibold text-ink">{s}</dt>
                <dd className="mt-1 leading-6 text-body">{statusHelp[s]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="diagram-title" className="bg-bg">
        <div className={cn(container, "py-16")}>
          <h2 id="diagram-title" className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">One connected system</h2>
          <p className="mt-3 max-w-2xl text-body">The core in the middle, every module around it, all reading and writing the same records.</p>
          <div className="mt-10"><SystemDiagram /></div>
        </div>
      </section>

      <section id="explorer" data-anchor aria-labelledby="explorer-title" className="relative isolate">
        <Backdrop tone="tint" />
        <div className={cn(container, sectionSpacing)}>
          <h2 id="explorer-title" className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">Module explorer</h2>
          <p className="mt-3 mb-8 max-w-2xl text-body">Pick what you need to do, and see the modules that do it.</p>
          <ModuleExplorer />
        </div>
      </section>

      <section aria-labelledby="matrix-title" className="bg-bg">
        <div className={cn(container, "pt-4 pb-20 sm:pb-24")}>
          <h2 id="matrix-title" className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">Industries and the modules they use</h2>
          <p className="mt-3 mb-8 max-w-2xl text-body">
            Core: part of how Awo serves that industry. Planned: on the roadmap for it. Every cell links to the module.
          </p>
          <IndustryMatrix />
        </div>
      </section>
    </>
  );
}
