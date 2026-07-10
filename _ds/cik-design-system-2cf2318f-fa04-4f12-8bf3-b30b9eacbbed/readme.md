# CIK — Cooked In Kitchen Design System

**Cooked In Kitchen (CIK)** is an Enterprise Restaurant OS and local-life operations platform, piloting in Fort St. John, BC. It runs restaurants, operators, drivers, members, and households through one unified system: live orders, POS sync, kitchen production, reservations, delivery/driver pickup, memberships, inventory, analytics, an AI assistant, and future modules (highway hubs, travel, local commerce).

## Products / surfaces

1. **Ops Console** (primary) — premium **dark operations interface**: high-density Command Center dashboard with live order queue, kitchen station status, reservations, inventory alerts, delivery overview, AI-recommended actions. Blue-charcoal darks + warm CIK orange accent. Source: product screenshot (`assets/command-center-reference.png`).
2. **Marketing site** — pilot-preview homepage. Light **cream / clay / olive** direction: hero, meal plans (Morning Plan, Dinner Plan, Sip Pass), family budget analyzer, partner + waitlist forms. Source: React code in the repo below.
3. **Launch pages** — promotional one-offs (fried-chicken-burger launch) in a **coral `#FF6B35` / peach / amber** palette with playful CSS food art. Kept as reference only; not tokenized as a core theme.

## Sources

- GitHub: [ranjitravi-1/cooked-in-kitchen-local-dev](https://github.com/ranjitravi-1/cooked-in-kitchen-local-dev) — marketing homepage (React 18 + Vite), `src/styles.css` (marketing tokens), `src/components/icons.tsx` (line icon set), `public/cik-fried-chicken-burger-launch.html` (launch palette). Explore it further to ground new designs in real product code.
- Uploaded screenshot: `uploads/8746708e-2340-41f4-8c62-dd2152ce3389.png` — ops Command Center (the only source for the dark theme; values sampled from pixels).
- Supabase migrations in the repo confirm backend domains: demand forecasting, ops handoff, security/RLS — useful vocabulary for ops screens.

## CONTENT FUNDAMENTALS

- **Voice:** plain, warm, operator-first. Marketing speaks as "we" to "you/your": *"Restaurant-powered meals, cooked by your neighbours."*, *"Plans built around how your week actually runs."*, *"We bring the plans, the delivery, and the members — you keep cooking what you do best."*
- **Honesty is a feature.** Pilot copy constantly discloses limits: *"Preview form — nothing is submitted or stored."*, *"Pilot preview · Fort St. John, BC · Coming soon"*. Never imply ordering/payment where none exists.
- **Ops copy is telegraphic**: noun-phrase labels ("Live Orders", "On-Time Rate", "Prep Time"), short status words ("Seated", "Confirmed", "Arriving", "Busy", "Low Stock", "Critical"), sentence-case alerts with concrete numbers: *"You have 7 new orders in the last 15 minutes. Kitchen capacity at 85%."*
- **Casing:** Sentence case for headings and body; UPPERCASE only for micro-kickers ("NEW", eyebrows) at 11–12px with wide tracking. Title Case for nav/product names ("Command Center", "Sip Pass").
- **No emoji** anywhere. Numbers do the persuading in ops UI (targets shown next to actuals: "96% · Target: 95%").
- Playful voice is reserved for launch pages ("Crispy. Crunchy. Restaurant-Made.", "yum!") — never in the ops console.

## VISUAL FOUNDATIONS

- **Color:** ops theme is a blue-charcoal ramp (`--ink-0…5`, #070B12 → #2B3947) — never pure black. One warm orange accent `--cik-orange-500 #F08D22` for the active nav, primary buttons, brand mark, key icons. Status hues: green (ok/live), amber (warn), red (danger), blue (info), **purple `--ai` reserved exclusively for AI assistant surfaces**. Marketing theme (`.cik-marketing` scope) is cream #F7F1E8 / brown #3B2C24 / clay #A96343 / olive #6F7352.
- **Type:** DM Sans everywhere (repo stack: "DM Sans", "Inter", system-ui). Dense ops scale 11–30px; KPI values 30px bold with `tabular-nums`. Large headings track tight (-0.02em). Marketing headlines clamp 34–56px.
- **Backgrounds:** flat solid darks; hierarchy from surface steps + 1px borders (`--line` = white @ 7%), not shadows. No gradients in ops UI. Marketing uses soft stone-tint section bands; launch pages use flat coral blocks.
- **Cards:** ops = `--surface-card` + 1px `--line` + 12px radius, no drop shadow. Marketing = cream card, 1px line, 14px radius, one soft long shadow on hero/analyzer only.
- **Colored tiles:** icons sit in 40–46px rounded-square tiles filled with a soft tint of their hue (`--accent-soft`, `--ok-soft`, …) + matching icon color. Signature motif of both themes.
- **Badges/pills:** status pills = tinted bg + colored text, pill radius, 11–12px semibold. Counts in nav are small neutral pills; live states get a dot.
- **Motion:** quick and functional — 0.12–0.18s ease; hovers lighten surface one step or raise border contrast; press = translateY(1px). No bounces, no infinite loops (exception: live "pulse" dots).
- **Hover:** ops rows/cards lighten to `--surface-raised`; links shift to orange. Marketing buttons darken one step.
- **Transparency/blur:** sticky headers only (marketing header: 88% bg + 8px blur). Ops chrome is opaque.
- **Radii:** ops 8/10/12px + pill; marketing 10/14px; launch pages fully round (50px buttons).
- **Density:** ops is high-density — 14px body, 44–56px rows, panels packed with real numbers. Resist whitespace inflation.
- **Imagery:** none in ops UI (data is the imagery). No photos in provided sources; launch page draws food in CSS. Don't introduce stock photography.

## ICONOGRAPHY

- Repo defines a **minimal line-icon set** (`src/components/icons.tsx`): 24px viewBox, `stroke: currentColor`, **stroke-width 1.6**, round caps/joins, no fills. Copied into `components/core/Icon.jsx` (sunrise, moon, cup, truck, briefcase, bowl, check, leaf) plus ops glyphs drawn to the same spec is **not allowed** — for ops screens use **Lucide from CDN** (same stroke style, set `stroke-width="1.6"`), a flagged substitution since the screenshot's exact set isn't in code.
- Icons are almost always colored by their container tile's hue, sized 18–22px.
- **No emoji, no icon fonts, no filled/duotone icons, no mascots.**
- **Logo:** no vector logo exists in the sources. The marketing repo explicitly uses a text wordmark only ("Cooked" in clay + " in Kitchen"). The ops screenshot shows a "CIK · COOKED IN KITCHEN" lockup with a flame mark — a low-res crop is saved at `assets/cik-logo-dark.png` for reference, but **do not redraw the flame**; render text wordmarks (see `Wordmark` component) and ask the brand team for vector files.

## Index

- `styles.css` → `tokens/` (colors, typography, spacing, fonts, base)
- `guidelines/` — foundation specimen cards (Design System tab)
- `assets/` — `cik-logo-dark.png` (screenshot crop), `command-center-reference.png`
- `components/core/` — Button, Badge, StatCard, Panel, Tabs, NavItem, AlertBanner, SearchInput, MeterBadge, IconTile, Wordmark, Icon
- `components/marketing/` — MkButton, Pill, Chip
- `ui_kits/ops_console/` — dark Command Center recreation (interactive)
- `ui_kits/marketing_site/` — pilot homepage recreation
- `templates/ops-dashboard/` — "Ops Dashboard" template (starting point for consuming projects)
- `SKILL.md` — agent skill entry point

## Intentional additions

- `IconTile` — wrapper for the tinted icon-square motif (visible everywhere in both sources).
- `MeterBadge` — % capacity chip from Kitchen Status (screenshot-defined, named here).

## Flagged substitutions / gaps

- **Fonts:** no binaries provided → Google Fonts DM Sans + DM Mono. Send real font files to replace `tokens/fonts.css`.
- **Ops icons:** Lucide CDN stand-in matching the repo's 1.6-stroke line style.
- **Logo:** no vector mark; text wordmark used. Provide SVG/AI files to fix.
- Dark-theme values are sampled from one screenshot; other ops screens (Orders, Kitchen, etc.) are extrapolations from the same system.
