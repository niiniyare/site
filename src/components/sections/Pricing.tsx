import Link from "next/link";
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
          <p className="mt-5 max-w-lg text-base leading-[1.7] text-body sm:text-[1.0625rem]">
            Pricing depends on scope and scale, so we quote it directly rather than publish a
            number that would not fit most businesses.
          </p>
          <p className="mt-3 max-w-lg text-sm leading-6 text-body">
            Tiers describe scope, not finished software. Every module&apos;s status is on{" "}
            <Link href="/platform" className="font-semibold text-accent-text underline">the platform page</Link>.
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-md gap-5 lg:max-w-none lg:grid-cols-3">
          {plans.map((plan) => (
            <li key={plan.id} className="flex">
              <article className={cn("relative flex w-full flex-col overflow-hidden rounded-card border bg-surface p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift sm:p-7", plan.featured ? "border-accent" : "border-line")}>
                {plan.featured && <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-accent" />}
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
                  {plan.featured && <p className="rounded-full border border-accent-line bg-accent-soft px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.1em] text-accent-text uppercase">Built for growth</p>}
                </div>
                <p className="mt-1.5 text-sm text-body">{plan.text}</p>
                <ul className="mt-5 mb-6 space-y-2.5 border-t border-line pt-5 sm:mt-6 sm:mb-8 sm:space-y-3 sm:pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-[0.8125rem] font-medium text-body">
                      <Check className="size-4 shrink-0 text-accent-text" aria-hidden />{f}
                    </li>
                  ))}
                </ul>
                <ContactLink topic={`plan-${plan.id}`} className={buttonClass(plan.featured ? "brand" : "outline", "md", "mt-auto")}>Talk to us for a quote</ContactLink>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-col justify-between gap-5 rounded-card border border-line bg-surface p-6 shadow-card md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-semibold text-ink">Not sure which tier fits?</h3>
            <p className="mt-1 text-sm text-body">Tell us how the business is structured and what it needs connected.</p>
          </div>
          <ContactLink topic="sales" className={buttonClass("brand")}>Contact sales</ContactLink>
        </div>
      </div>
    </section>
  );
}
