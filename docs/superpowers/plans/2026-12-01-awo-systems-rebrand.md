# Awo Systems Rebrand & Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this
> plan task-by-task (native, single-session execution — see "Approach decided" in the spec: the
> design system is shared across nearly every task, so a fresh subagent per task would re-derive
> that shared context every time). Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand and redesign the Tillora marketing site as Awo Systems — new identity, palette,
type, IA, content and product screens — while keeping every existing functional convention working.

**Architecture:** Same Next.js 16 App Router project, same component/content/lib folder shape. New
design tokens replace old ones in `globals.css`; new content files replace/extend
`src/content/*`; new routes are added under `src/app/`; existing interactive components
(Header, Accordion, ContactForm, search, product screens) are restyled and partially restructured
in place rather than rewritten from zero, since their behaviour is already correct and tested by
hand during the original build.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, lucide-react,
`@fontsource-variable/manrope` (new). No other new runtime dependency. ImageMagick (already present
in this shell) does all logo/icon/OG asset prep — no `sharp`.

**Spec:** `docs/superpowers/specs/2026-12-01-awo-systems-rebrand-design.md` (and the full owner
brief it references) — read both before starting; this plan does not restate their content, only
sequences it.

## Global Constraints

- Company name **Awo Systems** / short **Awo**; tagline **"Let Complexity Find Its Order."** — every
  "Tillora" and "Retail Suite" replaced everywhere (code, copy, metadata, README, `.env.example`,
  OG image, JSON-LD, alt text, aria labels, file names), including the `README.md` reference to
  `dukatrack.com`.
- No new dependency except `@fontsource-variable/manrope`; remove `@fontsource-variable/inter` and
  its files. No `sharp`.
- Palette tokens (decided, sampled from the real logo files):
  `ink #0A2347` · `royal #0A5CFF` (pressed `#0B4FD1`) · `cyan #00C2FF` · `dark-bg #041029` ·
  `green #2DB52A` (light `#7ED321`) · `orange #FF8A00` · `red #F2303F`.
- Shape language: cards `20px` radius, buttons fully rounded pills, inputs `12px` radius, hairline
  borders not heavy shadows.
- No invented facts: no customers/logos/testimonials/awards/stats/certifications/prices/uptime/
  integration claims. Every illustrative figure says "Sample"; every integration says "Planned" or
  "By design". Never claim M-Pesa/KRA eTIMS/EPRA/pump-controller/payment-gateway as working.
- Every CTA resolves to something real (section, page, mailto, WhatsApp, app URL, contact form).
- Keep WCAG AA, keyboard support, no horizontal overflow 320–1920px, `prefers-reduced-motion`
  support, SEO metadata, sitemap, console-clean, skip link.
- Dropped content (decided in builder-check): `guide-pos`, `guide-erp`, `guide-mobile-money`,
  `guide-stock`, `wholesale` guide pages and their nav links are removed; Resources menu keeps a
  single honest **Guides** placeholder ("no guides published yet", matching the Blog/Careers
  pattern). Retired `/info/industries|retail|pharmacy|wholesale|restaurant` get no redirects — they
  404 via the existing `not-found` page once superseded by `/industries/[slug]`.
- OG image (decided in builder-check): register the Manrope variable buffer at **one** weight only;
  differentiate name vs. tagline by size/colour/italic, not by a second weight or package.
- This shell cannot run a real browser (no Chromium, no Playwright browser binary, no
  `claude-in-chrome` connection). `npm run typecheck`, `npm run build`, and a dependency-free Node
  link-crawler are what this plan actually executes for QA; the `qa/` Playwright script is written
  as the spec's deliverable but is an owner/CI follow-up to run, not something this plan claims ran.

## Review Focus

- **Env vars absent** (no `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_PHONE`
  set): every new CTA that depends on them (industry-page CTAs, plan CTAs, platform-page CTAs) must
  fall back the same way `TrialLink`/`SignInLink`/`ChatWidget` already do today — checked per task
  that adds a new CTA, not just in the components that already handle it.
- **Direct URL to a retired slug** (`/info/industries`, `/info/wholesale`, etc.): must 404 cleanly
  via `not-found`, not crash `generateStaticParams`/`dynamicParams: false`. Checked in the Task that
  edits `src/content/info.ts`.
- **`prefers-reduced-motion`**: the Ribbon draw-in, scroll-story, scroll-reveal and progress rail
  must all have a static, still-usable fallback — checked per task that adds motion, not only in a
  final pass.
- **A hero industry-switcher tab with no matching screen/value-statement data** (future content
  edit drops an entry): rendering must not crash — the component indexes by the switcher's own data
  array, never by a separately-maintained id, checked in the Hero task.
- **An `/industries/[slug]` link to a sibling industry that doesn't exist** (typo in `related`
  arrays): since this is `generateStaticParams`-driven with `dynamicParams: false`, a bad slug in
  `related` must be caught by `npm run build` (which resolves every static param), not just
  eyeballed — checked in the industries content task by confirming the build log is clean.

---

## Phase A — Brand foundation

### Task 1: Logo and icon assets

**Files:**
- Create: `design/source/logo-light.png`, `design/source/logo-dark.png` (copies of the owner's
  originals, untouched)
- Create: `public/brand/logo-light.png`, `public/brand/logo-light.webp`,
  `public/brand/logo-dark.png`, `public/brand/logo-dark.webp`, `public/brand/logo-header.png` (compact
  lockup, legible at ~28px tall, no tagline), `public/brand/icon-512.png` (square ribbon-mark crop
  only)
- Modify/Create (Next.js file-convention icons under `src/app/`): `src/app/icon.png` (or replace
  `icon.svg` with a PNG per the real ribbon mark — see step 3), `src/app/apple-icon.png`
- Delete: `src/app/icon.svg` (replaced by the real mark)

- [ ] **Step 1:** Using ImageMagick (`magick`), crop and background-clean the ribbon-mark corner of
  `src/assets/logo-light.png` into a transparent square (`-fuzz`/`-transparent white` or
  `-alpha extract` on the near-white background, verified with `identify` that no white halo
  remains at the edge), save as `public/brand/icon-512.png` (512×512) and derive
  `src/app/apple-icon.png` (180×180) and `src/app/icon.png` (32×32, plus Next's default favicon
  convention) from it.
- [ ] **Step 2:** Crop/compose `public/brand/logo-header.png`: the "Awo Systems" wordmark only (no
  tagline line), transparent background, sized so it reads clearly at 28px tall (test by resizing
  down with `magick -resize x28` and visually checking legibility of "Awo" and "Systems").
- [ ] **Step 3:** Produce full transparent-background `logo-light` (navy-on-transparent, for white
  surfaces) and `logo-dark` (white-on-transparent, for navy surfaces) exports in both `.png` and
  `.webp`, at a width around 480px, into `public/brand/`.
- [ ] **Step 4:** Verify every exported PNG has true alpha transparency (no white/navy halo) by
  checking `magick identify -verbose <file> | grep Alpha` reports an alpha channel, and visually
  confirming a sample pixel just outside the glyph edge is fully transparent, not near-white/near-navy.
- [ ] **Step 5:** Commit: `git add design/source public/brand src/app/icon.png src/app/apple-icon.png`
  (and `git rm src/app/icon.svg`), commit message about adding real Awo Systems brand assets.

### Task 2: Logo component, favicon metadata, OG image font fix

**Files:**
- Modify: `src/components/ui/Logo.tsx`
- Modify: `src/app/opengraph-image.tsx`
- Delete: `src/assets/logo-light.png`, `src/assets/logo-dark.png` (now duplicated/superseded by
  `design/source/` + `public/brand/`, per Task 1 — keep only one canonical copy)

**Interfaces:**
- Consumes: `public/brand/logo-header.png`, `public/brand/logo-dark.png` from Task 1.
- Produces: `Logo({ variant?: "light" | "dark"; className?: string })` — `variant` defaults to
  `"light"` (navy-on-white, for the white header/footer-chip) with `"dark"` selecting the white
  wordmark for navy surfaces (e.g. a future dark-surface use); callers in Header/Footer pass no
  prop today and get the default.

- [ ] **Step 1:** Rewrite `Logo` to render `next/image` with `public/brand/logo-header.png` (light)
  or the dark variant, explicit width/height (compute from the real asset's aspect ratio), and
  `alt="Awo Systems"`, wrapped in the existing `Link href="/"` with `aria-label="Awo Systems home"`.
- [ ] **Step 2:** In `opengraph-image.tsx`, replace the `src/assets/fonts/inter-*` reads with one
  Manrope static buffer (see Task 3 for where the variable font file lives) registered at a single
  weight; redesign the layout to use the real palette (`#0A2347`/`#0A5CFF` gradient or solid navy)
  and render "Awo Systems" plus the italic tagline using size/colour/italic for hierarchy, not a
  second weight. Update `alt` (already derived from `site.tagline`, no change needed there).
- [ ] **Step 3:** `git rm src/assets/logo-light.png src/assets/logo-dark.png`; commit.

### Task 3: Palette, typography and global tokens

**Files:**
- Modify: `package.json` (remove `@fontsource-variable/inter`, add `@fontsource-variable/manrope`)
- Delete: `src/assets/fonts/inter-latin-400-normal.woff`, `inter-latin-600-normal.woff`,
  `src/assets/fonts/LICENSE` (replace with Manrope's own, if `@fontsource-variable/manrope` ships
  one at a known path — reference it in place rather than copying, or copy it if it ships inside
  `node_modules` so `opengraph-image.tsx` has a stable local path to read from)
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx` (font import)

- [ ] **Step 1:** `npm uninstall @fontsource-variable/inter && npm install @fontsource-variable/manrope`.
- [ ] **Step 2:** Locate the Manrope variable `.woff2` (and a usable static instance if the package
  ships `latin` static cuts alongside the variable file — check `node_modules/@fontsource-variable/manrope`)
  for `opengraph-image.tsx` to read via `node:fs`; copy whatever static/variable file is needed into
  `src/assets/fonts/` (mirroring the current Inter pattern) with its licence file.
- [ ] **Step 3:** In `globals.css`, replace the `--font-sans` value with `"Manrope Variable", ui-sans-serif, system-ui, sans-serif`
  and replace the full `@theme` colour block with the decided palette tokens: `--color-ink: #0A2347`,
  `--color-royal: #0A5CFF`, `--color-royal-pressed: #0B4FD1`, `--color-cyan: #00C2FF`,
  `--color-deep: #041029` (dark full-bleed background, replacing the old `--color-deep`),
  `--color-ok: #2DB52A`, `--color-ok-light: #7ED321`, `--color-warn: #FF8A00`, `--color-danger: #F2303F`.
  Keep a `--color-brand-*` scale if Tailwind utility classes elsewhere still reference `brand-50`…
  `brand-950` (they do, heavily) — redefine the whole scale so every existing `brand-700`/`brand-950`
  usage resolves to a shade of the new royal/ink blue rather than the old indigo, so later phases
  that haven't been touched yet don't look broken mid-way. Update radii: `--radius-card: 1.25rem`
  (20px), keep an `--radius-pill: 999px` and `--radius-input: 0.75rem` (12px) token for later use.
- [ ] **Step 4:** In `layout.tsx`, swap `import "@fontsource-variable/inter"` for
  `import "@fontsource-variable/manrope"`.
- [ ] **Step 5:** Run `npm run typecheck && npm run build`; fix any resulting errors (missing font
  file path, stale `inter` reference). Visually sanity-check by grepping for `inter` (case-insensitive)
  across `src/` to confirm nothing references the old font package or files.
- [ ] **Step 6:** Commit.

### Task 4: Brand config and env rebrand

**Files:**
- Modify: `src/config/site.ts`
- Modify: `.env.example`

- [ ] **Step 1:** In `site.ts`, set `name: "Awo Systems"`, `tagline: "Let Complexity Find Its Order."`,
  `description` to a one-paragraph rewrite of the company text from the spec ("Awo Systems brings
  order, clarity and simplicity to how businesses operate…", trimmed to meta-description length),
  default email fallback `"hello@awosystems.example"`. Leave the rest of the module's shape (env
  reads, `whatsappHref`) unchanged — it already works and needs no behaviour change.
- [ ] **Step 2:** Update `.env.example` comments that mention the old brand name if any (currently
  generic — check and adjust only where brand-specific).
- [ ] **Step 3:** Run `npm run typecheck`; commit.

---

## Phase B — Design system and layout shell

### Task 5: Ribbon motif component

**Files:**
- Create: `src/components/ui/Ribbon.tsx`

**Interfaces:**
- Produces: `Ribbon({ variant: "hero" | "divider" | "empty"; className?: string })` — pure SVG,
  `aria-hidden`, no image assets. `"hero"` is a larger tangled-to-straight motif for hero/section
  backgrounds; `"divider"` a thin horizontal variant; `"empty"` a centred illustrative mark for
  404/empty states. Consumed by Hero, Backdrop-replacement surfaces, and `not-found.tsx` in later
  tasks.

- [ ] **Step 1:** Build the SVG paths (tangled loops on one side resolving into a straight line) in
  the royal/cyan/green/orange/red palette tokens, as `stroke` paths with `pathLength` set so a
  `stroke-dashoffset` CSS transition can draw them in.
- [ ] **Step 2:** Add a CSS animation in `globals.css` (`@keyframes ribbon-draw`) driving
  `stroke-dashoffset` from full length to 0 over ~900ms, gated the same way the existing
  `prefers-reduced-motion` block already disables `.animate-*` utilities (add `.animate-ribbon` to
  that disabling rule, or give the animation `animation: none` inside the existing reduced-motion
  media query).
- [ ] **Step 3:** Commit.

### Task 6: Core UI primitives restyle

**Files:**
- Modify: `src/components/ui/Button.tsx`
- Modify: `src/components/ui/SectionHeading.tsx`
- Modify: `src/components/ui/Backdrop.tsx`
- Modify: `src/components/ui/Accordion.tsx`
- Modify: `src/components/ui/SimplePage.tsx`

- [ ] **Step 1:** `Button.tsx`: change `base` to a fully-rounded pill (`rounded-full`), update
  `variants` to the decided roles — primary royal pill (`bg-royal text-white hover:bg-royal-pressed`,
  contrast-checked), navy/`outline` secondary (navy outline), `white`/`ghostLight` for on-dark
  surfaces (unchanged roles, new colours). Remove any variant that no longer has a design-system
  role (e.g. `sky`, `glass`) once Phase D sections stop referencing them — for now, keep names
  stable and only recolour, so earlier-restyled components don't break before later tasks touch
  their callers.
- [ ] **Step 2:** `SectionHeading.tsx`: replace the "eyebrow dot + 44px H2 + split lead" layout the
  brief calls out as a previous-site pattern — keep the `Eyebrow`/heading/lead *data* shape (so every
  section file that calls `<SectionHeading eyebrow title lead>` keeps working), but change the
  visual composition: drop the small coloured dot-eyebrow style for a label in the new type system
  (e.g. an italic tagline-style accent line instead of a dot+caps eyebrow), and change `headingClass`
  tracking/size to the new display-heading treatment (larger, tighter tracking, Manrope weight).
- [ ] **Step 3:** `Backdrop.tsx`: replace the `surface` gradient map (`hero`/`tint`/`plain`/`dark`)
  with the new system — light/cool-grey flat or very subtle tint for light sections, and a navy
  `dark` tone using `--color-deep` with blue glow curves (radial/linear gradients plus the
  `Ribbon` component layered in, not plain translucent circles). Keep the same `tone` prop names so
  every section file's `<Backdrop tone="...">` call keeps compiling; swap what each tone renders.
- [ ] **Step 4:** `Accordion.tsx`: update border/radius classes to the new `rounded-card` (20px) and
  `royal`-based open-state border/icon colours in place of `brand-300`/`sky-*`.
- [ ] **Step 5:** `SimplePage.tsx`: update to the new heading/button classes (inherits from Steps 1–2
  automatically via shared classes; only touch anything hard-coding an old colour utility directly).
- [ ] **Step 6:** `npm run typecheck`; commit.

### Task 7: Header redesign

**Files:**
- Modify: `src/components/layout/Header.tsx`
- Modify: `src/components/layout/MegaMenu.tsx`
- Delete: `src/components/layout/AnnouncementBar.tsx`
- Modify: `src/app/layout.tsx` (remove `AnnouncementBar` usage — confirm it's not imported there;
  it's rendered from `src/app/page.tsx` today, so also touched in Task 24)

**Interfaces:**
- Consumes: new `mainNav`/`menuGroups` shape from Task 9 (Platform, Industries, Solutions by size
  (optional), Resources, Company).
- Produces: unchanged public shape (`Header` takes no props); internal `Panel` state machine,
  focus-return and outside-click/Escape handling are **preserved as-is** — only markup/classes and
  the set of menu ids change.

- [ ] **Step 1:** Collapse the current two-row mobile/tablet header markup and the desktop one-row
  markup into the spec's **single-row sticky header** on desktop: logo left, nav centre
  (`justify-center` nav block instead of left-aligned after the logo), and a right cluster of
  `Contact` link + a `buttonClass("navy", ...)` **"Book a demo"** pill (replacing "Try for free" as
  the header's primary CTA per the brief's header spec — `TrialLink` still exists and is used
  elsewhere). Keep the existing `xl:` breakpoint split between desktop-row and phone/tablet markup,
  the same `toggle`/`close`/focus-management logic, and the same `aria-expanded`/`aria-controls`
  wiring — only the visual row composition changes.
- [ ] **Step 2:** Delete `AnnouncementBar.tsx` and its import from wherever it's rendered (Task 24
  removes it from `page.tsx`).
- [ ] **Step 3:** Update `MegaMenu.tsx`'s panel components (`ProductsPanel` → `PlatformPanel`,
  plus a new `IndustriesPanel`, keep `ResourcesPanel`/`CompanyPanel` shape) to read from Task 9's
  navigation data instead of the old `productColumns`/`learnLinks`/etc. names, restyled with the new
  card/hairline classes from Task 6. Keep the same `panels` lookup/`MegaMenu({ menu })` interface so
  `Header.tsx`'s `mega` rendering call doesn't change.
- [ ] **Step 4:** `npm run typecheck`; commit.

### Task 8: Mobile menu, footer, chat widget, progress rail

**Files:**
- Modify: `src/components/layout/MobileMenu.tsx`
- Modify: `src/components/layout/Footer.tsx`
- Modify: `src/components/layout/ChatWidget.tsx`
- Delete: `src/components/layout/SectionNav.tsx`
- Create: `src/components/layout/ProgressRail.tsx`
- Modify: `src/components/layout/ShareRow.tsx` (only if a colour/class needs updating; logic
  unchanged)

**Interfaces:**
- Produces: `ProgressRail()` — no props, desktop-only (`hidden lg:block` or similar), reads the same
  `sectionNav`-shaped list (renamed in Task 9) of `{ id, label }`, renders a fixed-position vertical
  column of dots at the right edge with a visually-hidden-until-hover/focus label per dot, keyboard
  focusable (`<a href="#id">` per dot, in document order, same scrollspy approach `SectionNav`
  already implements — reuse its `IntersectionObserver`/scroll-position logic, just restyle from a
  horizontal sticky bar to a vertical dot rail and drop its own CTA buttons, which the brief's new
  header already carries).

- [ ] **Step 1:** Restyle `MobileMenu.tsx`'s `<details>` groups to the new card/hairline look; content
  changes (menu entries) come from Task 9, not this step.
- [ ] **Step 2:** Restyle `Footer.tsx`: navy glow surface (via `Backdrop`'s new `dark` tone treatment
  or the same gradient tokens directly), new column titles if Task 9 renames any, pill CTAs from
  Task 6.
- [ ] **Step 3:** Restyle `ChatWidget.tsx` to the new palette/pill shapes; keep all existing
  behaviour (open/close, outside-click, Escape via the parent `onKeyDown`, env-driven contacts)
  untouched.
- [ ] **Step 4:** Write `ProgressRail.tsx` by adapting `SectionNav.tsx`'s scroll-tracking `useEffect`
  (active-section detection) into a vertical, label-on-hover/focus dot list; delete `SectionNav.tsx`.
  Make it render `null` (or `hidden`) below the `lg` breakpoint per the brief ("desktop only").
- [ ] **Step 5:** `npm run typecheck`; commit.

### Task 9: Navigation content rewrite

**Files:**
- Modify: `src/content/navigation.ts`

- [ ] **Step 1:** Replace `productColumns`/`productFooter`/`learnLinks`/`guideLinks`/
  `organisationLinks`/`connectLinks`/`productLabel`/`mainNav`/`menuGroups` with the brief's header
  structure: **Platform** (ERP core, Finance, Inventory, Business intelligence, Multi-branch, Data
  ownership — links to `/platform#...` anchors built in Task 25), **Industries** (ten items grouped,
  linking to `/industries/[slug]`, built in Task 27), **Resources** (Guides placeholder, FAQ,
  Security, Status), **Company** (About, Partners, Careers, Contact). "Solutions by size" is marked
  optional in the brief — omit it (simpler IA, nothing in the content source populates it distinctly
  from Plans) and note the omission in the final summary.
- [ ] **Step 2:** Replace `sectionNav` with the new home-page section id list in the brief's order
  (hero isn't its own rail stop; start at `philosophy` through `faq`/`contact`), used by
  `ProgressRail`.
- [ ] **Step 3:** Replace `footerColumns`/`legalLinks` with columns matching the new IA (Platform,
  Industries, Company, Trust/legal), dropping links to removed guide pages.
- [ ] **Step 4:** `npm run typecheck` (will show every file still importing an old export name —
  fix each call site in the remaining Phase B/D/E tasks as they're reached; if typecheck surfaces
  call sites this task doesn't own, leave a one-line TODO list in the commit message rather than
  reaching into unrelated files early).
- [ ] **Step 5:** Commit.

---

## Phase C — Content data

### Task 10: Home content data rewrite

**Files:**
- Modify: `src/content/home.ts`

- [ ] **Step 1:** Replace every export with data for the brief's new sections: hero industry-switcher
  entries (`{ id, label, screenId, valueStatement }` for Fuel station / Retail & wholesale /
  Restaurant / Distribution / Services — `screenId` pointing at an existing or Task 31 screen id),
  philosophy-band copy (three promises: Less effort / More clarity / Your data, your control, each
  with one supporting sentence from the spec's philosophy text), connected-system diagram data
  (`erpCore` label + domain modules: operations, finance, inventory, business intelligence, each
  with a one-line description for hover/focus highlight and the accessible text list), principles
  (Accessible technology / Practical administration / Data ownership, one sentence + icon each),
  who-it's-for org-diagram sample data (group → subsidiaries → branches, labelled Sample),
  integrations tools (rename/recategorise the existing `tools` array's categories to payments/tax/
  devices/messaging/banking, all `"Planned"` or `"By design"`), plans (`starter`/`growth`/`group`
  tiers, no price field — replace `price: Record<Currency, number>` with a `features` list only and
  a `ctaLabel: "Talk to us for a quote"`), outcomes before/after pairs, and the
  "Customer stories coming soon" placeholder copy. Delete `currencies`/`Currency`/`announcement`/
  `setupQuotes`/`setupTrack`/`setupStats`/`setupPillars`/`setupPoints`/`stories`/`toolFilters`'s old
  labels/`showcase` (superseded by the scroll-story step list built in this task) — replace
  `showcase` with the scroll-story's step list (dashboard, point of sale, forecourt and wetstock,
  stock and purchasing, finance and reports, branches), each with `{ id, label, icon, screen, title,
  text, points }` as today, but `screen` now includes the new `forecourt`/`branches` (group overview)
  ids from Task 31.
- [ ] **Step 2:** Leave `heroPoints`/`steps`/`features` only if a later task still wants that exact
  shape for the diagram or principles section; otherwise fold their data into the new exports from
  Step 1 and delete the old names. Decide per-export as you write Phase D section components —
  it's fine for this task to over-produce slightly and for Phase D tasks to delete what they don't
  use, since content and section markup are being rewritten together.
- [ ] **Step 3:** `npm run typecheck` (expect failures in section files not yet rewritten — that's
  expected and resolved by Phase D).
- [ ] **Step 4:** Commit.

### Task 11: Industries content data

**Files:**
- Create: `src/content/industries.ts`

- [ ] **Step 1:** Define `Industry = { slug, title, capability, heroLead, connects: string[], steps:
  [string, string, string], screen: ScreenId, related: string[] /* slugs */, faq: { q: string; a:
  string }[] /* 2–3 items */, depth?: { heading: string; sections: { title: string; text: string }[]
  } }` and populate all ten from the brief's industry list verbatim for `title`/`capability`,
  with web-rewritten `heroLead`/`connects`/`steps`/`faq` kept plain and specific (no hype words).
  Give Petroleum & Energy, Retail & Wholesale and Restaurants & Food Service a populated `depth`
  field (forecourt: pump readings, tank dips, wetstock variance, shift close; retail: till, price
  lists, branch stock, supplier purchasing; restaurant: menu, table/QSR orders, kitchen tickets,
  recipe costing) — every number in that depth content labelled "Sample data" in the copy itself,
  not just visually.
- [ ] **Step 2:** Each `related` array must list only slugs that exist in this same file (the Review
  Focus item on this) — self-check by construction, confirmed later by `npm run build` resolving
  every `generateStaticParams` entry in Task 27.
- [ ] **Step 3:** Commit (this file has no consumer yet; Task 27 wires it up — commit anyway so the
  content is checkpointed on its own).

### Task 12: FAQ, info pages and search content rewrite

**Files:**
- Modify: `src/content/faq.ts`
- Modify: `src/content/info.ts`
- Modify: `src/content/search.ts` (only if its generic builder doesn't already pick up the new
  `navigation.ts`/`info.ts`/industries — see Step 3)

- [ ] **Step 1:** Rewrite `questions`/`faqShortcuts` in `faq.ts` for Awo: platform scope, data
  ownership, industries covered, integrations status (Planned/By design, matching Phase-E content),
  staff access/roles, getting started — same `{ id, topic, q, a }` shape, same hash-link convention.
- [ ] **Step 2:** Rewrite `infoPages` in `info.ts`: drop `guide-pos`, `guide-erp`,
  `guide-mobile-money`, `guide-stock`, `wholesale`, `retail`, `pharmacy`, `restaurant`, `industries`
  (all superseded by `/industries/[slug]` or dropped per the Global Constraints decision); keep and
  reword `about`? — no, `/about` becomes a full page in Task 26, so remove `about` from
  `infoPages` too if it would collide with the new route; keep `partners`, `guides` (new, single
  honest placeholder replacing the five dropped guide pages), `careers`, `blog`, `security`,
  `privacy`, `terms`, `legal`, `status`, each reworded for Awo in the same short placeholder voice
  the file already uses ("no roles are listed here yet", etc., kept honest).
- [ ] **Step 3:** Check `search.ts`'s `build()` function still produces a sensible index once
  `navigation.ts` (Task 9), `info.ts` (this task) and `industries.ts` (Task 11) have changed shape —
  it currently only walks `menuGroups` + `infoPages` + `sectionNav` + `questions`; add a loop over
  `industries` (from Task 11) so industry pages are searchable, per the brief's "search must index
  industries, platform pages, FAQ and sections."
- [ ] **Step 4:** `npm run typecheck`; commit.

---

## Phase D — Home page sections

Each task below both rewrites one or more section component files and deletes any file it fully
supersedes. All sections consume Task 10/11's content and Task 6's restyled primitives; use
`Backdrop`, `Ribbon`, `buttonClass`, `SectionHeading`/`Eyebrow` consistently rather than inventing
parallel styling per section.

### Task 13: Hero with industry switcher

**Files:**
- Modify: `src/components/sections/Hero.tsx`
- Delete: `src/components/sections/TourPlayer.tsx` (the play-button slideshow the brief explicitly
  removes — "No play button")

**Interfaces:**
- Consumes: Task 10's hero industry-switcher array, `ProductScreen` (existing), `Ribbon` (Task 5).

- [ ] **Step 1:** Build an ARIA `tablist`/`tab`/`tabpanel` segmented control ("I run a: Fuel station
  / Retail & wholesale / Restaurant / Distribution / Services") following the same roving-tabindex +
  arrow-key pattern `Showcase.tsx` already uses for its tab strip (reuse that pattern rather than
  inventing a new one), selecting state that swaps the `ProductScreen id` and a one-line value
  statement below the headline.
- [ ] **Step 2:** Headline "Let complexity find its order." + short paragraph + primary CTA
  `TrialLink` relabelled **"Book a demo"** + secondary `Link` to `/#industries` "Explore industries".
  Background: `Ribbon variant="hero"` behind a full-bleed light-to-white canvas, replacing the old
  `Backdrop tone="hero"` gradient/circles entirely.
- [ ] **Step 3:** Delete `TourPlayer.tsx` and its import from `Hero.tsx`.
- [ ] **Step 4:** `npm run typecheck`; commit.

### Task 14: Philosophy band

**Files:**
- Create: `src/components/sections/Philosophy.tsx`

- [ ] **Step 1:** Navy full-bleed section (`Backdrop tone="dark"` + `Ribbon variant="divider"`):
  "Let Complexity Find Its Order." heading, three-column promise row (Less effort / More clarity /
  Your data, your control), each with the spec's supporting sentence.
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 15: Connected-system diagram

**Files:**
- Create: `src/components/sections/ConnectedSystem.tsx`

- [ ] **Step 1:** Build the ERP-core-plus-orbiting-modules diagram: a central "ERP core" node and
  module nodes (operations, finance, inventory, business intelligence) connected by ribbon-style SVG
  connector lines; hovering/focusing a module highlights its connector and shows its one-line
  description. Provide the same information as a plain list in a visually-hidden (`sr-only`) or
  always-visible-on-mobile text block so the interaction has a non-interactive equivalent (brief:
  "Accessible text alternative").
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 16: Industries bento grid

**Files:**
- Create: `src/components/sections/Industries.tsx`
- Delete: `src/components/sections/Overview.tsx` (fully superseded — its "path of a sale"/feature
  grid content doesn't exist in the new IA)

**Interfaces:**
- Consumes: Task 11's `industries` array.

- [ ] **Step 1:** Bento grid of all ten industries (lucide icon + capability line + `Link` to
  `/industries/[slug]`), with Petroleum & Energy, Retail & Wholesale and Restaurants & Food Service
  rendered as larger tiles (e.g. `sm:col-span-2` or `row-span-2` within a CSS grid) carrying a touch
  more copy than the other seven.
- [ ] **Step 2:** Delete `Overview.tsx`; remove its import from `page.tsx` (final cleanup happens in
  Task 24, but remove the now-dead import here too if it causes a typecheck failure before then).
- [ ] **Step 3:** `npm run typecheck`; commit.

### Task 17: Product tour scroll-story

**Files:**
- Create: `src/components/sections/ProductTour.tsx`
- Delete: `src/components/sections/Showcase.tsx` (superseded — its tab-strip pattern is reused inside
  `Hero.tsx`'s switcher per Task 13, but the section itself is replaced by the scroll-driven version)

**Interfaces:**
- Consumes: Task 10's scroll-story step list, `ProductScreen`.
- Produces: keeps the `SHOWCASE_EVENT`/hash-based external-link-to-tab convention `Showcase.tsx`
  used (`src/lib/events.ts`), so existing `/#inside-...`-style deep links (now pointed at this
  section's ids) keep working — rename the hash prefix in this task's markup and in every
  `href="/#inside-..."` caller found via a repo-wide check at the end of this task.

- [ ] **Step 1:** Build a sticky-screen-while-text-scrolls layout on `lg:` and above: an
  `IntersectionObserver`-driven (or scroll-position-driven) active-step index, a sticky `ProductScreen`
  on one side, and step text blocks scrolling past on the other, each step updating the screen `id`.
  Add a keyboard fallback (the steps are focusable and Enter/Space or just tabbing through them
  updates the active screen, not only scroll position) and a `prefers-reduced-motion` path that
  disables scroll-jacking/sticky behaviour.
- [ ] **Step 2:** On mobile (`<lg`), render as stacked cards, each with its own screen, no sticky
  behaviour (matches the brief: "on mobile it becomes stacked cards with each screen").
- [ ] **Step 3:** Grep the repo for `/#inside-` and `SHOWCASE_EVENT` usage outside `Showcase.tsx`
  (e.g. `MegaMenu.tsx`'s featured-guide block, `Overview.tsx` — already deleted) and update any
  surviving caller to the new section/hash ids this task defines.
- [ ] **Step 4:** Delete `Showcase.tsx`.
- [ ] **Step 5:** `npm run typecheck`; commit.

### Task 18: Principles section

**Files:**
- Create: `src/components/sections/Principles.tsx`

- [ ] **Step 1:** Three columns (Accessible technology / Practical administration / Data ownership),
  each one concrete sentence + lucide icon, from Task 10's data. No stats, no claims beyond what's
  actually true of this site/product design.
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 19: Who Awo is for

**Files:**
- Create: `src/components/sections/WhoItsFor.tsx`

- [ ] **Step 1:** Copy block on multi-department/location/activity/subsidiary organisations, plus a
  small illustrative org diagram (group → subsidiaries → branches, pure SVG/CSS, sample labels
  visibly marked "Sample").
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 20: Integrations and compliance

**Files:**
- Modify: `src/components/sections/Integrations.tsx`

- [ ] **Step 1:** Restyle to the new palette/shape (pill filter buttons, 20px cards, hairline
  borders) and recategorise to payments / tax invoicing / devices & IoT / messaging / banking, each
  card's status badge reading "Planned" or "By design" (never "Live"), sourced from Task 10's
  reshaped `tools` data. Keep the existing filter-button-group + `aria-pressed` + `role="status"`
  announced-count behaviour exactly as-is — only the data and visuals change.
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 21: Plans section

**Files:**
- Modify: `src/components/sections/Pricing.tsx`

- [ ] **Step 1:** Remove the currency `fieldset`/`format()`/`currencies` usage entirely (no real
  prices exist). Rename the section's visible heading/copy to "engagement tiers by size" framing,
  render Task 10's three tiers (Starter/Growth/Group) each as a card listing what's included, and
  change every tier's CTA button to a single consistent **"Talk to us for a quote"** `ContactLink`
  (topic can stay `plan-${id}`, already defined in `src/lib/contact.ts`'s `topics`).
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 22: Outcomes / "Why Awo" section

**Files:**
- Create: `src/components/sections/Outcomes.tsx`
- Delete: `src/components/sections/Testimonials.tsx`

- [ ] **Step 1:** Build a "what changes" before/after comparison (fragmented systems vs. one
  connected system — two columns or a split list) plus a clearly labelled placeholder slot:
  "Customer stories coming soon." No marquee, no invented quotes.
- [ ] **Step 2:** Delete `Testimonials.tsx` and remove its import from `page.tsx` (final removal in
  Task 24 if not already gone).
- [ ] **Step 3:** `npm run typecheck`; commit.

### Task 23: FAQ and contact+CTA sections

**Files:**
- Modify: `src/components/sections/Faq.tsx`
- Modify: `src/components/sections/Contact.tsx`
- Delete: `src/components/sections/Setup.tsx`, `src/components/sections/QuoteSlider.tsx`,
  `src/components/sections/SupportPanel.tsx` (all superseded — the brief's section 9 doesn't include
  a guided-onboarding section, and the hand-drawn headset illustration doesn't fit the new identity)

- [ ] **Step 1:** Restyle `Faq.tsx` to the new primitives (it already reuses `Accordion`/
  `SectionHeading`, both restyled in Task 6 — mostly a copy/colour pass, confirm the "Still deciding?"
  side-card's shortcuts match Task 12's new FAQ ids).
- [ ] **Step 2:** Restyle `Contact.tsx` to a navy-glow surface per the brief ("Contact + final CTA on
  a navy glow surface") — change its light-card treatment to `Backdrop tone="dark"` + white/outline
  buttons, keep its WhatsApp/email/phone row logic unchanged.
- [ ] **Step 3:** Delete `Setup.tsx`, `QuoteSlider.tsx`, `SupportPanel.tsx` and their imports.
- [ ] **Step 4:** `npm run typecheck`; commit.

### Task 24: Assemble the home page

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1:** Replace the section import/order with the brief's order: Hero, Philosophy,
  ConnectedSystem, Industries, ProductTour, Principles, WhoItsFor, Integrations, Pricing, Outcomes,
  Faq (which already renders `Contact` internally, per the existing pattern — confirm Task 23 kept
  that nesting or adjust here if Contact should instead sit between Outcomes and Faq per the brief's
  numbered order; the brief lists FAQ as 11 and Contact as 12, so swap `Faq`'s internal `<Contact />`
  for a top-level `<Contact />` after `<Faq />` if that reads better — decide and note which, in the
  commit message). Add `<ProgressRail />` once (it's fixed-position, so placement in the tree doesn't
  matter, but keep it alongside `Header`/`Footer`-level persistent UI for clarity — consider moving
  it to `layout.tsx` instead of `page.tsx` if it should appear on every page, not just home; the
  brief's `sectionNav` concept was home-page-only, so keep `ProgressRail` home-page-only too unless a
  later task finds another page that needs it).
- [ ] **Step 2:** Remove the `AnnouncementBar`/`SectionNav` imports (already deleted components).
- [ ] **Step 3:** `npm run typecheck && npm run build`; fix any remaining import errors from earlier
  phase tasks' deletions.
- [ ] **Step 4:** Commit.

---

## Phase E — Other pages and product screens

### Task 25: `/platform` page

**Files:**
- Create: `src/app/platform/page.tsx`

- [ ] **Step 1:** Build sections for ERP core, Finance, Inventory, Business intelligence,
  Multi-branch, Data ownership (matching the Platform mega-menu's anchors from Task 9), reusing
  `SectionHeading`/`Backdrop`/`SimplePage`-style layout primitives rather than inventing new page
  chrome. Add `export const metadata` with canonical `/platform`.
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 26: `/about` page

**Files:**
- Create: `src/app/about/page.tsx`

- [ ] **Step 1:** Build the philosophy + "who we are" page from the brief's company/philosophy
  source text (rewritten for the web, meaning kept), ending with the "One connected system. Less
  effort. Greater clarity." closing line. `export const metadata` with canonical `/about`.
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 27: Industries index and `[slug]` pages

**Files:**
- Create: `src/app/industries/page.tsx`
- Create: `src/app/industries/[slug]/page.tsx`

**Interfaces:**
- Consumes: Task 11's `industries` array.

- [ ] **Step 1:** `industries/page.tsx`: an index reusing the bento-grid presentation (extract a
  shared grid-tile component from Task 16 if duplicating markup, or just call the same presentational
  pieces) listing all ten with links to their `[slug]` pages.
- [ ] **Step 2:** `industries/[slug]/page.tsx`: `generateStaticParams` from `industries`,
  `dynamicParams = false` (same pattern as `src/app/info/[slug]/page.tsx`), `generateMetadata` per
  industry, and a page body with hero, "what it connects" list, three workflow steps, a
  `ProductScreen` using the industry's `screen` id, related industries (linking by slug — this is
  where a bad slug in Task 11's `related` arrays would surface as a build failure), 2–3 FAQ items
  (reuse `Accordion` or a simpler static Q&A list), and a CTA. For the three depth industries, render
  the extra `depth.sections` content block.
- [ ] **Step 3:** Run `npm run build` specifically to confirm every `related` slug resolves (Review
  Focus item) — if any 404/broken-link surfaces, fix `industries.ts` (Task 11 file), not this page.
- [ ] **Step 4:** Commit.

### Task 28: Contact, FAQ and sign-in pages restyle

**Files:**
- Modify: `src/app/contact/page.tsx`
- Modify: `src/app/faq/page.tsx`
- Modify: `src/app/sign-in/page.tsx`

- [ ] **Step 1:** Update copy/branding strings only (headings, metadata descriptions) — layout stays
  on `SimplePage`/existing composition, now inheriting Task 6's restyled primitives automatically.
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 29: `/info/[slug]` placeholders restyle

**Files:**
- Modify: `src/app/info/[slug]/page.tsx` (only if its markup needs a class/shape update beyond what
  `SimplePage` already inherits)

- [ ] **Step 1:** Confirm the page renders correctly against Task 12's trimmed `infoPages` map
  (fewer `links` cross-references now that guide pages are gone — update any `links: [...]` array in
  `info.ts` that referenced a deleted slug, which should already be handled by Task 12 but is worth
  reconfirming here since this is where it would visibly break).
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 30: `not-found` page with Ribbon

**Files:**
- Modify: `src/app/not-found.tsx`

- [ ] **Step 1:** Add `Ribbon variant="empty"` to the existing `SimplePage`-based 404, as the
  brief's empty-state use of the motif.
- [ ] **Step 2:** `npm run typecheck`; commit.

### Task 31: Product screens — reskin and new screens

**Files:**
- Modify: `src/components/screens/primitives.tsx`
- Modify: `src/components/screens/DashboardScreen.tsx`
- Modify: `src/components/screens/PosScreen.tsx`
- Modify: `src/components/screens/ReportScreen.tsx`
- Modify: `src/components/screens/data.ts`
- Modify: `src/components/screens/ProductScreen.tsx`
- Create: `src/components/screens/ForecourtScreen.tsx`
- Create: `src/components/screens/GroupOverviewScreen.tsx`

**Interfaces:**
- Produces: `ScreenId` (in `ProductScreen.tsx`) extended with `"forecourt"` and `"group"` (or
  reusing/renaming the existing `"branches"` id for the group-overview screen if that's the better
  fit — decide based on whether "branches" in `data.ts`'s `reports` already covers what "Group
  overview" needs, or whether a genuinely new consolidated-subsidiaries view is needed; the brief
  distinguishes "Multiple shops"/branches from a new "Group overview," so prefer adding a distinct
  `"group"` id over repurposing `"branches"`).

- [ ] **Step 1:** Recolour `primitives.tsx` (`Sidebar`, `Shell`, `Panel`, `badgeTone`) to the new
  palette — `badgeTone.good` → green token, `.warn` → orange token, `.info` → royal/cyan token —
  and flatten the window chrome (the brief: "flatter, lighter window style, no dark device bezel" —
  this mainly affects `ProductScreen.tsx`'s `framed` class, Step 6 below).
- [ ] **Step 2:** Recolour `DashboardScreen.tsx`'s inline SVG chart strokes/legend dots and card
  accents to the new tokens; fix any text clipping found while reviewing at the `.screen`
  container-query scale.
- [ ] **Step 3:** Recolour `PosScreen.tsx`'s buttons/badges; keep its interactive cart logic
  completely unchanged.
- [ ] **Step 4:** Recolour `ReportScreen.tsx`'s chart/track classes; update `data.ts`'s sample
  figures only where the brand/voice requires it (figures can stay, they're already labelled sample
  via the surrounding UI — no change needed unless a figure references a now-wrong product name).
- [ ] **Step 5:** Create `ForecourtScreen.tsx`: a pump list (litres + sales per pump), tank levels
  with dip-vs-book variance chips using `badgeTone` (green/orange/red), and a shift-close summary
  panel — built on the same `Shell`/`Panel` primitives as the other screens, all figures invented and
  implicitly sample (consistent with the rest of `data.ts`'s unlabelled-but-clearly-fake figures).
- [ ] **Step 6:** Create `GroupOverviewScreen.tsx`: a consolidated view across subsidiaries and
  branches (reuse the `ReportScreen`/`split`/`table` pattern from `data.ts` if a `ReportSpec` entry
  fits, or a bespoke layout if the "subsidiaries containing branches" nesting doesn't fit
  `ReportSpec`'s flat shape — prefer adding a new `ReportSpec`-compatible entry in `data.ts` if
  possible, to avoid a one-off layout).
- [ ] **Step 7:** In `ProductScreen.tsx`, remove the `framed` dark-bezel styling (`border-[3px]
  border-ink` etc.) in favour of a flat, lighter window frame (thin hairline border, no thick device
  edge), and wire in the two new screen ids.
- [ ] **Step 8:** `npm run typecheck`; commit.

---

## Phase F — SEO, metadata, sitemap

### Task 32: Metadata, OG/Twitter, JSON-LD, sitemap, robots

**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `src/app/sitemap.ts`
- Modify: `src/app/faq/page.tsx` (JSON-LD already present — just confirm content matches Task 12)
- Create: an Organization JSON-LD block (either inline in `layout.tsx` or a small
  `src/lib/structuredData.ts` helper, builder's choice) rendered site-wide

- [ ] **Step 1:** Confirm `layout.tsx`'s `metadata.title.template` (`%s | ${site.name}`) and
  `description`/`openGraph`/`twitter` fields read from the rebranded `site.ts` (Task 4) — no literal
  string changes needed here if Task 4 did its job; add the Organization JSON-LD `<script>` with
  `name`, `url`, `description`, `logo` pointing at `public/brand/logo-light.png`.
- [ ] **Step 2:** Update `sitemap.ts`'s path list to include every new route: `/platform`, `/about`,
  `/industries`, `/industries/${slug}` for all ten, plus the existing `/`, `/faq`, `/contact`
  (sign-in and info/[slug] stay out of the sitemap the way `robots: { index: false }` already
  excludes sign-in — keep `/info/[slug]` out too, consistent with its existing `index: false`).
- [ ] **Step 3:** `npm run typecheck && npm run build`; commit.

---

## Phase G — Cleanup, README, CHANGELOG

### Task 33: Dead-reference and dead-file audit

**Files:** (whatever a repo-wide search turns up)

- [ ] **Step 1:** `grep -ril "tillora\|retail suite\|dukatrack" src/ README.md .env.example` (case
  -insensitive) and fix every remaining hit.
- [ ] **Step 2:** Confirm no file deleted in an earlier task is still imported anywhere:
  `grep -rl "AnnouncementBar\|SectionNav\|TourPlayer\|Showcase\|Overview\|Testimonials\|Setup\|QuoteSlider\|SupportPanel" src/`
  should return nothing (or only the files that legitimately still define a same-named new
  component — check each hit).
- [ ] **Step 3:** `npm run typecheck && npm run build`; fix anything the greps missed.
- [ ] **Step 4:** Commit.

### Task 34: README and CHANGELOG

**Files:**
- Modify: `README.md`
- Create: `CHANGELOG.md`

- [ ] **Step 1:** Rewrite `README.md` for Awo Systems: run instructions (unchanged commands), the
  env table (update the default-email row to `hello@awosystems.example`), the "where things live"
  map (add `src/content/industries.ts`, `public/brand/`, `design/source/`), and a "Before launch"
  checklist covering: real contact details, real pricing (replace the Starter/Growth/Group
  illustrative tier content with real figures or keep "talk to us"), legal pages, real product
  screenshots in place of the drawn screens, real customer stories, domain/trademark check for "Awo
  Systems", and confirming each integration's Planned/By design label against what's actually built.
- [ ] **Step 2:** Write `CHANGELOG.md`: a short, factual list of what changed (brand name/tagline,
  palette/type, IA/routes added, sections replaced, screens added, functionality kept) — not a
  copy of this plan, a reader-facing summary.
- [ ] **Step 3:** Commit.

---

## Phase H — QA

### Task 35: Typecheck, build, bundle sanity

**Files:** none (verification only)

- [ ] **Step 1:** `npm run typecheck` — zero errors.
- [ ] **Step 2:** `npm run build` — zero errors, review warnings and fix any that are actionable
  (unused imports/vars left over from deleted components, missing `alt`/`key` props, etc.).
- [ ] **Step 3:** `npm audit --omit=dev` — confirm no known vulnerabilities; if any appear from the
  Manrope package addition, resolve or document.
- [ ] **Step 4:** `npm run build` again and read the route-size output for `/` — note the home
  page's reported First Load JS and any route flagged unusually large; trim obvious bloat (e.g. an
  accidentally-unoptimized image) if found. A full "requests and KB at 390px" network trace needs a
  real browser and is out of reach in this shell — note that honestly rather than fabricating numbers.

### Task 36: Dependency-free link crawl and `qa/` Playwright script

**Files:**
- Create: `qa/crawl-links.mjs` (plain Node, no new dependency — uses `node --experimental-...`-free
  built-ins only: spins up `next build && next start` or reads the static route list plus a simple
  `fetch` loop against a `next start` instance)
- Create: `qa/site.spec.ts` (the brief's deliverable Playwright script; not run by `npm run build`,
  not imported by any shipped code)
- Create: `qa/README.md` (how to run `qa/site.spec.ts` where a browser is available:
  `npm i -D @playwright/test && npx playwright install && npx playwright test qa/site.spec.ts`)

- [ ] **Step 1:** Write `qa/crawl-links.mjs`: start the production server (`next start` after a
  build, or reuse an already-running one via an env var for the port), fetch every route from
  `sitemap.ts` plus every `href` discoverable in `navigation.ts`/`industries.ts`/`info.ts`, and
  report any non-2xx response. Run it for real in this session against a local `npm run build && npm
  run start` instance — this needs no browser, only `fetch`, so it is an actually-executed check,
  not a deferred one.
- [ ] **Step 2:** Write `qa/site.spec.ts` per the brief's Section 8 bullet: iterate the 7 breakpoints
  (320/390/768/1024/1280/1440/1920) × every route, asserting no horizontal overflow
  (`document.documentElement.scrollWidth <= window.innerWidth`), header visibility, no console
  errors, and exercising the Section 6 functionality list (menus open/close on Escape/outside-click/
  focus-leave with focus return, mobile sheet inertness, search arrow-key nav, hero switcher, scroll
  -story keyboard fallback, diagram hover/focus, integrations filter announced count, FAQ hash links,
  contact form validation + mailto/WhatsApp href composition, chat widget, progress rail,
  reduced-motion CSS assertions, skip link, 404); run `@axe-core/playwright` (wcag2a/2aa/21aa/22aa/
  best-practice) against every route and against each dialog/menu/search state. This file is written
  as a faithful, runnable spec — it is **not** executed in this session (no browser binary here); say
  so plainly in the final summary rather than claiming a pass.
- [ ] **Step 3:** Run `qa/crawl-links.mjs` for real now; fix any broken link it finds (this is the
  one part of Task 36 that gets a real pass/fail in this session).
- [ ] **Step 4:** Commit `qa/`.

### Task 37: Manual accessibility/overflow review and originality self-check

**Files:** none (review + fix-up only; edits land in whatever component the review flags)

- [ ] **Step 1:** Read through every new/changed component from Phases B–E against a checklist: one
  `h1` per page, logical heading order, every icon-only control has an `aria-label`, every
  interactive control is keyboard-reachable in a sensible order, every colour pairing introduced in
  Task 3/6 (white-on-royal, white-on-ink, navy-on-light-grey, the three status-chip colours on their
  chip background) passes a manual WCAG AA contrast check (compute the ratio by hand from the
  hex pairs, since no `axe` run is available), and every `.screen`-scaled component has no text that
  would clip at the component's minimum intended width.
- [ ] **Step 2:** Re-read `globals.css`'s reduced-motion block and confirm every new animation
  (`Ribbon` draw-in, `ProductTour` scroll behaviour, `ProgressRail` transitions) is actually covered
  by it, not just the pre-existing `.animate-*`/`.marquee` rules.
- [ ] **Step 3:** Originality self-check against the anti-goals: re-read `Backdrop.tsx`, `Button.tsx`,
  `Header.tsx`, `SectionHeading.tsx`, `ProductScreen.tsx`'s framing, and the home page's section list,
  confirming each previously-called-out pattern (diagonal sky/lavender hero gradient, translucent
  circles, glass frame + play button, eyebrow-dot + 44px-H2 + split-lead header, 4px-radius buttons,
  dual sticky nav, dark device bezel) has no surviving equivalent. List anything that still
  resembles the original and fix it before calling this task done.
- [ ] **Step 4:** Final `npm run typecheck && npm run build`; commit any fixes from Steps 1–3.
- [ ] **Step 5:** Write the final summary (what was done, what Task 35/36/37 actually verified vs.
  what needs a browser-equipped environment to verify, and the explicit owner-input list: final
  logo files — already supplied and used — real ERP screenshots, real contact details, real pricing,
  which industries to lead with, domain/trademark check for "Awo Systems").
