import { site } from "@/config/site";
import { moduleBySlug, modules, statusOf } from "@/content/modules";
import { ogImage, ogSize } from "@/lib/ogImage";

export const alt = `${site.name} module overview`;
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => modules.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const m = moduleBySlug((await params).slug)!;
  return ogImage({ title: m.headline, subtitle: m.name, label: statusOf(m.slug) });
}
