import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { TrialLink } from "@/components/ui/ActionLinks";
import { Eyebrow, container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { philosophyPromises, principles } from "@/content/home";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "About",
  description: `What ${site.name} is for, and how it approaches business technology.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>About {site.name}</Eyebrow>
          <h1 className={cn(headingClass, "mt-3")}>A business technology company, focused on order.</h1>
          <p className="mt-5 text-base leading-7 text-slate-700 sm:text-[1.0625rem]">
            {site.name} is a business technology company focused on bringing order, clarity and
            simplicity to the way businesses operate. We build integrated enterprise software that
            connects operations, finance and decision-making in one unified system.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <p className="text-sm font-semibold italic text-royal">Let Complexity Find Its Order.</p>
          <h2 className="mt-3 text-2xl font-semibold text-ink">Sophisticated management, without complicated systems.</h2>
          <p className="mt-4 leading-7 text-slate-700">
            Sophisticated business management should not require complicated systems, excessive
            administration or costly technology. Awo is designed to make business operations more
            systematic with less effort, creating reliable and consistent financial data that
            gives decision-makers the complete context they need.
          </p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-3">
            {philosophyPromises.map(({ title, text }) => (
              <li key={title} className="rounded-card border border-ink/10 bg-white p-5">
                <h3 className="text-base font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-2xl font-semibold text-ink">A different way to run business.</h2>
          <p className="mt-4 leading-7 text-slate-700">
            Awo brings the many moving parts of business into one connected platform by uniting
            enterprise resource planning with industry-specific solutions. Powerful business
            technology should be accessible, practical and built around the people who use it.
            Awo connects operational activity with reliable financial information while the
            business keeps control of its data.
          </p>
          <ul className="mt-6 space-y-4">
            {principles.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-brand-100 bg-brand-50 text-royal"><Icon className="size-5" aria-hidden /></span>
                <div>
                  <h3 className="text-base font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-16 max-w-3xl rounded-card border border-royal/20 bg-brand-50/50 p-7 text-center sm:p-10">
          <p className="text-xl leading-8 font-semibold text-ink sm:text-2xl">One connected system. Less effort. Greater clarity.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <TrialLink className={buttonClass("brand")}>Book a demo <ArrowRight className="size-4" aria-hidden /></TrialLink>
            <Link href="/industries" className={buttonClass("outline")}>Explore industries</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
