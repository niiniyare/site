import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck } from "lucide-react";
import { ProductScreen } from "@/components/screens/ProductScreen";
import { IndustryFaq } from "@/components/sections/IndustryFaq";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink, DemoLink } from "@/components/ui/ActionLinks";
import { Eyebrow, container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { industries } from "@/content/industries";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));

function find(slug: string) {
  return industries.find((i) => i.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = find(slug);
  return {
    title: industry?.title,
    description: industry ? `${industry.capability} Built on the ${site.name} ERP core.` : undefined,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = find(slug);
  if (!industry) notFound();

  const related = industry.related.map((s) => {
    const r = find(s);
    if (!r) throw new Error(`${industry.slug}: unknown related industry slug "${s}"`);
    return r;
  });
  const faqItems = industry.faq.map((f, i) => ({ id: `${industry.slug}-${i}`, topic: industry.title, q: f.q, a: f.a }));

  return (
    <div className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing)}>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>{industry.title}</Eyebrow>
          <h1 className={cn(headingClass, "mt-3")}>{industry.heroLead}</h1>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <DemoLink className={buttonClass("brand")}>Book a demo</DemoLink>
            <ContactLink topic="sales" className={buttonClass("outline")}>Talk to us <ArrowRight className="size-4" aria-hidden /></ContactLink>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-card border border-ink/10 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold text-ink">What it connects</h2>
            <ul className="mt-4 space-y-3">
              {industry.connects.map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <CircleCheck className="size-4 shrink-0 text-royal" aria-hidden />{c}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-panel border border-ink/10 bg-white p-3">
            <ProductScreen id={industry.screen} />
          </div>
        </div>

        <div className="mt-10 rounded-card border border-ink/10 bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-lg font-semibold text-ink">How it works</h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {industry.steps.map((step, i) => (
              <li key={step} className="rounded-lg border border-ink/10 bg-brand-50/40 p-4">
                <span className="text-[0.6875rem] font-semibold tracking-[0.12em] text-royal uppercase">Step {i + 1}</span>
                <p className="mt-1.5 text-sm leading-6 text-slate-700">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        {industry.depth && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-ink">{industry.depth.heading}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {industry.depth.sections.map((s) => (
                <div key={s.title} className="rounded-card border border-ink/10 bg-white p-5 shadow-card">
                  <h3 className="text-base font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{s.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs font-semibold text-slate-500">Sample data throughout.</p>
          </div>
        )}

        <div className="mt-10">
          <h2 className="text-xl font-semibold text-ink">Questions about {industry.title.toLowerCase()}</h2>
          <div className="mt-5">
            <IndustryFaq items={faqItems} />
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-ink">Related industries</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/industries/${r.slug}`} className="flex h-full flex-col rounded-card border border-ink/10 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
                    <span className="font-semibold text-ink">{r.title}</span>
                    <span className="mt-1.5 text-sm text-slate-600">{r.capability}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-10 rounded-card border border-royal/20 bg-brand-50/50 p-7 text-center sm:p-10">
          <h2 className="text-xl font-semibold text-ink">Ready to see it with your own structure?</h2>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <DemoLink className={buttonClass("brand")}>Book a demo</DemoLink>
            <ContactLink topic="sales" className={buttonClass("outline")}>Contact sales</ContactLink>
          </div>
        </div>
      </div>
    </div>
  );
}
