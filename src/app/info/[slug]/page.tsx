import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
    />
  );
}
