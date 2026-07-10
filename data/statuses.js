// CIK — shared status registry.
// Every module, city, pipeline item, and integration across the whole CIK OS
// uses ONE of these statuses. Do not invent a new status string anywhere —
// extend this file instead so every surface (public site, consumer app,
// restaurant/driver apps, founder console) stays in sync.

export const STATUSES = {
  active: { key: "active", label: "Active", tone: "ok", icon: "check", description: "Live and available today." },
  launching: { key: "launching", label: "Launching", tone: "accent", icon: "flame", description: "Actively rolling out right now." },
  waitlist: { key: "waitlist", label: "Waitlist", tone: "info", icon: "clock", description: "Not open yet — join the list to be notified first." },
  pilot_interest: { key: "pilot_interest", label: "Pilot Interest", tone: "info", icon: "trend", description: "Gathering pilot interest now — early requests shape the launch." },
  partner_onboarding: { key: "partner_onboarding", label: "Partner Onboarding", tone: "warn", icon: "briefcase", description: "We're actively onboarding partners for this." },
  internal_only: { key: "internal_only", label: "Internal Only", tone: "neutral", icon: "gear", description: "Used by the CIK team — not customer-facing." },
  requires_approval: { key: "requires_approval", label: "Requires Approval", tone: "warn", icon: "alert", description: "Reviewed case-by-case by the operator team before it proceeds." },
  requires_integration: { key: "requires_integration", label: "Requires Integration", tone: "neutral", icon: "sync", description: "Waiting on a technical or partner integration to go live." },
  coming_soon: { key: "coming_soon", label: "Coming Soon", tone: "neutral", icon: "clock", description: "Planned, but not yet scheduled." },
  disabled: { key: "disabled", label: "Disabled", tone: "danger", icon: "x", description: "Turned off for now." },
};

export const STATUS_ORDER = [
  "active", "launching", "waitlist", "pilot_interest", "partner_onboarding",
  "requires_approval", "requires_integration", "internal_only",
  "coming_soon", "disabled",
];

export function statusOf(key) {
  return STATUSES[key] || STATUSES.coming_soon;
}

// Deeper, higher-contrast dot colors for status pills shown on the light
// cream marketing surface (the dark-theme tone colors above are tuned for
// the ink-2 ops background and read too pale/glowy on cream).
const MARKETING_DOT = {
  active: "#22A85C",
  launching: "#A96343",
  waitlist: "#3B7DC9",
  pilot_interest: "#3B7DC9",
  partner_onboarding: "#B8792E",
  internal_only: "#6F7352",
  requires_approval: "#B8792E",
  requires_integration: "#6F7352",
  coming_soon: "#847A68",
  disabled: "#C24B45",
};

export function marketingDotColor(key) {
  return MARKETING_DOT[key] || MARKETING_DOT.coming_soon;
}
