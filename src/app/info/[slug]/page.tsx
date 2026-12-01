import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProductScreen } from "@/components/screens/ProductScreen";
import { SimplePage } from "@/components/ui/SimplePage";
import { infoPages } from "@/content/info";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(infoPages).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = infoPages[slug];
  // Placeholder pages stay out of search results until they have real content
  return { title: page?.title, description: page?.summary, robots: { index: false } };
}

export default async function InfoPage({ params }: Props) {
  const { slug } = await params;
  const page = infoPages[slug];
  if (!page) notFound();
  return (
    <SimplePage
      eyebrow={page.legal ? "Placeholder, not legal text" : "Placeholder page"}
      title={page.title}
      summary={page.summary}
      note="This page is a placeholder. Replace it with reviewed content before launch."
    >
      {page.screen && <ProductScreen id={page.screen} framed className="mt-10 w-full max-w-3xl" />}
      {page.links && (
        <ul className="mt-10 grid w-full max-w-3xl gap-3 text-left sm:grid-cols-2">
          {page.links.map((key) => (
            <li key={key}>
              <Link href={`/info/${key}`} className="flex h-full items-center gap-4 rounded-card border border-white bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
                <span className="flex-1">
                  <span className="block font-semibold text-ink">{infoPages[key].title}</span>
                  <span className="mt-1 block text-sm leading-6">{infoPages[key].summary}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-brand-700" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </SimplePage>
  );
}
