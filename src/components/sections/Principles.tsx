import { Backdrop } from "@/components/ui/Backdrop";
import { SectionHeading, container, sectionSpacing } from "@/components/ui/SectionHeading";
import { principles } from "@/content/home";
import { cn } from "@/lib/cn";

export function Principles() {
  return (
    <section id="principles" data-anchor aria-labelledby="principles-title" className="relative isolate">
      <Backdrop tone="plain" />
      <div className={cn(container, sectionSpacing)}>
        <SectionHeading id="principles-title" eyebrow="What guides the design" title="Accessible, practical, and built on data ownership."
          lead="Three principles run through every part of the platform, from the counter to the group report." />

        <ul className="mt-12 grid gap-5 sm:grid-cols-3">
          {principles.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-card border border-line bg-surface p-6 shadow-card">
              <span className="grid size-11 place-items-center rounded-full border border-accent-line bg-accent-soft text-accent-text"><Icon className="size-5" aria-hidden /></span>
              <h3 className="mt-5 text-[1.0625rem] font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-body">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
