# Changelog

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
