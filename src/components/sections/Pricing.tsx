import { Check } from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ActionLinks";
import { Eyebrow, container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { plans } from "@/content/home";
import { cn } from "@/lib/cn";

export function Pricing() {
  return (
    <section id="pricing" data-anchor aria-labelledby="pricing-title" className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <div className="max-w-3xl">
          <Eyebrow>Engagement tiers</Eyebrow>
          <h2 id="pricing-title" className={cn(headingClass, "mt-3")}>Sized to how the business operates.</h2>
          <p className="mt-5 max-w-lg text-base leading-[1.7] text-slate-700 sm:text-[1.0625rem]">
            Pricing depends on scope and scale, so we quote it directly rather than publish a
            number that would not fit most businesses.
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-md gap-5 lg:max-w-none lg:grid-cols-3">
          {plans.map((plan) => (
            <li key={plan.id} className="flex">
              <article className={cn("relative flex w-full flex-col overflow-hidden rounded-card border bg-white p-7 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift", plan.featured ? "border-royal" : "border-ink/10")}>
                {plan.featured && <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-royal" />}
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
                  {plan.featured && <p className="rounded-full border border-brand-100 bg-brand-50 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-royal uppercase">Built for growth</p>}
                </div>
                <p className="mt-1.5 text-sm text-slate-600">{plan.text}</p>
                <ul className="mt-6 mb-8 space-y-3 border-t border-ink/10 pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-[0.8125rem] font-medium text-slate-700">
                      <Check className="size-4 shrink-0 text-royal" aria-hidden />{f}
                    </li>
                  ))}
                </ul>
                <ContactLink topic={`plan-${plan.id}`} className={buttonClass(plan.featured ? "brand" : "outline", "md", "mt-auto")}>Talk to us for a quote</ContactLink>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-col justify-between gap-5 rounded-card border border-ink/10 bg-white p-6 shadow-card md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-semibold text-ink">Not sure which tier fits?</h3>
            <p className="mt-1 text-sm text-slate-600">Tell us how the business is structured and what it needs connected.</p>
          </div>
          <ContactLink topic="sales" className={buttonClass("brand")}>Contact sales</ContactLink>
        </div>
      </div>
    </section>
  );
}
