#!/usr/bin/env node
/**
 * Dependency-free link crawler. Starts no server itself — point it at a
 * running `next start` (or `next dev`) instance and it walks every internal
 * link reachable from the home page, reporting any non-2xx response.
 *
 * Usage:
 *   npm run build && npm start &   # or: npm run dev &
 *   node qa/crawl-links.mjs http://localhost:3000
 */

const base = process.argv[2] ?? "http://localhost:3000";
const origin = new URL(base).origin;

const seen = new Set();
const queue = ["/"];
const broken = [];
let checked = 0;

function normalize(href, from) {
  if (!href) return null;
  if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) return null;
  try {
    const url = new URL(href, origin + from);
    if (url.origin !== origin) return null; // external links aren't this crawler's job
    url.hash = "";
    return url.pathname + url.search;
  } catch {
    return null;
  }
}

function extractLinks(html, from) {
  const links = new Set();
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const path = normalize(m[1], from);
    if (path) links.add(path);
  }
  return links;
}

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  checked++;

  let res;
  try {
    res = await fetch(origin + path);
  } catch (err) {
    broken.push({ path, status: `fetch failed: ${err.message}` });
    continue;
  }
  if (!res.ok) {
    broken.push({ path, status: res.status });
    continue;
  }
  const html = await res.text();
  for (const next of extractLinks(html, path)) {
    if (!seen.has(next)) queue.push(next);
  }
}

console.log(`Crawled ${checked} internal paths from ${origin}.`);
if (broken.length) {
  console.log(`${broken.length} broken link(s):`);
  for (const b of broken) console.log(`  ${b.path} -> ${b.status}`);
  process.exit(1);
}
console.log("No broken internal links found.");
