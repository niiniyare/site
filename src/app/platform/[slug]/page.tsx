import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight, CircleCheck, ShieldCheck, Target, UserRound } from "lucide-react";
import { ProductScreen } from "@/components/screens/ProductScreen";
import { IndustryFaq } from "@/components/sections/IndustryFaq";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink, DemoLink } from "@/components/ui/ActionLinks";
import { Eyebrow, container, headingClass } from "@/components/ui/SectionHeading";
import { StatusChip } from "@/components/ui/Status";
import { site } from "@/config/site";
import { industries } from "@/content/industries";
import { capabilityStatus, inSentence, moduleBySlug, moduleHref, modules, statusOf } from "@/content/modules";
import { cn } from "@/lib/cn";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => modules.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = moduleBySlug((await params).slug);
  if (!m) return {};
  return {
    title: m.seoTitle,
    description: m.metaDescription,
    alternates: { canonical: moduleHref(m.slug) },
    openGraph: { title: `${m.seoTitle} | ${site.name}`, description: m.metaDescription, url: moduleHref(m.slug) },
    twitter: { title: `${m.seoTitle} | ${site.name}`, description: m.metaDescription },
  };
}

const section = "py-14 sm:py-16";
const h2 = "text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]";
const card = "rounded-card border border-line bg-surface p-6 shadow-card";

export default async function ModulePage({ params }: Props) {
  const m = moduleBySlug((await params).slug);
  if (!m) notFound();
  const status = statusOf(m.slug);
  const topic = `module-${m.slug}` as const;
  const usedBy = industries.filter((i) => i.modules[m.slug]);
  const related = m.related.map((slug) => moduleBySlug(slug)!);
  const faqItems = m.faq.map((f, i) => ({ id: `${m.slug}-${i}`, topic: m.name, q: f.q, a: f.a }));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Platform", item: new URL("/platform", site.url).toString() },
        { "@type": "ListItem", position: 3, name: m.name, item: new URL(moduleHref(m.slug), site.url).toString() },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: m.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* 1. Hero */}
      <section className="relative isolate">
        <Backdrop tone="hero" />
        <div className={cn(container, "grid gap-10 pt-10 pb-14 sm:pt-14 lg:grid-cols-12 lg:items-center lg:pb-20")}>
          <div className="lg:col-span-5">
            <nav aria-label="Breadcrumb" className="text-xs font-semibold text-muted">
              <ol className="flex flex-wrap gap-1.5">
                <li><Link href="/platform" className="hover:text-accent-text hover:underline">Platform</Link><span aria-hidden> /</span></li>
                <li aria-current="page" className="text-ink">{m.name}</li>
              </ol>
            </nav>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Eyebrow>{m.name}</Eyebrow>
              <StatusChip status={status} />
            </div>
            <h1 className={cn(headingClass, "mt-3")}>{m.headline}</h1>
            <p className="mt-5 text-base leading-7 text-body sm:text-[1.0625rem]">{m.promise}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ContactLink topic={topic} className={buttonClass("brand", "lg")}>Ask about {inSentence(m.navLabel)}</ContactLink>
              <a href="#how" className={buttonClass("outline", "lg")}>See how it works <ArrowDown className="size-4" aria-hidden /></a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-panel border border-line bg-surface p-1.5 shadow-frame sm:p-2.5">
              <ProductScreen id={m.screen} />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-bg">
        <div className={container}>
          {/* 2. Problem and 3. Outcomes */}
          <section aria-labelledby="problem-title" className={section}>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
              <div>
                <h2 id="problem-title" className={h2}>The problem today</h2>
                <p className="mt-4 text-base leading-7 text-body">{m.problem}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-3">
                {m.changes.map((c) => (
                  <li key={c.outcome} className={cn(card, "p-5")}>
                    <CircleCheck className="size-5 text-accent-text" aria-hidden />
                    <h3 className="mt-3 text-[0.9375rem] font-semibold text-ink">{c.outcome}</h3>
                    <p className="mt-2 text-sm leading-6 text-body">{c.mechanism}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4. How it works */}
          <section id="how" data-anchor aria-labelledby="how-title" className={cn(section, "border-t border-line")}>
            <h2 id="how-title" className={h2}>How it works</h2>
            <div className={cn("mt-8 grid grid-cols-[minmax(0,1fr)] gap-8", m.workflowScreen && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start")}>
              <ol className={cn("grid grid-cols-[minmax(0,1fr)] gap-3", !m.workflowScreen && "sm:grid-cols-2 lg:grid-cols-5")}>
                {m.steps.map((s, i) => (
                  <li key={s.title} className="flex min-w-0 gap-4 rounded-card border border-line bg-surface p-5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-bg">{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-ink">{s.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-body">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              {m.workflowScreen && (
                <div className="rounded-panel border border-line bg-surface p-2 shadow-frame lg:sticky lg:top-24">
                  <ProductScreen id={m.workflowScreen} />
                </div>
              )}
            </div>
          </section>

          {/* 5. Capabilities */}
          <section id="capabilities" data-anchor aria-labelledby="capabilities-title" className={cn(section, "border-t border-line")}>
            <h2 id="capabilities-title" className={h2}>What it does</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {m.capabilities.map((g) => (
                <div key={g.title} className={card}>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                    <h3 className="text-base font-semibold text-ink">{g.title}</h3>
                    <StatusChip status={g.status ?? status} />
                  </div>
                  <ul className="mt-4 space-y-4">
                    {g.items.map((c) => {
                      const own = capabilityStatus(m, g, c);
                      return (
                        <li key={c.title}>
                          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
                            {c.title}
                            {own !== (g.status ?? status) && <StatusChip status={own} />}
                          </p>
                          <p className="mt-1 text-sm leading-6 text-body">{c.benefit}</p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 6. Roles and 7. Controls */}
          <section aria-labelledby="roles-title" className={cn(section, "border-t border-line")}>
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 id="roles-title" className={h2}>Who uses it</h2>
                <ul className="mt-6 space-y-3">
                  {m.roles.map((r) => (
                    <li key={r.role} className="flex gap-4 rounded-card border border-line bg-surface p-5">
                      <UserRound className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden />
                      <span>
                        <span className="block font-semibold text-ink">{r.role}</span>
                        <span className="mt-1 block text-sm leading-6 text-body">{r.sees}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className={h2}>Controls and audit</h2>
                <ul className="mt-6 space-y-3">
                  {m.controls.map((c) => (
                    <li key={c.title} className="flex gap-4 rounded-card border border-line bg-surface p-5">
                      <ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden />
                      <span>
                        <span className="block font-semibold text-ink">{c.title}</span>
                        <span className="mt-1 block text-sm leading-6 text-body">{c.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 8. Connections */}
          <section aria-labelledby="connections-title" className={cn(section, "border-t border-line")}>
            <h2 id="connections-title" className={h2}>Connections</h2>
            <p className="mt-3 max-w-2xl text-body">What this module connects to, and how far along each connection is.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {m.connections.map((c) => (
                <li key={c.name} className="flex flex-col gap-2 rounded-card border border-line bg-surface p-5">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-ink">{c.name}</span>
                    <StatusChip status={c.status} />
                  </span>
                  <span className="text-sm leading-6 text-body">{c.text}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 9. Design targets */}
          {m.targets && (
            <section aria-labelledby="targets-title" className={cn(section, "border-t border-line")}>
              <h2 id="targets-title" className={h2}>What it is designed for</h2>
              <ul className="mt-6 space-y-3">
                {m.targets.map((t) => (
                  <li key={t.text} className="flex flex-col gap-3 rounded-card border border-accent-line bg-accent-soft p-6 sm:flex-row sm:items-start">
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-bg">
                      <Target className="size-3.5" aria-hidden />Design target
                    </span>
                    <p className="text-base leading-7 text-ink">{t.text} It is a goal of the design, not a measured result.</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 10. Roadmap */}
          <section aria-labelledby="roadmap-title" className={cn(section, "border-t border-line")}>
            <h2 id="roadmap-title" className={h2}>Roadmap</h2>
            <ol className="mt-6 grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
              {m.roadmap.map((r, i) => (
                <li key={r.title} className={cn("flex flex-col gap-2 rounded-card border p-5", r.status === "Planned" ? "border-dashed border-line-strong bg-bg" : "border-line bg-surface")}>
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-muted">Stage {i + 1}</span>
                    <StatusChip status={r.status} />
                  </span>
                  <span className="font-semibold text-ink">{r.title}</span>
                  <span className="text-sm leading-6 text-body">{r.text}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* 11. Related modules and industries */}
          <section aria-labelledby="related-title" className={cn(section, "border-t border-line")}>
            <h2 id="related-title" className={h2}>Works with</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={moduleHref(r.slug)} className="flex h-full flex-col gap-2 rounded-card border border-line bg-surface p-5 transition hover:border-accent">
                    <span className="flex items-center gap-2 font-semibold text-ink"><r.icon className="size-4 text-accent-text" aria-hidden />{r.name}</span>
                    <span className="text-sm leading-6 text-body">{r.short}</span>
                    <StatusChip status={statusOf(r.slug)} className="mt-auto self-start" />
                  </Link>
                </li>
              ))}
            </ul>
            {usedBy.length > 0 && (
              <>
                <h3 className="mt-10 text-base font-semibold text-ink">Industries that use it</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {usedBy.map((i) => (
                    <li key={i.slug}>
                      <Link href={`/industries/${i.slug}`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink hover:border-accent hover:text-accent-text">
                        {i.title}
                        {i.modules[m.slug] === "Planned" && <span className="text-xs font-semibold text-muted">(planned)</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          {/* 12. FAQ */}
          <section aria-labelledby="faq-title" className={cn(section, "border-t border-line")}>
            <h2 id="faq-title" className={h2}>Questions about {inSentence(m.name)}</h2>
            <div className="mt-6 max-w-3xl"><IndustryFaq items={faqItems} /></div>
          </section>
        </div>
      </div>

      {/* 13. Final call to action */}
      <section aria-labelledby="cta-title" className="on-dark relative isolate overflow-hidden">
        <Backdrop tone="dark" />
        <div className={cn(container, "flex flex-col gap-6 py-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between")}>
          <div className="max-w-xl">
            <p className="text-sm font-semibold italic text-inverse-accent">{m.name} · {status}</p>
            <h2 id="cta-title" className="mt-2 text-[1.75rem] leading-tight font-bold tracking-[-0.02em] text-inverse-text sm:text-[2rem]">
              See whether it fits the way you work.
            </h2>
            <p className="mt-3 text-inverse-muted">Tell the team about your sites and what you use today. They will say plainly what is ready and what is not.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ContactLink topic={topic} className={buttonClass("white")}>Talk to the team <ArrowRight className="size-4" aria-hidden /></ContactLink>
            <DemoLink className={buttonClass("ghostLight")}>Book a demo</DemoLink>
          </div>
        </div>
      </section>
    </>
  );
}
