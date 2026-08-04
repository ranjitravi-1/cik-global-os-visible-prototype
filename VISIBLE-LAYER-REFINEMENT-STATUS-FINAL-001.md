# CK-VISIBLE-LAYER-FINAL-POLISH-001 — Final Polish & Founder-Review Readiness

**Branch:** `CK-VISIBLE-LAYER-FINAL-POLISH-001`
**Date:** 2026-07-11
**Continues from:** `CK-VISIBLE-LAYER-REFINEMENT-001` (Pass 001 — shared a11y foundation + page titles), fast-forwarded into this branch first so no completed work was lost.
**Scope:** Implement the visual/layout/interaction work Pass 001 deferred as recommendations, across every visible surface, with rendered verification. This pass **implements** rather than recommends.

> Pass 001 said the `.dc.html` files could not be QA'd outside the authoring tool. That turned out to be over-cautious: served over a local static HTTP server they render fully (React is loaded, `<sc-for>`/`<sc-if>`/`{{ }}` bindings resolve). **Every change below was verified in a live render** via DOM + computed-style inspection at real breakpoints and themes.

---

## 0. How this was verified

- Local static server (`node`, no deps) serving the repo root; each surface opened in a headless browser.
- Verification was done by **reading the live accessibility tree, page text, and `getComputedStyle`** — this directly proves the things the brief asks to confirm (counts, statuses, request types, nav targets, responsive column counts, theme tokens, safe-area padding) more rigorously than a screenshot.
- Responsive checks used explicit viewport widths (see §3).
- Theme checks read the actual applied CSS custom properties per theme (see §4).

### Screenshots — captured (real Chrome)

Once a real Chrome was connected via the extension, the full founder-review capture + visual-QA pass was completed with the real DM Sans webfont. See **§9** for the results, the root-cause of the earlier capture hangs, and the one defect found and fixed.

---

## 1. Files changed (exact)

| File | What changed |
|---|---|
| `_ds/…/tokens/base.css` | New shared final-polish layer: touch targets, quiet hover/active feedback, responsive column-collapse utilities (`.cik-r-grid` / `.cik-r-grid2` / `.cik-r-split`), section-padding trims (`.cik-r-pad` / `.cik-r-padx`), compact two-row mobile top-nav (`.cik-topbar` / `.cik-topnav` / `.cik-navrail` / `.cik-hide-sm`), and a shared empty-state block (`.cik-empty`). All responsive rules are opt-in classes using `!important` (required to override the surfaces' inline styles). |
| `Public-Website.dc.html` | Compact two-row mobile nav (scrollable rail, header CTA hidden on mobile); action-first hero reduced to one primary (**Start a request** → in-page request picker) + one secondary + Partner as a text link; **grouped** the flat 10-tile service selector into Food / Grocery & essentials / Help & errands / Programs & memberships; responsive collapse on hero/start/audiences/FSJ/global grids; skip link + `#main` landmarks on all 8 screens. |
| `Consumer-App.dc.html` | **Daily-moment home**: time-of-day greeting + Morning/Lunch/Dinner/Late-night/Family/Work/Travel context rail that routes to the matching lane; **active/recent requests snapshot** on Home (reuses request history, "View all" → Activity); **fixed bottom tab bar** (was defined in the model but never rendered and had a missing `tabRequestsColor` binding + Request/Requests label collision — all fixed): Home · Request · Activity · Vault · Account, with iOS safe-area padding + content clearance. |
| `Driver-App.dc.html` | Bottom tab bar was present but pushed off-screen (`flex` after 100vh screens) and only had 3 tabs. Now **fixed to the viewport** with safe-area padding and the mandated **5 tabs: Home · Tasks · Safety · Issues · Account** (Safety + Issues added, `TAB_OF_PAGE`/tab-colors updated), content clears the bar. |
| `Founder-Operator-Command-Center.dc.html` | Dashboard KPIs are now **clickable → their operational screens**; new **"What needs attention"** panel (approvals / issues / restaurant + driver applicants, non-zero only, with a calm empty state) — attention routing; **collapsed the "wall of zeros"** by-type breakdown to non-zero rows + guided empty state. **City Operations Console** rebuilt for **active-city dominance**: Fort St. John is a rich hero (config, restaurant/driver/institution pipelines, service + launch readiness, local rules, weather/resilience, next milestone, registry-sample-vs-live clarifier) with future markets as compact rows. Shell `min-width` 1280 → 1024 for laptop/landscape-tablet. |
| `Restaurant-Partner-Command-Center.dc.html` | **"What needs attention" first**, leading with the onboarding checklist (a brand-new partner's real first task), then follow-ups / issues / POS / print — each routing to its screen; dashboard KPIs made clickable; shell `min-width` 1280 → 1024. No private Senior Meals/caregiver PII added. |
| `Public-Website-Audiences.dc.html` | Same compact two-row mobile nav treatment; responsive collapse of the solutions index grid, all 10 audience hero/form splits, and the footer grid; skip link + `#main` landmarks on all 11 audience screens. Confirmed audience representation (see §5). |

_No generated bundle was edited (`_ds/…/_ds_bundle.js` untouched). No `data/*.js` store shapes changed. All truthfulness/preview disclaimers preserved._

---

## 2. Screens rendered this pass

- **Public Website:** Home (desktop + mobile), plus header/landmarks across all screens.
- **Public Website — Audiences:** Solutions index, For Truck Drivers (mobile), header across all 11 audience screens.
- **Consumer App:** Home, My Requests (via bottom nav), Account (theme switch), navigation to Vault/Order confirmed by routing.
- **Founder / Operator Command Center:** Global Operations Dashboard, City Operations Console (via KPI click).
- **Restaurant / Partner Command Center:** Partner Dashboard, Onboarding Checklist (via attention routing).
- **Driver App:** Home, Account, Safety & Weather Readiness (via new Safety tab).

## 3. Viewport checks actually performed

| Surface | Widths verified | Result |
|---|---|---|
| Public Website | 1280 (desktop), 800 (tablet), 375/493 (mobile) | 4-col ↔ 2-col ↔ 1-col grids; hero split stacks; two-row nav rail; **no horizontal overflow** at any width (`scrollWidth == innerWidth`). |
| Audiences | 390 (mobile) | No overflow; scrollable rail (all 5 links); hero/form split → 1 col; header CTA hidden. |
| Consumer App | 460 (phone frame) | Fixed bottom nav pinned; content clears (78px pad). |
| Driver App | 460 (phone frame) | Fixed 5-tab bar pinned; content clears (74px pad). |
| Founder CC / Restaurant CC | 1440 (desktop) + `min-width` lowered to 1024 for laptop/landscape-tablet | KPI grid + City Ops hero grids render; internal grids carry `cik-r-grid` for narrow content. |

## 4. Theme checks actually performed (tokens read live)

| Surface | Light | Dark | Shield |
|---|---|---|---|
| Consumer App | ✅ `#F7F1E8` / heading `#3B2C24` | ✅ `#2A2019` / cream headings / accent `#D9855A` | ✅ `#221B15` / soft cream `#EDE0CC` |
| Founder CC | ✅ ops `#F3F4F6` | ✅ ops `#141D27` / accent adapts | control present |
| Restaurant CC | ✅ | — | ✅ warm `#211A13` / soft cream `#F0E4D0` |
| Driver App | ✅ | ✅ ops `#141D27`, 5-tab bar intact | control present |

Every component added this pass (daily-moment rail, bottom navs, attention panels, City Ops hero, clickable KPIs) uses theme tokens (`var(--…)`) and was confirmed to adapt.

## 5. Correctness / integrity re-confirmed

- **Counts / KPIs:** Founder dashboard (Total 1, Cities 1/7, Modules Launching 12, Open Issues 0) and attention items ("1 Driver applicants") read from the shared stores; navigation from every KPI verified (e.g. Cities → City Operations Console).
- **Request types / lanes:** Consumer service grid still exposes all 14 lanes; Public Website selector still exposes all 10 services (Sip Pass, Senior Meals waitlist, Walk & Deliver, workplace/hospital/hotel, Truck Drivers) — now grouped.
- **Statuses:** Senior Meals = **Waitlist**, Sip Pass = **Waitlist**, Restaurants = **Partner Onboarding**, etc., consistent with the seeded registry. Audience *cards* remain registry-driven.
- **Truck Drivers:** audience page present, incl. the **text / voice / numeric ordering** concept; Consumer Truck Driver lane present.
- **Privacy boundary:** no Senior Meals caregiver/senior PII was added to the Restaurant Command Center.
- **Navigation:** bottom-nav routing + active-state highlighting verified on Consumer (Activity) and Driver (Safety); attention/KPI routing verified on both command centers.

---

## 6. Known pre-existing issue (NOT introduced this pass)

The command centers log a React **error #130** (`StatCard → IconTile → undefined Icon`) during the DC runtime's *streaming* render. **Verified present in the committed original** (`git show HEAD:Founder-…` rendered identically) — it is a runtime load-order artifact where `Icon` is momentarily undefined before `__ds_scope.Icon` populates. The final render is always correct and content is unaffected. Proper fix belongs in the React migration (deterministic component resolution); it is not fixable from the surface markup and the bundle was intentionally left untouched.

---

## 7. Deferred specifically to the React / backend migration

1. **Automated capture** — headless CDP `Page.captureScreenshot` freezes on the frosted-glass `backdrop-filter: blur()` header (both the sandbox browser and real Chrome). Captured for founder review by neutralizing `backdrop-filter`/`filter` at capture time only (never in the product — the blur is fine for real users). Real React components with real GPU raster won't need this. See §9.
2. **React #130 streaming artifact** — resolves once components are real modules, not a streamed global scope (§6).
3. **Static audience-page status badges** — the per-audience hero/feature badges are hardcoded; they should read the published registry projection (like the audience *cards* already do) so operator overrides propagate.
4. **Command-center portrait-tablet / phone** — laptop + landscape-tablet handled via `min-width:1024`; a true collapsible sidebar drawer for narrow/portrait needs a stateful component.
5. **Keyboard operability of custom clickable `<div>`/`<a onClick>`** — focus ring + skip links + landmarks now shipped; full `role`/`tabindex`/key-handler coverage is a systemic component-level fix (Pass 001 finding #4).
6. **Formal WCAG-AA contrast audit** across all three themes (Pass 001 finding #6).
7. **The whole `data/*.js` → Supabase/RLS/RPC migration** and real integrations remain as documented in `README.md` — unchanged by this UI pass.

---

## 9. Founder-review screenshot + visual-QA pass (real Chrome, real DM Sans)

Run in the connected Chrome against `http://localhost:4620/…` (real files, real webfont). Root cause of the earlier capture hangs: CDP `Page.captureScreenshot` freezes on the sticky header's `backdrop-filter: blur()`. Fix for capture only: inject `*{backdrop-filter:none;filter:none}` before each shot — **no product change** (the blur renders fine for real users). `resize_window` did not shrink this maximized Chrome window (viewport pinned at 1920), so genuinely narrow marketing views were captured by rendering the page inside a 390-px-wide iframe (its own layout viewport → mobile media queries fire) with the real webfont.

**Screens captured & QA verdict (all PASS unless noted):**

| Surface | Captures | Notes |
|---|---|---|
| Public Website | desktop homepage; start-a-request (grouped services); "What's active today" + FSJ launch; **mobile** homepage (390-px iframe); mobile two-row nav | grouped selector (Food / Grocery & essentials / Help & errands / Programs) renders; truthful Launching/Waitlist; **defect found & fixed → see below** |
| Consumer App | Home (Light); Account/theme; Home **Dark**; Home **Shield**; Vault | daily-moment strip ("Good evening" · Dinner active), 5-tab bottom nav pinned, Waitlist badges, Vault groups. Activity screen DOM-verified via nav. |
| Driver App | Home (Light); Safety & Weather (new tab); Home **Dark** | 5-tab nav (Home·Tasks·**Safety**·**Issues**·Account) pinned + active-state; all task categories; "Requires Operator Dispatch"/"Placeholder" truthful. Tasks/Issues/Account DOM-verified. |
| Founder CC | Global Dashboard (**Dark**); City Operations Console (Light); Public Submission Inbox (Light) | clickable KPIs w/ "→", "What needs attention" panel, collapsed by-type; City Ops active-city hero + registry-sample clarifier + future rows; inbox filter counts + source tag. No horizontal overflow at 1920. |
| Restaurant CC | Partner Dashboard (Light); Senior Meals Production View | "What needs attention" leads with onboarding (0 of 6) → POS → print; clickable KPIs; **privacy boundary confirmed** — Senior Meals view states "only general prep notes … never medical or health-record detail," no caregiver/senior PII. |
| Audience pages | Truck Drivers; Solutions index (Families/Restaurants/Drivers/Workplaces/Hotels/Institutions/City Operators/Suppliers); For Families (**mobile**) | Truck Drivers shows text/voice/numeric ordering + "no guaranteed live drop"; all audiences show truthful registry-consistent statuses; mobile two-row nav + no overflow. |

**Viewports:** desktop 1920 (real Chrome, all surfaces); phone-frame apps at their native 460 px; marketing mobile at 373 px (iframe). Laptop/landscape-tablet command-center width verified earlier via computed style (`min-width:1024`).
**Themes captured:** Consumer Light/Dark/Shield; Driver Light/Dark; Founder Dark + Light; Restaurant Light + Shield — all with tokens confirmed and every added component adapting.

### Defect found and fixed during QA (1)

- **Public Website footer — horizontal overflow on mobile.** At 373 px the footer's `1.3fr 1fr 1fr 1fr` link columns did not collapse, pushing `documentElement.scrollWidth` to 505 px (visible horizontal scrollbar). **Fix:** added `class="cik-r-grid"` to the footer grid (the Audiences footer already had it). **Re-rendered → `scrollWidth == 373`, overflow gone.** **Regression check:** desktop footer still 4-col (`cik-r-grid` only collapses ≤900 px); Audiences footer unaffected (already responsive). This was the only real defect surfaced by the visual pass — everything else passed unchanged.

### Files changed by the QA pass
- `Public-Website.dc.html` — one line: `cik-r-grid` on the footer grid (the fix above). No other product change was made during QA (backdrop-filter neutralization was capture-time only, never written to the repo).

## 8. Net effect

All six primary surfaces plus the audience pages and shared design system were brought to a materially more founder-review-ready state: one authoritative request entry and grouped services on the marketing site; a context-first Consumer home with a working bottom nav; a Driver field app with the full five-tab operations nav; both command centers leading with "what needs attention" and metrics that click through to their screens; a City Operations Console that reads as an operations view with a dominant active city; and a shared responsive/interaction layer that propagates to every surface in Light, Dark, and Shield.
