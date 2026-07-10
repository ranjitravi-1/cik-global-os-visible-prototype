# Cooked in Kitchen — Global OS Visible Prototype

**Status: design/build prototype and migration specification. Not deployable production code.**

This repository is a handoff artifact from an AI design/build environment. It contains the full visible-product prototype for Cooked in Kitchen (CIK) — a Food Industry Operating System piloting first in Fort St. John, BC — across its public website, consumer app, founder/operator command center, restaurant/partner command center, and driver app.

## What this is

- A working, click-through **UI/UX reference** covering every surface of the CIK product: public marketing site, consumer-facing request flows, founder/operator oversight tools, restaurant partner tools, and driver tools.
- A **migration specification**: the shared data layer (`data/*.js`) models the real domain objects (cities, modules, statuses, submissions, audiences) the way production tables should be shaped, and the reports in this repo document exactly what must change before this can run for real.
- A record of two structured review passes (an internal hardening pass and an external "Codex" security review) and the product/copy corrections made in response.

## What this is not

- **Not deployable production React/Vite code.** The `.dc.html` files are authored in an environment-specific template format (a custom HTML templating/component system used by the design tool this was built in). They are not React components, do not use a bundler, and will not run inside a standard Vite/React/Next.js app as-is.
- **Not connected to Lovable, or any other app builder, automatically.** No sync exists between this repo and any Lovable project (or any other project). Porting this into Lovable, into the real CIK production repo, or into any other codebase requires a **manual migration** — reading each `.dc.html` screen and re-implementing its layout, copy, and logic in the target framework's real components.
- **Not secured for real users.** There is no authentication anywhere in this prototype. Every "role" (founder, restaurant partner, driver, family) is just a different file/screen — nothing gates access.

## Local/client stores are UI reference only

Every file under `data/*.js` (and the in-memory state built on top of it in each `.dc.html` file) is a **client-side, unauthenticated, browser-local stand-in** for what should be a real backend:

- `data/store.js` — consumer submissions (meal/grocery/errand/senior-meals/institutional requests)
- `data/ops-store.js` — founder/operator pipelines and status overrides
- `data/partner-store.js` — restaurant menu, profile, hours, staff, integrations
- `data/driver-store.js` — driver profile, vehicle, schedule, sample tasks
- `data/modules.js`, `data/cities.js`, `data/audiences.js`, `data/statuses.js` — the shared registry of what modules/cities/audiences/statuses exist and their current (truthful, non-live) launch status
- `data/theme.js` — Light/Dark/Shield (eye-comfort) theme tokens

None of this is a database. There is no server, no persistence beyond the browser's local storage, no validation beyond what a form happens to check client-side, and no access control. **Do not mechanically migrate this storage pattern, or any client-supplied role/source/status field, into production.** Treat every value currently read from local storage as attacker-controlled input if it is ever ported toward a real backend.

## What production actually requires

Before any of this can carry real users, real money, or real personal data, production needs:

- **Authenticated routes** for every role (operator, restaurant partner, driver, family/consumer) — this prototype has no login anywhere.
- **Supabase-backed typed tables** replacing every `data/*.js` local store.
- **Row-Level Security (RLS) rooted in `auth.uid()` and membership tables** — never a client-supplied restaurant/driver/tenant id.
- **RPCs (not direct table writes)** for every sensitive state transition: submission stage changes, module/city status publishing, POS/print connection changes, restaurant/driver activation, and any refund/settlement/payout action.
- **Tenant isolation** — a restaurant, driver, or city operator must only ever be able to see and mutate their own scoped records.
- **A public, read-only published projection** of city/module launch statuses, replacing the client-side override merge this prototype uses to keep surfaces in sync.
- **Typed, server-validated submission schemas** per request type, rejecting unrecognized fields instead of accepting today's free-form client payload.
- **Senior Meals schema guardrails**: dedicated, access-restricted storage with no medical/health fields ever addable without a compliance review, and no exposure of caregiver/senior details to the Restaurant Command Center.
- **Human-approval gates**, backed by real workflow state machines, before any payment, refund, settlement, payout, restaurant activation, driver activation, city/module publishing, POS change, print-routing change, or Senior Meals/institutional escalation can execute. The UI already models these as "Requires Approval" / "Requires Operator Review" states — those states need real enforcement behind them.
- **Real integrations** (payments, POS, dispatch, notifications) — every "live" indicator in this prototype is illustrative, not connected to a real system.

## File manifest

| Path | What it is |
|---|---|
| `Public-Website.dc.html` | Marketing site — hero, "start a request" city/service selector, modules, audiences grid, Fort St. John launch page, safety/security pages, contact |
| `Public-Website-Audiences.dc.html` | Per-audience landing pages (families, restaurants, drivers/couriers, truck drivers, workplaces, hospitals, hotels, corporate) with early-access/interest forms |
| `Consumer-App.dc.html` | Consumer-facing app — meals, scheduled/on-demand grocery, household essentials, errands/local help, Senior Meals (waitlist), family vault, subscriptions, Sip Pass, institutional access, requests history |
| `Founder-Operator-Command-Center.dc.html` | Founder/operator oversight — submission pipelines, module/city status management, City Operations Console |
| `Restaurant-Partner-Command-Center.dc.html` | Restaurant/partner kitchen operations — order queue, menu, staff, integrations, relevant demand types only |
| `Driver-App.dc.html` | Driver-facing app — task categories (meal/grocery/essentials/errands/walk & deliver/truck driver support), safety notices, route detail |
| `data/*.js` | Shared client-side data layer — see "Local/client stores" above |
| `support.js` | Runtime support script required by every `.dc.html` file in this environment |
| `_ds/` | Bound design system bundle (tokens, components, stylesheet) every screen imports from |
| `Handoff-Report.dc.html` | Original architecture/handoff writeup |
| `Fable-Hardening-Report.dc.html` | Internal hardening pass — shared status propagation, registry-driven status display, theme-token fixes |
| `Codex-Security-Review.md` | External security review findings ("Patch Required" verdict) and where each finding was addressed |
| `Pre-Freeze-Patch-Report.dc.html` | Grocery/errands/Senior Meals/homepage copy pre-freeze patch, plus the Codex response addendum |
| `CIK-Feature-Completeness-Patch-Report.dc.html` | Feature-completeness pass across all surfaces (Walk & Deliver, Vault/portability, competitor-benchmark UI polish) |

## How to view the prototype

Every `.dc.html` file is a self-contained HTML document — open any of them directly in a browser to view that surface. They reference `support.js` and `_ds/` relatively, so keep the folder structure intact.

## Recommended next step

One more targeted review (Codex or equivalent) focused on: (1) confirming no overclaim language slipped into any surface, (2) confirming this README and the production-requirements list are complete, and (3) sign-off before any backend migration begins. Continue treating this as a migration specification and UI reference — not production-ready code — until authenticated, RLS-backed, RPC-gated backend work lands behind it.
