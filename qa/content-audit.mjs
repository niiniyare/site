#!/usr/bin/env node
/**
 * Content audit for the built site. Run after `npm run build`:
 *
 *   node qa/content-audit.mjs
 *
 * Reads every prerendered page in .next/server/app and fails (exit 1) on:
 *  - banned marketing words (B3 voice rules)
 *  - vendor, stack or competitor names (rule 4)
 *  - internal identifiers (rule 5)
 *  - real operators (rule 6)
 *  - the word "Available" used as a status (rule 1: owner only)
 *  - titles over 60 or descriptions over 155 characters, or a page without exactly one <h1>
 *  - product screens without a "Sample data" caption (rule 3)
 *  - "minutes" claims not marked as a design target (rule 2)
 * It also prints repeated sentences that appear on four or more pages, for review.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const appDir = join(root, ".next/server/app");

const rules = [
  ["banned word", /\b(all-in-one|revolutionary|cutting-edge|seamless(ly)?|world-class|next-generation|leverag(e|es|ing)|synerg(y|ies)|unlock(s|ing)?|robust|game-changing)\b/i],
  ["vendor or stack name", /\b(ERPNext|Frappe|Odoo|URY|Veeder-?Root|DOMS|Wayne|Orpak|Sunmi|PAX|Telpo|Gilbarco|Tokheim|SAP|NetSuite|QuickBooks|Xero|Sage|Square|Lightspeed|Toast)\b/],
  ["internal identifier", /\b(D\d{2,3}|FMS-[A-Z]\d+|FRC-\d+|DocTypes?|Desk|fixtures?|SQLC|Wire DI|workspaces?)\b/],
  ["real operator", /\b(Shell|Anika|Maanzoni|Total ?Energies|Rubis|Vivo Energy|Ola Energy)\b/],
  ["status 'Available'", />\s*Available\s*</],
];

/** Brand names allowed only when the same sentence says Planned. */
const plannedOnly = /\b(M-?Pesa|eTIMS|KRA|Airtel Money|MTN MoMo|WhatsApp Business)\b/;

function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return pages(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

/** Visible text plus the attributes people and machines read. */
function text(html) {
  const attrs = [...html.matchAll(/\b(?:alt|aria-label|title|content)="([^"]*)"/g)].map((m) => m[1]);
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const body = html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&#x27;|&apos;/g, "'").replace(/&quot;/g, '"')
    .replace(/\s+/g, " ");
  return `${body} ${attrs.join(" ")} ${ld.join(" ")}`;
}

const failures = [];
const sentences = new Map();
const files = pages(appDir).filter((f) => !f.includes("_not-found") && !f.endsWith("_global-error.html"));

for (const file of files) {
  const route = "/" + relative(appDir, file).replace(/\.html$/, "").replace(/(^|\/)index$/, "");
  const html = readFileSync(file, "utf8");
  const all = text(html);
  const fail = (what, detail) => failures.push(`${route}: ${what}${detail ? ` (${detail})` : ""}`);

  for (const [name, re] of rules) {
    const m = (name === "status 'Available'" ? html : all).match(re);
    if (m) fail(name, m[0].trim());
  }
  const main = text(html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? "");
  for (const s of main.split(/(?<=[.!?])\s+/)) {
    if (plannedOnly.test(s) && !/planned/i.test(s)) fail("brand name outside a Planned statement", s.slice(0, 80));
    if (/\bunder (ten|10) minutes\b/i.test(s) && !/designed/i.test(s)) fail("time claim not worded as a design target", s.slice(0, 80));
    const key = s.trim();
    if (key.length > 60) sentences.set(key, (sentences.get(key) ?? new Set()).add(route));
  }

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.replace(/&amp;/g, "&") ?? "";
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  if (title.length > 60) fail("title over 60 characters", `${title.length}: ${title}`);
  if (description.length > 155) fail("description over 155 characters", String(description.length));
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail("expected one <h1>", String(h1));

  const markup = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const figures = (markup.match(/<figure[\s>]/g) ?? []).length;
  const captions = (markup.match(/data-sample/g) ?? []).length;
  if (figures !== captions) fail("product screen without a Sample data caption", `${figures} screens, ${captions} captions`);
  if (/Design target/.test(all) === false && /under ten minutes/i.test(all)) fail("design target shown without its label");
}

const repeated = [...sentences].filter(([, routes]) => routes.size >= 4)
  .filter(([s]) => !/^(Book a demo|Contact sales|© )/.test(s));

console.log(`Audited ${files.length} pages.`);
if (repeated.length) {
  console.log(`\nSentences on four or more pages (review for repetition; shared header, footer and menu text is expected):`);
  for (const [s, routes] of repeated.slice(0, 25)) console.log(`  ${routes.size}x  ${s.slice(0, 110)}`);
}
if (failures.length) {
  console.error(`\n${failures.length} problem(s):`);
  for (const f of failures) console.error("  " + f);
  process.exit(1);
}
console.log("\nContent audit passed.");
