# Codex Security Review — Cooked in Kitchen Visible Prototype

**Verdict: PATCH REQUIRED.** The prototype is safe only as a migration specification / product reference. It is not deployable production code. Do not mechanically migrate localStorage, route-based roles, source tags, or client-side authorization into production.

This document records the review findings as reported, and where each was addressed. It is a review record, not new analysis — treat it as input alongside the Fable-Hardening-Report and the Pre-Freeze-Patch-Report's Codex-response addendum, which contain the fuller reasoning.

## High findings

1. **No authentication or tenant isolation.**
   Confirmed, unchanged by design intent — this prototype has no login anywhere, on any surface. Not something a copy/UI patch can fix; it requires standing up real auth in production. Documented as the top production priority in the Handoff Report, the Fable-Hardening-Report, and this repo's README.

2. **Restaurant Command Center was globally scoped and could mutate production state without restaurant/city/assignment validation.**
   Accurate description of the local-only prototype's single-demo-partner model. There is no production authorization to bypass, because there is no production backend yet. Flagged explicitly: any real implementation must gate every mutation behind restaurant/city/assignment-scoped RLS and RPCs, never a client-trusted partner id.

3. **Local store behavior must be treated as UI reference only.**
   Agreed without qualification. See README → "Local/client stores are UI reference only."

## Medium findings

4. **Shared submission payload is untyped and client-controlled.**
   Accurate. `data/store.js`'s payload is a free-form object by design, matching each form's fields. Production direction: a typed, server-validated schema per submission type, rejecting unknown fields.

5. **Senior Meals display minimization is good, but local demo storage is privacy-unsafe.**
   Agreed. LocalStorage is inherently not privacy-safe for anything real; the prototype keeps the collected field minimal (an "Optional kitchen preference" with explicit no-medical-data helper text), but the storage mechanism itself must not migrate as-is into production — it needs dedicated, access-restricted schema (see README).

6. **"Dietary notes" should become "Optional kitchen preference" with no-medical-data caution.**
   Applied. `Consumer-App.dc.html`'s kitchen-preference field now reads "Optional kitchen preference" with the required helper text: "For example, texture or ingredient preference. Do not provide allergies, diagnoses, medications, or medical instructions."

7. **The reviewed folder was missing imported runtime files such as `data/*.js`, `support.js`, and `_ds` assets.**
   Confirmed present in this repository — `data/`, `support.js`, and `_ds/` are all included in this handoff. The earlier gap was in a reviewer's partial copy of the project, not in the project itself.

## Production direction required (summary)

Authenticated routes; server-side authorization; Supabase-backed typed tables; RLS rooted in `auth.uid()` and membership tables; RPCs for sensitive transitions; tenant isolation; public read-only published city/module status projections; restaurant-scoped assignments; driver-scoped assignments; Senior Meals private schema guardrails; no unrestricted JSON payload persistence; no browser-trusted role/source/status fields; human approval gates before payments, refunds, settlements, payouts, restaurant activation, driver activation, city/module publishing, POS changes, print-routing changes, Senior Meals escalations, and institutional escalations.

The full detail behind each item lives in this repo's README and in `Pre-Freeze-Patch-Report.dc.html`'s Codex-response addendum.

## Recommendation

One more targeted review focused on: confirming no overclaim language exists on any public-facing surface, confirming the response to each finding above is accurate, and sign-off on the production-direction list before backend migration begins.
