# Awo Systems marketing website

A responsive marketing site for **Awo Systems** — "Let Complexity Find Its Order." — built with
Next.js, TypeScript, Tailwind CSS and Lucide icons. It keeps the layout and interaction patterns of
an earlier structural prototype (header, mega menus, search, FAQ, contact handoff, product-screen
tour) but the brand, palette, type, information architecture, copy, screens and artwork are new and
specific to Awo.

## Run it

Requires Node 20.9 or newer.

```bash
make install   # or: npm install
make dev       # or: npm run dev        — http://localhost:3000
make build     # or: npm run build
make start     # or: npm start          — serves the build from `make build`
make typecheck # or: npm run typecheck
make help      # list every target
```

`npm run dev`/`build`/`start`/`typecheck` and the equivalent `make` targets both resolve to the
same platform-aware scripts in `scripts/`: on Termux/Android they pass `--webpack` to `next dev`/
`next build` (the default bundler needs a native binary that some Termux installs don't have;
`next start` never accepts `--webpack`, so it's never added there), and on a normal computer no
flag is added, leaving Next's own default bundler in charge. `make` targets and the `postinstall`
hook also run `scripts/fix-shebangs.mjs`, which auto-corrects a real Termux bug: a `#!/usr/bin/env
node` shebang fails outright on Termux installs that don't symlink `/usr/bin/env` to the standard
path, breaking `node_modules/.bin/*` and even the global `npm`/`npx` launchers themselves. The fix
is idempotent and a no-op everywhere else, so it's safe to leave wired into every target.

## Settings

Copy `.env.example` to `.env.local`. Values are read at build time, so rebuild after a change.

| Variable | Effect when unset |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Share links and SEO addresses point to localhost. Set it before launch |
| `NEXT_PUBLIC_APP_URL` | Sign in opens an explanation page; Book a demo opens the contact form |
| `NEXT_PUBLIC_SALES_EMAIL` | `hello@awosystems.example` is shown, which receives nothing |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp asks the visitor to pick a contact |
| `NEXT_PUBLIC_PHONE` | The call options open the contact form instead |
| `NEXT_PUBLIC_SOCIAL_*` | The footer shows share buttons instead of profile links |

## Where things live

```
src/config/site.ts       brand name, tagline, contacts
src/content/              modules, statuses, navigation, home-page content, industries, FAQ, info placeholders, search
src/components/ui/        buttons, headings, Ribbon motif, backdrops, accordion, logo
                          (SectionHeading.tsx also exports the one page `container`)
src/components/layout/    header, mega menus, mobile sheet, progress rail, chat widget, footer
src/components/sections/  one file per home-page section
src/components/screens/   product screens drawn in HTML with sample data (one kit in primitives.tsx)
src/components/platform/  module explorer and industries x modules matrix
src/app/                  routes: /, /platform(/[slug]), /about, /industries(/[slug]), /faq, /contact, /sign-in, /info/[slug]
src/app/globals.css       theme tokens (light and dark), radius, shadow and motion
src/lib/theme.ts          theme modes, storage key and the blocking head script
src/assets/fonts/         Manrope font file for the social share image (see LICENSE there)
public/brand/             processed logo/icon exports used by the Logo component and metadata
design/source/            the owner's original logo files, untouched
scripts/                  runner, Termux fix, logo exports (brand-assets.mjs), claims register (claims-register.mjs)
qa/                       link crawler, Playwright/axe suite, content audit, screenshot capture
                          (visual.spec.ts captures for review, page-weight.mjs measures)
docs/                     content-claims.md (generated), screenshots/, source/ (owner documents, git-ignored)
Makefile                  `make help` for every target
.github/workflows/ci.yml  CI: typecheck, build, audit, link crawl, Playwright + axe
```

### The page gutter

`container` in `src/components/ui/SectionHeading.tsx` is the single definition of the page
gutter, used by the header, every section and the footer so the three always line up:

```
mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-10
```

20px on phones, 24px from `sm`, 40px from `lg`, and the padding is never removed at any width —
`max-w-7xl` (80rem) alone caps the content. It used to end in a reset to zero padding at `xl`,
which, because the cap is *exactly* 1280px, took the gutter away completely at a 1280px viewport:
the logo, headings, cards and buttons sat on the screen edge. If a width ever needs a different
gutter, change it here rather than adding a one-off override to a page, and keep the phone/tablet
header row (`data-header-inner` in `Header.tsx`) on the same constant. `qa/site.spec.ts` measures
the gutter at 1024, 1279, 1280, 1281, 1366, 1440 and 1920px, and the phone widths separately; the
overflow test cannot catch a *missing* gutter, only an oversized element.

### Product screens on phones

Screens in `src/components/screens/` are drawn at a fixed logical size (960x600)
and scaled to fit with a container-query transform, so they behave like
screenshots while staying crisp HTML. That works down to tablet width; at 390px
the scale is about 0.35 and the smallest text renders at roughly 3px.

Below `md` each screen therefore shows only its **focus region** — the one panel
that carries the point, marked `data-focus` in the screen's markup. The crop
does not scale a rectangle: it drops the fixed-canvas machinery altogether (no
aspect ratio, no transform, no container query), so text renders at exactly the
size it is authored at, at every phone width. Which parts to hide is derived
from the markup rather than listed per screen — anything that neither is nor
contains the focus region — so marking one element is enough, and a screen that
is restructured later cannot fall out of step with a hardcoded rectangle. See
`.screen.crop` in `src/app/globals.css`.

To add or move a focus region: put `focus` on the `Panel` (or `data-focus` on
any element) that should survive the crop, and give any table inside it a
`phone={{ keep, template }}` so it drops to two or three columns. Text inside
the crop must be at least 11px as rendered; `qa/site.spec.ts` measures this at
390px on the home page and every module page and names anything too small.
`ScreenDialog` adds the "Tap to see the full screen" control and the native
`<dialog>` holding the whole screen, with the "Sample data" caption in both.
Tablet and desktop rendering is unchanged by all of this.

### Editing the logo or palette

The real Awo Systems logo files are kept untouched in `design/source/`. Everything the site
actually renders is derived from them into `public/brand/` (light/dark lockups, the header-only
"Awo" crop, the ribbon-mark icon). To change the logo, replace the files in `design/source/` and
run `node scripts/brand-assets.mjs` (uses `sharp`, already installed with Next). It writes
light- and dark-surface versions of the header wordmark and the full lockup to `public/brand/`.

### Editing content

- Brand name, tagline, contact fallbacks: `src/config/site.ts`
- Home-page section copy and data: `src/content/home.ts`
- The ten industries (titles, copy, FAQ, related links): `src/content/industries.ts`
- Site-wide navigation and footer links: `src/content/navigation.ts`
- FAQ: `src/content/faq.ts`
- Placeholder pages (privacy, terms, security, status, careers, partners, guides):
  `src/content/info.ts`

## Theme: System, Light and Dark

The visitor picks System (default), Light or Dark with the toggle in the header, the mobile menu
and the footer. The choice is stored in `localStorage` under `awo-theme` (`system`, `light` or
`dark`); every access is wrapped in try/catch. A blocking script in `<head>` (`src/lib/theme.ts`)
sets `data-theme` (resolved: `light` or `dark`) and `data-theme-mode` (the choice) on `<html>`
before the first paint, so there is no flash. In System mode the page follows the OS live, and
open tabs follow each other through the `storage` event. With JavaScript off, a
`prefers-color-scheme: dark` media query gives the dark theme.

### Tokens

All colour lives in `src/app/globals.css` as CSS variables, defined once for light in `:root` and
once for dark in its `@variant dark` block, and exposed as Tailwind utilities through
`@theme inline`. Components use only these utilities, never hex values. The only literal colours
are in the logo files, the OG image (`src/lib/ogImage.tsx`) and the Ribbon art tokens.

| Group | Variables | Utilities |
|---|---|---|
| Page | `--bg`, `--bg-tint`, `--surface`, `--surface-2`, `--scrim` | `bg-bg`, `bg-bg-tint`, `bg-surface`, `bg-surface-2`, `bg-scrim` |
| Lines | `--border`, `--border-strong` | `border-line`, `border-line-strong` |
| Text | `--text`, `--text-body`, `--text-muted` | `text-ink`, `text-body`, `text-muted` |
| Accent | `--accent`, `--accent-hover`, `--accent-text`, `--on-accent`, `--accent-soft`, `--accent-line` | `bg-accent`, `text-accent-text`, `text-on-accent`, ... |
| Status | `--status-ok`, `--status-warn`, `--status-bad` | `text-ok`, `bg-warn/15`, `text-bad`, ... |
| Focus and selection | `--focus`, `--selection` | used by the base styles |
| Inverse (navy bands, same in both themes) | `--inverse-from/-via/-to`, `--inverse-text`, `--inverse-muted`, `--inverse-accent`, `--inverse-line`, `--inverse-glow`, `--inverse-glow-2` | `bg-inverse-band`, `text-inverse-*`, `border-inverse-line` |
| Product screens | `--screen-bg`, `--screen-panel`, `--screen-line`, `--screen-grid`, `--screen-ink`, `--screen-text`, `--screen-muted`, `--screen-active`, `--screen-on-active`, `--screen-hero`, `--screen-hero-text`, `--screen-chart`, `--screen-on-chart`, `--screen-chart-2`, `--screen-chart-soft`, `--screen-chart-3` | `bg-screen`, `text-screen-ink`, ... |
| Shadows | `--shadow-card`, `--shadow-lift`, `--shadow-frame` (rings and glows in dark) | `shadow-card`, ... |
| Ribbon art | `--ribbon-green/-orange/-red/-cyan/-royal` | Ribbon SVG only |

Dark page background is `#041029`; the navy bands use a lighter navy gradient with glow curves so
they stay distinct from it. Every text pair is checked for WCAG AA in both themes.

**Adding a colour:** add the variable to `:root` and to the `@variant dark` block, map it in
`@theme inline` as `--color-<name>: var(--<name>)`, then use `bg-<name>` / `text-<name>`. Check
contrast in both themes (the axe run in `qa/site.spec.ts` does this on every route).

## Modules and statuses

`src/content/modules.ts` is the one source for the ten modules: menu entries, home diagram, module
explorer, matrix, search, footer, sitemap, contact topics and the `/platform/[slug]` pages all come
from it. Groups: **Core** (ERP core, Finance, Inventory, Business intelligence, Multi-branch and
groups, Data ownership), **Sales and operations** (Point of sale, Restaurant and kitchen, Forecourt
management) and **Connections**.

Statuses are set in `src/content/status.ts` only:

| Module | Status |
|---|---|
| ERP core, Finance, Inventory, Business intelligence, Multi-branch, Data ownership | In development |
| Point of sale (offline retail core; pharmacy, services, click-and-collect, self-checkout Planned) | In development |
| Restaurant and kitchen (recipes and food cost Planned) | In development |
| Forecourt management (manual operations; money integrations, handheld, devices, shop and car wash Planned) | In development |
| Connections | Planned |

Nothing is marked **Available**: that is for the owner to set, in `status.ts` for a module or with
a `status` on a capability group or capability in `modules.ts`. "By design" marks connections that
are part of the design with nothing to switch on (scanners, printers, browser screens).

### Claim sources

Every product claim is traced to the owner's design documents in `docs/source/` (git-ignored: the
repository is public) or to company text already in the repo. `npm run claims` regenerates
`docs/content-claims.md`, listing each claim with its status and source section.
`npm run audit:content` checks the built pages for banned words, vendor names, internal
identifiers, real operators, "Available", title and description length, one `<h1>` per page, the
"Sample data" caption on every product screen and the "Design target" wording.

## Forms

The form is on `/contact`. There is no server and nothing is stored. It validates in the browser,
then offers a `mailto:` or WhatsApp link with the message filled in. The visitor sends it. To
collect enquiries yourself, add a server action or API route in `ContactForm.tsx`, with spam
protection and a reviewed privacy policy.

## Before launch

- [ ] Check that "Awo Systems" is free to use (trademark, company name, domain).
- [ ] Confirm the final logo files in `design/source/` are the ones to ship; re-derive `public/brand/`
      if the owner supplies a revised version.
- [ ] Replace the drawn product screens in `src/components/screens/` with real Awo ERP screenshots,
      or confirm the sample data stays clearly labelled as sample.
- [ ] Set a real pricing model (or keep "talk to us for a quote") — `src/components/sections/Pricing.tsx`
      and `src/content/home.ts`'s `plans` currently carry no invented prices.
- [ ] Replace the "Customer stories coming soon" placeholder in `Outcomes.tsx` with real, consented
      stories once they exist.
- [ ] Decide which industries to lead with in the header's Industries menu and the home bento grid,
      if all ten shouldn't carry equal weight.
- [ ] Review every status in `src/content/status.ts` and `src/content/modules.ts`; promote items to
      "Available" only when they are built and supported.
- [ ] Copy `pos-ecosystem-design-guide.md` into `docs/source/` and re-check the point of sale and
      restaurant claims in `docs/content-claims.md` against it.
- [ ] Decide which tax authority systems and mobile money brands to name (as Planned) per country.
- [ ] Confirm hosting, backup, export and certification wording before adding any (none is made).
- [ ] Re-run `npm run audit:content` and `node qa/screenshots.mjs` after content changes.
- [ ] Set real support hours and contact details — `src/components/layout/ChatWidget.tsx` and the
      `NEXT_PUBLIC_*` env vars (phone, WhatsApp, sales email).
- [ ] Write the placeholder pages in `src/content/info.ts`, including privacy and terms.
- [ ] Test in Safari, Firefox and on real phones.

## Quality checks

```bash
npm run typecheck:qa    # type-check qa/ and playwright.config.ts (tsconfig.json excludes them)
make audit        # or: npm audit --omit=dev
make qa-links      # a real, dependency-free crawl of every internal link against a running server
make qa-browser     # the full Playwright/axe suite — needs a real browser host (see below)
make qa            # both of the above
npm run audit:content   # content rules on the built pages (after npm run build)
npm run claims          # regenerate docs/content-claims.md
node qa/screenshots.mjs # refresh docs/screenshots/ against a running server
```

The Playwright suite runs in three theme setups (OS light, OS dark, and a stored dark choice on a
light OS): every route at 320 to 1920px for overflow and console errors, axe on every route and with
the mega menu, search, mobile menu and chat open, the mobile menu fixes, the header logo, the theme
toggle (pointer, keys, persistence, live OS change, cross-tab sync, attributes before paint, cold
dark load, no-JS dark) and every module page. If the bundled Chromium cannot run on a machine,
set `PW_CHROMIUM_PATH` to another Chromium binary.

`qa-links` only needs built-in `fetch`, so it runs anywhere, including this project's own
Termux/Android dev sandbox — confirmed: 33 internal paths, zero broken links. `qa-browser` installs
Chromium and runs `qa/site.spec.ts` (every route at 320–1920px: no overflow, no console errors, axe
`wcag2a`/`wcag2aa`/`wcag21aa`/`wcag22aa`/`best-practice`, and the full interactive-feature
checklist). It cannot run inside Termux/Android — confirmed directly: Playwright itself refuses
with `Unsupported platform: android`, not just a missing-Chromium guess — but it runs in
`.github/workflows/ci.yml` on every push and pull request against `main`, where a normal Linux
runner provides the browser this sandbox can't.

## Known behaviour

- "Talk to us" lists ways to reach the team. It is not a live chat.
- Every product screen is hand-drawn HTML with invented sample data, not a screenshot.
- On a slow or constrained host, `npm run build` can return before the build has
  finished writing `.next/`. If `npm start` reports "Could not find a production
  build", wait for `.next/BUILD_ID` and `.next/prerender-manifest.json` to exist
  and start it again. CI is unaffected.
