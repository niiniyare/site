# Changelog

## Layout, phone and claims fixes from the site review

Verified from CI screenshot artifacts and the Playwright/axe suite: the
development host is Termux/Android, where Playwright refuses to start
("Unsupported platform: android") and the Chromium it downloads needs glibc
libraries Termux does not package. CI is therefore where this work is looked
at as well as tested — `qa/visual.spec.ts` captures the pages and CI uploads
them.

### Side gutter (the 1280px bug)

- `container` in `src/components/ui/SectionHeading.tsx` no longer resets its
  padding to zero at `xl`. `max-w-7xl` is exactly 80rem, so that reset removed
  the gutter completely at a 1280px viewport: the logo, headings, cards and
  buttons sat on the screen edge. Content left edge at 1280px: **0px to 40px**;
  at 1366px **43px to 83px**.
- One definition everywhere. The phone and tablet header row had its own,
  tighter padding scale and never lined up with the sections under it; it now
  uses the same container, with the bottom border moved to the outer wrapper so
  it stays full-bleed. `/faq` dropped its one-off override.
- New gutter test at 1024, 1279, 1280, 1281, 1366, 1440 and 1920px. The
  existing overflow test could only ever catch an element *wider* than the
  viewport, never a missing gutter, which is why the bug shipped.

### Phones

- Gutter 8px to **20px** (24px from `sm`, 40px from `lg`), through the same
  container: sections, header row, mobile menu, action bar and search panel.
- 44px touch targets for the header "Sign in" link and the mobile menu rows.
- **Product screens are readable.** They are drawn on a fixed 960x600 canvas
  and scaled to fit, which at 390px meant a scale of about 0.35 and text about
  3px tall. Below `md` each screen now shows only its focus region, and the
  crop drops the fixed-canvas machinery altogether — no aspect ratio, no
  transform, no container query — so text renders at exactly its authored size
  at every phone width rather than at the mercy of a scale factor. What to hide
  is derived from the markup (anything that neither is nor contains the element
  marked `data-focus`), so one marker per screen is enough and no hand-measured
  rectangle can drift out of step with the layout. Tables keep only the columns
  that carry the point. The whole screen is one tap away in a native
  `<dialog>`; the "Sample data" caption is in both. Tablet and desktop render
  exactly as before.

### A shorter home page

- Section padding 80/96/112px to 60/80/96.
- Product tour: five stacked cards, each carrying its own screen, become one
  tabbed panel showing one screen at a time.
- Integrations: six cards on phones behind an accessible "Show all ten
  connections" button. The cards stay in the markup, so the desktop grid is
  untouched and nothing is hidden from search or from a phone with JavaScript
  off.
- Leads that restated the heading above them are trimmed.
- A test holds the page under 17,000px at 390px and 13,500px at 1440px.

### Smaller visual fixes

- **Hero ribbon** was drawn with `preserveAspectRatio="slice"`, so the
  composition was cropped to its box and all that showed was a vertical sliver
  of coloured arcs cut off against the product window — it read as a rendering
  bug. It uses `meet` now and is drawn for the job: tangled at the left,
  passing behind the window, resolving into one line that runs off the right
  edge, which is what makes the occlusion read as deliberate.
- **Industries bento.** Ten tiles in a plain three-column grid left Healthcare
  alone on the last row. A 2x2 hero, two tiles two columns wide and seven
  single cells is 15 cells, exactly five full rows of three — the only
  arrangement of three featured and seven standard tiles that tiles a
  three-column grid with no hole. Two columns on tablet, one on phones. A test
  probes every cell for holes.
- **Product tour on desktop** expands only the step being read and collapses
  the rest to one line, so the sticky screen and the text stay in view
  together; the list ran about 2,000px against a 400px screen.
- **Hero switcher** label "I RUN A" to "I run a…".

### Claims

- Present-tense statements about what the product does, for a product whose
  every module is In development, reworded as design intent across the home
  page, the site description (which travels into every page's meta, Open Graph,
  Twitter card and Organization JSON-LD with no status chip beside it), the FAQ
  (whose answers become FAQPage JSON-LD, where a visual status chip does not
  travel), the platform page, the about page and the footer.
- `npm run claims` now also registers public copy outside `modules.ts` — 82
  rows with file, line, wording, whether it reads as a behaviour claim and
  whether the owner must confirm it.
- No status changed. Nothing is marked Available.

### Tooling

- `npm run typecheck:qa` checks `qa/` and `playwright.config.ts`, which
  `tsconfig.json` excludes because Next does not compile them. Until now the QA
  suite's own code was type-checked by nothing.
- CI uploads the Playwright report, test results and screenshots (14 days) and
  prints page weight and request counts at 390 and 1440px from a real browser.


## Modules, module pages and light / dark / system theme

### Fixes (phone screenshots)

- Header logo no longer cropped: new light and dark wordmark exports with padding and a fixed
  402 x 160 aspect ratio (`scripts/brand-assets.mjs`), checked at 28 to 40px in both themes.
- Mobile menu: a group no longer repeats its own name as a label; descriptions are short
  (60 characters at most) and wrap instead of being cut off; the Contact / Book a demo bar sits
  below the scrolling list (never on top of it) with `env(safe-area-inset-bottom)` padding.
- `devIndicators: false`, so the dev badge cannot cover fixed UI.
- The chat button's green "online" dot is gone: nobody is online behind it.

### Theme

- System (default), Light and Dark, stored under `awo-theme`, applied before first paint by a
  head script, following the OS live and syncing across tabs; no-JS dark through the media query.
- All colour moved to semantic tokens in `globals.css` (see README, "Theme"); no hex values in
  components. Product screens have their own tokens. Navy bands stay navy and distinct from the
  dark page. `ThemeToggle` (radio group with arrow keys) in the header, mobile menu and footer.

### Modules

- `src/content/modules.ts` and `status.ts`: ten modules in three groups, each with a status.
  Nothing is "Available".
- `/platform`: diagram, module explorer filtered by need, industries x modules matrix.
- `/platform/[slug]`: thirteen-section module page with breadcrumb and FAQ JSON-LD and its own OG
  image; added to the sitemap, search (modules and every capability), footer and contact topics
  (`?topic=module-<slug>`).
- Home: the diagram shows the real modules with links and status; the product tour covers point of
  sale, shift close, wetstock, finance and the group view; new "Modules at a glance" band;
  integrations come from the Connections module, with no brand names.
- Industry pages: "Modules used" strip, statuses on the detail cards, and industry-specific parts
  without source documents listed as Planned.
- Ten new product screens: shift close, tank reconciliation, exception register, customer
  statement, stock count, kitchen display, station comparison, audit trail, offline till,
  integration inbox. Every screen is captioned "Sample data".

### Quality

- Playwright runs in three theme setups; new tests for module pages, explorer, mobile menu fixes,
  header logo, theme toggle, live OS change, cross-tab sync, pre-paint attributes, cold dark load,
  no-JS dark, and axe with overlays open.
- `qa/content-audit.mjs`, `scripts/claims-register.mjs` (`docs/content-claims.md`),
  `qa/screenshots.mjs` (`docs/screenshots/`).
- Owner design documents live in `docs/source/`, git-ignored because the repository is public.
- Performance, production build, local server, median of three loads (uncompressed bytes):
  home JS 583 KB to 679 KB, home total 1134 KB to 1324 KB, home LCP about 190 ms in both;
  /platform JS 583 KB to 700 KB. The increase is the module content shipped to the client
  components (diagram, explorer, contact topics).

## Build tooling and CI

- `scripts/run.mjs` replaces hardcoded `next dev --webpack` / `next build --webpack` with a
  platform check: `--webpack` is added only on Termux/Android (where Next's default bundler needs a
  native binary some Termux installs don't have); a normal computer gets Next's own default. `next
  start` never gets the flag, since it rejects it outright. `npm run dev`/`build`/`start`/
  `typecheck` and the equivalent `make` targets both resolve to this one script.
- `scripts/fix-shebangs.mjs` auto-corrects a real, previously-undocumented-in-code Termux bug: a
  `#!/usr/bin/env node` shebang fails outright on Termux installs with no `/usr/bin/env`, breaking
  `node_modules/.bin/*` **and the global `npm`/`npx` launchers themselves** — confirmed directly in
  this project's own dev sandbox, where bare `npm`/`npx` had been unusable all session until this
  fix. It's idempotent and a no-op on any other platform, wired into `postinstall` and every
  relevant `make` target.
- `Makefile` — `make help` lists every target (install, dev, build, start, typecheck, audit,
  qa-links, qa-browser, qa, clean); the npm-dependent targets invoke npm via `node <resolved npm
  path>` rather than bare `npm`, so they work even on a fresh Termux checkout before the shebang fix
  has had a chance to run.
- `@playwright/test` and `@axe-core/playwright` added as devDependencies, with a
  `playwright.config.ts` pointing at `qa/`, so `qa/site.spec.ts` (written but unexecuted in the
  rebrand work) is now actually runnable. Confirmed directly that it still cannot run inside this
  project's Termux/Android sandbox — Playwright itself refuses with `Unsupported platform: android`,
  not merely a missing Chromium binary.
- `.github/workflows/ci.yml` — on every push and PR to `main`: typecheck, build, `npm audit
  --omit=dev` in one job; a second job builds, starts the production server, runs the dependency-free
  link crawl, and runs the full Playwright/axe suite against it on a real Ubuntu runner — the
  environment this project's own sandbox could never provide.

## Awo Systems rebrand

Full rebrand and redesign from "Tillora" (a structural prototype of a retail-software vendor's
site) to **Awo Systems**. Summary of what changed:

### Brand
- Name/tagline: Tillora → **Awo Systems** / **"Let Complexity Find Its Order."**
- Real logo assets processed from the owner's supplied artwork (`design/source/`) into optimized
  light/dark lockups, a header-only crop, a ribbon-mark icon, and favicon/apple-icon/OG image —
  replacing the placeholder SVG mark.
- Palette replaced wholesale: the old indigo/sky-blue/lavender scale is gone, in favour of royal
  blue, deep navy and cyan as structural colours, with green/orange/red used sparingly as
  semantic accents (healthy/needs-attention/variance), sampled directly from the logo files.
- Typeface swapped from Inter to Manrope.

### Visual identity
- New signature motif: a reusable `Ribbon` SVG component (the logo's looped ribbon, resolving into
  a line), used as hero background art, a section divider and the 404 illustration.
- Replaced the diagonal sky-to-lavender hero gradient, translucent circles, glass frame and
  centred play button; replaced the eyebrow-dot + 44px-heading + split-lead section header pattern;
  replaced 4px-radius buttons and 12/16px card radii with fully-rounded pills and 20px cards;
  replaced the dual sticky header/section-nav with one sticky header and a slim side progress rail;
  replaced the dark device-bezel product screens with a flat, hairline-bordered window.

### Information architecture
- New routes: `/platform`, `/about`, `/industries` and ten `/industries/[slug]` pages (generated
  from one `industries.ts` data file).
- Home page rebuilt in a new section order: hero with an industry switcher, a navy philosophy band,
  a connected-system diagram, an industries bento grid, a scroll-driven product tour, principles,
  "who it's for," integrations, plans, outcomes, FAQ, contact.
- Removed: the dismissible announcement bar, the old dual sticky section nav, the play-button
  slideshow, the fake testimonial marquee, the guided-onboarding section and its hand-drawn
  illustration, and five shop-specific guide pages that didn't fit the new ERP positioning.

### Content
- Company, philosophy and industry copy rewritten from the owner's source text for the web.
- No invented customers, logos, testimonials, awards, stats, prices or working-integration claims.
  Every integration is labelled "Planned" or "By design"; sample figures stay visibly sample.
- Pricing section drops the invented KES/USD figures and currency switch for three unpriced
  engagement tiers with a "talk to us for a quote" CTA.

### Product screens
- Dashboard, point of sale and report screens recoloured to the new palette and flattened.
- Added a **Forecourt** screen (pump readings, tank dip-vs-book variance chips, shift close) and a
  **Group overview** screen (consolidated subsidiaries and branches).

### Fixes found along the way
- `npm start` was broken (`next start` doesn't accept the `--webpack` flag `next build`/`next dev`
  take) — fixed in `package.json`.
- The header lost its stickiness when the old dual sticky-nav (which supplied it) was removed —
  restored as `sticky top-0` directly.
- An early draft of the per-industry FAQ wired the accordion with a no-op toggle, which would have
  made every question but the first a dead control — given its own working open/close state before
  it shipped.
- `ProductTour`'s scroll-story disabled its step-tracking entirely under `prefers-reduced-motion`,
  which would have frozen the desktop tour on step one forever — content swapping isn't itself
  motion, so the observer now stays active regardless of that setting.
