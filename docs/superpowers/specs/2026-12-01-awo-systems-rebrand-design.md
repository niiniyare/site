# Awo Systems rebrand & redesign — design doc

## Intent

The project at `/data/data/com.termux/files/home/projects/site` is a Next.js 16 / React 19 / Tailwind 4
marketing site currently branded "Tillora", built as a structural (not visual-asset) replica of
another vendor's site. The owner supplied real logo files (`src/assets/logo-light.png`,
`logo-dark.png`) and a full written brief (reproduced in the task that opened this work) asking for
a complete rebrand to **Awo Systems** — new name, palette, type, layout rhythm, story and content —
so a visitor familiar with the original vendor does not recognise it, while keeping the functional
conventions (header/mega-menu, search, pricing, FAQ, contact, chat widget, product-screen tour)
that already work.

The owner's brief is itself the specification: company description, philosophy copy, ten industry
definitions, page-by-page IA, functional checklist and quality gates are all given verbatim and are
authoritative. This document does not restate all of it; it records the facts the brief leaves open,
which this agent resolved by inspection, and the execution strategy for a single long agentic
session in a Termux/Android CLI environment (no attached browser, no GUI).

## Goals

- Every "Tillora" / "Retail Suite" reference replaced with Awo Systems, consistently, in code, copy,
  metadata, README, `.env.example`, OG image, JSON-LD, alt text, aria labels, file names.
- A new visual identity (palette, type, logo, motif, shape language) sampled from the owner's real
  logo files, not invented from scratch.
- A new, larger information architecture: `/platform`, `/about`, `/industries` + 10
  `/industries/[slug]` pages, rewritten `/faq`, `/contact`, `/sign-in`, `/info/[slug]`, `not-found`.
- A new home page section order and structure per the brief (hero with industry switcher,
  philosophy band, connected-system diagram, industries bento, scroll-story tour, principles, who
  it's for, integrations, plans, outcomes, FAQ, contact).
- New/reskinned product screens (Forecourt, Group overview; existing screens re-themed).
- All functional conventions kept and working: mega menus, mobile sheet, search, accordion,
  contact form with mailto/WhatsApp hand-off, chat widget, reduced motion, skip link, a11y.
- Accurate content: no invented customers/stats/claims; integrations marked Planned/By design;
  Kenyan/EA sample data allowed, never claimed as working integrations.

## Non-goals

- No framework migration, no new runtime dependencies beyond `@fontsource-variable/manrope`.
  `sharp` is not needed — ImageMagick (already present in this shell) does all asset prep.
- No backend/server: the contact form stays a client-side mailto/WhatsApp composer, as now.
- No real customer logos, stock photography of identifiable people, or fabricated metrics.
- No attempt to literally reproduce the original vendor's site being replaced.

## Anti-goals (would make this a failure even if it "renders")

- Looking like a reskinned Tillora: same gradients, same card radii, same section-header pattern,
  same device-bezel screens, same sticky-dual-nav structure.
- Claiming live M-Pesa / KRA eTIMS / EPRA / pump-controller / payment-gateway integration.
- Dead-end CTAs, orphaned nav links, or placeholder pages that aren't clearly labelled as such.
- A plan whose QA section silently claims full Playwright/axe/screenshot coverage that this
  environment cannot actually run, without saying so.

## Constraints (from the brief, copied verbatim where exact)

- Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, lucide-react. No framework
  change. One font package addition; `sharp` only as a devDependency if truly needed (it is not).
- Company name **Awo Systems** / short form **Awo**; tagline **"Let Complexity Find Its Order."**
- Palette structural colours: deep navy ink, royal blue, bright blue/cyan — sampled below.
  Green/orange/red are *sparing* semantic/illustrative accents only (healthy / needs-attention /
  variance), never a rainbow treatment.
- Typography: Manrope (variable, self-hosted via `@fontsource-variable/manrope`) for headings and
  body; italic for the tagline accent only. Remove `@fontsource-variable/inter` and its files.
- No fabricated facts: sample data/illustrative figures must say "Sample"; integrations say
  "Planned" or "By design" only, matching what's actually built (nothing is actually built —
  this is a marketing site with a client-only contact form).
- Every CTA must resolve to a real destination (section, page, mailto, WhatsApp, app URL, or the
  contact form) — no decorative dead buttons.
- Keep accessibility (WCAG AA), keyboard support, no horizontal overflow 320–1920px, reduced-motion
  support, SEO metadata, sitemap, console-clean.
- Env vars stay optional, documented in README and `.env.example`; default placeholder email
  `hello@awosystems.example`.

## Approach decided

There was one real fork here, since the content/IA/visual brief is already fully specified by the
owner: **how to execute a project this size in one continuous agent session.**

**Chosen: phased native execution in this session**, not subagent-driven-development. Reason: almost
every task touches the same shared surface — `globals.css` design tokens, `Button`/`SectionHeading`/
`Backdrop`/`Logo` primitives, `site.ts`, `navigation.ts` — and this session already holds the full
codebase in context after the read-through above. Splitting into fresh per-task subagents would
force each one to re-derive that shared context from scratch (expensive, and risks visual drift
between tasks, e.g. two different ideas of "the card radius"). Native execution keeps one consistent
hand on the design system throughout; typecheck + build run after every phase as the gate before
moving on, and a final fresh-eyes review pass happens at the end of the branch.

**Environment reality that shapes the QA phase:** this session is a Termux/Android CLI shell with no
attached browser, no Chrome extension, and no GUI. Confirmed in this session:
- ImageMagick 7.1.2 is present and sufficient for all logo/favicon/OG asset prep (crop, resize,
  WebP/PNG export, transparency) — no `sharp` dependency needed.
- `npx` only runs via `node $(command -v npx) <pkg>` in this shell (broken shebang otherwise); no
  Chromium/Playwright browser binary is installed, and this is an aarch64 Android sandbox where a
  standard Playwright Chromium download is unlikely to run even if fetched.
- No `claude-in-chrome` or other browser-control tool is connected in this session.

Given that, the brief's Section 8 QA gate (Playwright at 7 breakpoints × axe × screenshots × clean
install) will be delivered as a **written, runnable `qa/` script** (the deliverable the brief asks
for), but this agent cannot itself execute the browser-based parts or capture real screenshots this
session. What this agent *will* run and report honestly: `npm run typecheck`, `npm run build`, a
dependency-free Node link-crawler over the route list, and a manual, section-by-section code review
of every new/changed component against the WCAG and overflow rules (landmarks, labels, focus
handling, `prefers-reduced-motion`, container queries). The final summary will list the
browser-dependent checks (axe run, 4-width screenshots, clean-install-in-fresh-folder) as explicit
owner follow-ups with the exact command to run them, rather than claiming they passed.

## Palette (sampled from the owner's logo files)

Sampled with ImageMagick from `src/assets/logo-light.png` (1536×1024) and `logo-dark.png`
(1672×941):

| Token | Sampled | Chosen token value | Role |
|---|---|---|---|
| Ink / deep navy | `#012247` letters | `#0A2347` | headings, body-dark, "ink" |
| Royal blue | `#0264EC` ribbon swoosh | `#0A5CFF` (base), `#0B4FD1` (pressed/darker) | primary buttons, links |
| Bright blue | `#039FFD` | `#0099FF` | mid accent, hover states |
| Cyan | `#57B9EF`/lighter cyan loop | `#00C2FF` | highlight accent, chart lines |
| Dark bg | `#000A27` (corner, away from glow) | `#041029` | full-bleed navy sections |
| Green (accent) | `#2DB318`/`#7BDA08` | `#2DB52A` (base), `#7ED321` (light) | healthy / reconciled |
| Orange (accent) | `#FB5712`/`#FD4825` (blends toward red in source) | `#FF8A00` | needs-attention |
| Red (accent) | `#F92B32` | `#F2303F` | variance / alert |

All eight tokens land inside or very near the brief's suggested ranges, confirming the brief's
estimates against the real asset rather than guessing blind. Every text/background pairing gets a
contrast check in Phase 2 (see Review Focus in the plan); `#0A5CFF` white-text buttons in particular
get checked and darkened to `#0B4FD1` wherever contrast fails.

## What's left to the builder (this agent, in the plan)

- Exact Tailwind `@theme` token names and values, exact component markup/class changes.
- Exact copy for every new section and all ten industry pages, derived from the brief's company/
  philosophy/industry text but written for the web (plain, calm, no "all-in-one"/"revolutionary").
- The three illustrative engagement tiers' naming (Starter / Growth / Group, per the brief's own
  example) and what's included at each, with no invented prices.
- Ribbon SVG motif construction (tangled-to-straight line), system/org diagrams, scroll-story
  mechanics, side progress rail, Forecourt and Group-overview screens.
- File-by-file sequencing, in the plan document.
