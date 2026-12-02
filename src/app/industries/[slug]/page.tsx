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
import { moduleHref, modules, statusOf } from "@/content/modules";
import { StatusChip } from "@/components/ui/Status";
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
          <div className="rounded-card border border-line bg-surface p-6 shadow-card">
            <h2 className="flex flex-wrap items-center justify-between gap-2 text-lg font-semibold text-ink">What it connects <StatusChip status="In development" /></h2>
            <ul className="mt-4 space-y-3">
              {industry.connects.map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm font-medium text-body">
                  <CircleCheck className="size-4 shrink-0 text-accent-text" aria-hidden />{c}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-panel border border-line bg-surface p-3">
            <ProductScreen id={industry.screen} />
          </div>
        </div>

        <div className="mt-10 rounded-card border border-line bg-surface p-6 shadow-card sm:p-8">
          <h2 className="text-lg font-semibold text-ink">How it works</h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {industry.steps.map((step, i) => (
              <li key={step} className="rounded-lg border border-line bg-accent-soft/40 p-4">
                <span className="text-[0.6875rem] font-semibold tracking-[0.12em] text-accent-text uppercase">Step {i + 1}</span>
                <p className="mt-1.5 text-sm leading-6 text-body">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 rounded-card border border-line bg-surface p-6 shadow-card sm:p-8">
          <h2 className="text-lg font-semibold text-ink">Modules used</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {modules.filter((m) => industry.modules[m.slug]).map((m) => {
              const fit = industry.modules[m.slug];
              return (
                <li key={m.slug}>
                  <Link href={moduleHref(m.slug)} className={cn("inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition hover:border-accent hover:text-accent-text",
                    fit === "Planned" ? "border-dashed border-line-strong text-body" : "border-line bg-surface-2 text-ink")}>
                    <m.icon className="size-4 text-accent-text" aria-hidden />{m.navLabel}
                    <span className="text-xs font-semibold text-muted">{fit === "Planned" ? "Planned for this industry" : statusOf(m.slug)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {industry.planned.length > 0 && (
            <div className="mt-6 border-t border-line pt-5">
              <h3 className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">Specific to {industry.title.toLowerCase()} <StatusChip status="Planned" /></h3>
              <ul className="mt-3 grid gap-2 text-sm text-body sm:grid-cols-2">
                {industry.planned.map((p) => <li key={p} className="flex gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full border border-muted" />{p}</li>)}
              </ul>
            </div>
          )}
        </div>

        {industry.depth && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-ink">{industry.depth.heading}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {industry.depth.sections.map((s) => (
                <div key={s.title} className="rounded-card border border-line bg-surface p-5 shadow-card">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-ink">{s.title}</h3>
                    <StatusChip status={s.status} />
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-body">{s.text}</p>
                </div>
              ))}
            </div>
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
                  <Link href={`/industries/${r.slug}`} className="flex h-full flex-col rounded-card border border-line bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
                    <span className="font-semibold text-ink">{r.title}</span>
                    <span className="mt-1.5 text-sm text-body">{r.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-10 rounded-card border border-accent/20 bg-accent-soft/50 p-7 text-center sm:p-10">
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
