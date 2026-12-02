import { questions } from "./faq";
import { industries } from "./industries";
import { infoPages } from "./info";
import { moduleHref, modules } from "./modules";
import { menuGroups, sectionNav } from "./navigation";

export interface SearchEntry {
  title: string;
  tag: "Page" | "Section" | "Industry" | "Question" | "Module" | "Capability";
  description: string;
  href: string;
}

function build(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  const seen = new Set<string>();
  const add = (entry: SearchEntry) => {
    // Capabilities share their module page's anchor, so they are told apart by title
    const key = entry.tag === "Capability" ? `${entry.title}|${entry.href}` : entry.href;
    if (seen.has(key)) return;
    seen.add(key);
    entries.push(entry);
  };
  for (const m of modules) {
    add({ title: m.name, tag: "Module", description: `${m.short} ${m.headline}`, href: moduleHref(m.slug) });
    for (const g of m.capabilities)
      for (const c of g.items)
        add({ title: c.title, tag: "Capability", description: `${m.name}: ${c.benefit}`, href: `${moduleHref(m.slug)}#capabilities` });
  }
  for (const groups of Object.values(menuGroups))
    for (const link of groups.flatMap((g) => g.links))
      add({ title: link.label, tag: "Page", description: link.description ?? "", href: link.href });
  for (const industry of industries)
    add({ title: industry.title, tag: "Industry", description: industry.capability, href: `/industries/${industry.slug}` });
  for (const [slug, page] of Object.entries(infoPages))
    add({ title: page.title, tag: "Page", description: page.summary, href: `/info/${slug}` });
  for (const { id, label } of sectionNav)
    add({ title: label, tag: "Section", description: "On the home page", href: `/#${id}` });
  for (const { id, q, a } of questions) add({ title: q, tag: "Question", description: a, href: `/faq#faq-${id}` });
  return entries;
}

export const searchEntries = build();

/** Every typed word must appear somewhere in the entry; title matches rank first. */
export function search(query: string): SearchEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return searchEntries.slice(0, 6);
  return searchEntries
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const all = `${title} ${entry.tag} ${entry.description}`.toLowerCase();
      return { entry, hit: words.every((w) => all.includes(w)), score: words.filter((w) => title.includes(w)).length };
    })
    .filter((r) => r.hit)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((r) => r.entry);
}
