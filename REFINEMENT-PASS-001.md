# CK-VISIBLE-LAYER-REFINEMENT-001 — Refinement Pass 001

**Branch:** `CK-VISIBLE-LAYER-REFINEMENT-001` (this repo, the visible-layer prototype)
**Date:** 2026-07-11
**Scope:** Refine the entire visible layer as the production product *specification* — usability, clarity, hierarchy, trust, accessibility — while preserving every CIK feature and every truthfulness guarantee. No backend, no framework change.

> This is Pass 1. It applies the changes that are **safe and high-leverage without the authoring environment**, and specifies the rest precisely so later passes (or the React migration) can execute them with minimal rework. Depth achieved per surface is stated honestly below — this pass did **not** rewrite screen markup blind.

---

## 0. Working constraint (read this first)

The `.dc.html` surfaces are authored in an environment-specific template format (`<x-dc>`, `<x-import>`, `<helmet>`, `{{ }}` bindings) that renders via `support.js`. Two consequences for refinement:

1. **Static text and shared token CSS render correctly** when the folder is served over HTTP (`npx serve .`). So **shared-layer edits** (`_ds/.../tokens/*.css`) and **head/copy edits** are safe and verifiable.
2. **Some `{{ obj.prop }}` data bindings do not resolve** outside the authoring tool (e.g. parts of the "Start a request" city context on the Public Website log `never resolved — rendered as empty`). This is an **environment artifact**, not a source defect — the data exists in `data/cities.js`. It means **pixel-level QA and broad layout refactors cannot be verified here** and were therefore deliberately *not* done blind. They are specified as recommendations instead.

**How to preview:** from the repo root, `npx serve -l 4599 .` then open `http://localhost:4599/Public-Website.dc.html` (or any surface). Keep `_ds/`, `support.js`, and `data/` alongside the files.

---

## 1. Change log — applied this pass

All changes are additive and reversible. Verified rendering via a local static server.

### Shared design system (propagates to **all six** surfaces)
**File:** `_ds/cik-design-system-2cf2318f-fa04-4f12-8bf3-b30b9eacbbed/tokens/base.css`

| Change | Why it matters |
|---|---|
| **`:focus-visible` ring** on all focusable elements, themed via `var(--accent)` | Every surface is inline-styled with `text-decoration:none`; keyboard users previously had **no visible focus**. This is table-stakes for Apple/Google-tier products. Mouse users are unaffected (`:focus-visible`, not `:focus`). |
| **`@media (prefers-reduced-motion: reduce)`** | Honours the OS "reduce motion" setting — near-instant transitions, no auto-scroll, no looping (incl. live "pulse" dots). Accessibility + comfort. |
| **`.cik-skip`** skip-to-content utility (visually hidden until focused) | Ready for surfaces to opt in with `<a class="cik-skip" href="#main">` + `id="main"`. Standard bypass-blocks affordance. |
| **`img, svg, video { max-width: 100% }`** | Prevents media overflow on narrow viewports. |

### All six product surfaces — document titles
Added `<title>` inside each `<helmet>` (browser tab / bookmark / screen-reader page identity was **blank** on every surface). Added `<meta name="description">` on the two public marketing surfaces (SEO). All titles carry an honest qualifier (`Pilot preview` / `Preview`).

- `Public-Website.dc.html` → *Cooked in Kitchen — Food Industry Operating System · Pilot preview*
- `Public-Website-Audiences.dc.html` → *Who Cooked in Kitchen is for … · Pilot preview*
- `Consumer-App.dc.html` → *Cooked in Kitchen — Meals, grocery & everyday essentials · Preview*
- `Founder-Operator-Command-Center.dc.html` → *CIK Command Center — Founder / Operator · Preview*
- `Restaurant-Partner-Command-Center.dc.html` → *CIK Partner — Restaurant Command Center · Preview*
- `Driver-App.dc.html` → *CIK Driver — Field Operations · Preview*

---

## 2. What is already strong (preserve, do not "redesign")

Verified by reading source and rendering each surface:

- **Truthfulness is excellent and consistent.** Every surface uses honest status labels heavily (Launching / Waitlist / Coming Soon / Pilot Interest / Preview). A scan for overclaim language found **zero** real overclaims — every hit was inside an honest disclaimer ("This is a request, not an order — nothing is charged…"; "Illustrative map — not … live tracking"). The Driver app even ships an explicit **"PREVIEW BOUNDARIES"** block ("No live dispatch connected", "No live payout connected"). **This posture must be protected in every future edit.**
- **Feature completeness is genuinely high.** Every CIK capability the brief lists is present and discoverable: Meals, Meal Subscriptions, Scheduled + On-Demand Grocery, Household Essentials, Errands/Local Help, Walk & Deliver, Sip Pass, Family Meals, Family Vault, Universal Vault, Membership Portability, Senior Meals (waitlist), Corporate/Workplace/Industrial, Truck Driver, Hotels, Hospitals, Restaurant onboarding, City Operations.
- **The design system is coherent and well-documented** — tokenized colors/type/spacing/motion, three themes (Light / Dark / **Shield** eye-comfort), a marketing brand track and an ops-neutral track sharing one semantic token set. `_ds/readme.md` is a real design brief.
- **The Public Website already satisfies the homepage priorities** in the brief: city selection, launch availability, illustrative map, "Start a request", full service taxonomy, businesses/audiences, global expansion.

---

## 3. Per-surface assessment & recommendations

Legend: **[A]** applied this pass · **[R]** recommended (needs authoring env / preview to do safely).

### 3.1 Public Website — *deepest pass this session*
- **[A]** Title + meta description.
- **[R] City picker redundancy.** The city list appears twice back-to-back — once under the illustrative map, again under "1. CHOOSE YOUR CITY". Collapse to a single selector (the map *is* the selector) to cut decision friction. *(Uber Eats / Google Maps principle: one authoritative location control.)*
- **[R] "2. WHAT DO YOU NEED?" grid (10 tiles).** Strong, but every tile repeats "Start a request →". Group into **Food / Grocery & essentials / Help & errands / Programs** so scanning is faster; keep the single CTA per tile. *(Instacart principle: department grouping over a flat list.)*
- **[R] Hero CTA hierarchy.** Three side-by-side primaries ("Join early access", "Request meals or groceries", "Partner with CIK") compete. Make **one** primary (Request), demote Partner to text-link. *(Airbnb/Apple: one hero action.)*

### 3.2 Public Website — Audiences
- **[A]** Title + meta description.
- **[R]** The 10 audience cards are a flat grid with mixed statuses (Partner Onboarding / Launching / Pilot Interest / Waitlist / Coming Soon). Sort or segment by "what you can do now" vs "future" so a visitor's available path is obvious first.

### 3.3 Consumer App — *most important app surface*
- **[A]** Title.
- **[R] Daily-moment framing (brief's Morning/Afternoon/Evening/Late-night/Travel/Work/Family).** The "Everything you can request" grid is a flat 13-tile list. Add a lightweight time-of-day/context strip at top ("Good evening — dinner plans near you") that reorders surfaced actions. This is the single biggest "everyday-life-assistant" lever. *(Grab/super-app principle: context-first home.)*
- **[R]** 13 equally-weighted tiles flatten hierarchy. Promote the 1–2 highest-intent actions (Meals, Grocery) to larger cards; keep the rest as a secondary row.
- **[R]** `id="main"` + `.cik-skip` opt-in (a11y foundation now shipped in base.css).

### 3.4 Founder / Operator Command Center
- **[A]** Title.
- **[R] Empty states.** First run is honest but bare (all KPIs `0`, ~20 submission types listed at `0` — a wall of zeros). Design a real zero-state: a single "No submissions yet — here's what will appear" panel, and **collapse the by-type breakdown** until non-zero. *(Stripe/Linear principle: empty states orient and guide.)*
- **[R]** City Operations Console (nested here) should read as a dedicated operations view — see 3.6.

### 3.5 Restaurant / Partner Command Center
- **[A]** Title.
- **[R]** Same all-zeros empty-state treatment (Incoming 0 / Follow-up 0 / Production 0 / Onboarding 0% / Issues 0). Lead the zero-state with the **onboarding checklist** (0 of 6) as the primary next action, since that's what a brand-new partner actually does first.
- **[R]** "Integration status" (POS: Not Connected · Print: Not Connected) is honest and clear — keep it; make it the second focal point after onboarding.

### 3.6 Driver App
- **[A]** Title.
- **Strongest honesty posture of any surface** — preserve the PREVIEW BOUNDARIES block verbatim.
- **[R] Density (brief: "remove empty space, increase useful information").** Task categories + Today's tasks + coverage + safety + support are all present but stacked as long single-column lists. On wider viewports, a two-column operations layout (Today's work | Readiness & safety) raises useful density without new features.

---

## 4. Cross-cutting findings

| # | Finding | Status |
|---|---|---|
| 1 | No keyboard focus styling anywhere | **[A]** fixed in base.css |
| 2 | No reduced-motion handling | **[A]** fixed in base.css |
| 3 | Blank `<title>` on every surface | **[A]** fixed on all six |
| 4 | Clickable `<div>`/`<a onClick>` elements aren't keyboard-operable (no `tabindex`/`role`/key handlers) | **[R]** needs per-surface work or a migration-time component fix |
| 5 | Skip-links not wired (`id="main"` + `.cik-skip`) | **[R]** utility shipped; surfaces opt in |
| 6 | Color-contrast not formally audited (e.g. light-theme `--text-muted #8A93A3` on `#F3F4F6`) | **[R]** run a WCAG AA pass on all three themes; adjust tokens once measurable |
| 7 | Empty/zero states are bare on both command centers | **[R]** design guided zero-states |
| 8 | Data-binding gaps under static serve (city context) | environment artifact — resolve in authoring tool or at migration |

---

## 5. Remaining gaps (out of scope for a safe Pass 1)

- **Broad visual/layout refactors** (the [R] items in §3) require the authoring environment or the React migration to preview and verify. Doing them blind risks breaking a format that can't be QA'd here.
- **City Operations Console** as a standalone "operations center" feel (brief Workstream 6) — currently nested in the Founder/Operator surface.
- **Keyboard operability** of custom clickable elements (finding #4) — a systemic pattern fix.
- **Formal accessibility audit** (contrast, focus order, landmarks, alt text) across all three themes.
- **Motion / loading states** polish (brief Design System) — not reviewed in depth this pass.

---

## 6. Next refinement priorities (ranked)

1. **Decide the execution surface.** These [R] items are best done either (a) in the authoring tool that renders `.dc.html` faithfully, or (b) as part of the planned React/Vite migration (`CK-GLOBAL-OS-FRONTEND-MIGRATION-001`). Refining twice (here *and* in React) is wasted work — pick one home for visual refactors.
2. **Consumer App daily-moment home** (§3.3) — highest product-value change; turns a feature grid into an everyday-life assistant.
3. **Command-center empty states** (§3.4, §3.5) — biggest credibility gap on first run for operators/partners.
4. **Keyboard operability + skip-links + contrast audit** (findings #4–6) — completes the accessibility foundation started this pass.
5. **Public Website consolidation** (§3.1) — remove the duplicate city picker, group the service grid, single hero primary.
6. **Driver App density** (§3.6) and **City Operations Console** as a first-class view.

## 7. Benchmark principles applied (adapted, not copied)

- **One authoritative location control** (Uber Eats, Google Maps) → §3.1 city picker.
- **Department grouping over flat lists** (Instacart) → §3.1/§3.3 service grids.
- **One hero action** (Airbnb, Apple) → §3.1 CTA hierarchy.
- **Context-first home** (Grab super-app) → §3.3 daily moments.
- **Empty states that orient and guide** (Stripe, Linear) → §3.4/§3.5.
- No layouts, branding, or protected UI were copied; only interaction *principles* were adapted into CIK's own cream/clay/olive + dark-ops system.
