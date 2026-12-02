import { Backdrop } from "@/components/ui/Backdrop";
import { Ribbon } from "@/components/ui/Ribbon";
import { container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { philosophyPromises } from "@/content/home";
import { cn } from "@/lib/cn";

export function Philosophy() {
  return (
    <section id="philosophy" data-anchor aria-labelledby="philosophy-title" className="on-dark relative isolate">
      <Backdrop tone="dark" />
      <div className={cn(container, sectionSpacing)}>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-base font-semibold italic text-inverse-accent">Let Complexity Find Its Order.</p>
          <h2 id="philosophy-title" className={cn(headingClass, "mt-3 text-white")}>
            Sophisticated business management, without the complication.
          </h2>
          <p className="mt-5 text-base leading-[1.7] text-inverse-muted sm:text-[1.0625rem]">
            Awo is designed to make business operations more systematic with less effort, creating
            reliable and consistent financial data that gives decision-makers the complete context
            they need.
          </p>
        </div>
        <div className="mt-6"><Ribbon variant="divider" /></div>
        <ul className="mt-6 grid gap-6 sm:grid-cols-3">
          {philosophyPromises.map(({ title, text }) => (
            <li key={title} className="rounded-card border border-white/12 bg-white/[0.04] p-6">
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-inverse-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
