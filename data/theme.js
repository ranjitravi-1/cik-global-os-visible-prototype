// CIK — shared theme token architecture.
// Three themes, one semantic token set (the same custom properties already
// used by every DS component and every hand-written surface: --surface-*,
// --text-*, --accent*, status colors, --line*). Switching themes means
// re-writing these custom properties on a root element — nothing else in
// the app needs to know a theme exists.
//
// Scope: applies to CIK's *app/operations* surfaces (Founder/Operator
// Command Center, Consumer App, and future Restaurant/Driver apps). The
// public marketing site keeps its fixed cream/clay/olive brand palette by
// design (a marketing site isn't usually theme-switched) and is not wired
// to this file.

export const THEMES = {
  dark: {
    "surface-shell": "#0E141D",
    "surface-page": "#141D27",
    "surface-card": "#1B2530",
    "surface-raised": "#222E3B",
    "surface-input": "#0C121B",
    "text-heading": "#F2F5F8",
    "text-body": "#9BA3AE",
    "text-muted": "#667180",
    "text-accent": "#F08D22",
    "accent": "#F08D22",
    "accent-hover": "#F9A03C",
    "accent-soft": "rgba(240,141,34,0.14)",
    "accent-line": "rgba(240,141,34,0.35)",
    "ok": "#4ADE80", "ok-deep": "#22A85C", "ok-soft": "rgba(74,222,128,0.14)",
    "warn": "#FFC53D", "warn-soft": "rgba(255,197,61,0.14)",
    "danger": "#F1655F", "danger-soft": "rgba(241,101,95,0.13)",
    "info": "#58A6FF", "info-soft": "rgba(88,166,255,0.14)",
    "ai": "#8B7CF6", "ai-soft": "rgba(139,124,246,0.15)", "ai-panel": "#232940",
    "line": "rgba(255,255,255,0.07)", "line-strong": "rgba(255,255,255,0.12)",
  },
  light: {
    "surface-shell": "#FFFFFF",
    "surface-page": "#F3F4F6",
    "surface-card": "#FFFFFF",
    "surface-raised": "#ECEEF1",
    "surface-input": "#FFFFFF",
    "text-heading": "#14181F",
    "text-body": "#4B5566",
    "text-muted": "#8A93A3",
    "text-accent": "#C96A15",
    "accent": "#E67E1F",
    "accent-hover": "#D9720F",
    "accent-soft": "rgba(230,126,31,0.12)",
    "accent-line": "rgba(230,126,31,0.35)",
    "ok": "#1E9A56", "ok-deep": "#167A44", "ok-soft": "rgba(30,154,86,0.12)",
    "warn": "#B8790E", "warn-soft": "rgba(184,121,14,0.12)",
    "danger": "#D6453F", "danger-soft": "rgba(214,69,63,0.1)",
    "info": "#2B72D6", "info-soft": "rgba(43,114,214,0.1)",
    "ai": "#7358E0", "ai-soft": "rgba(115,88,224,0.1)", "ai-panel": "#F1EDFC",
    "line": "rgba(20,24,31,0.08)", "line-strong": "rgba(20,24,31,0.16)",
  },
  // "Shield" — warm, dim, low blue-light. For night-shift ops use and
  // anyone who wants a softer, less blue-lit screen.
  shield: {
    "surface-shell": "#1B1610",
    "surface-page": "#211A13",
    "surface-card": "#2A2117",
    "surface-raised": "#33281C",
    "surface-input": "#17120D",
    "text-heading": "#F0E4D0",
    "text-body": "#B9A990",
    "text-muted": "#8A7A63",
    "text-accent": "#E8A046",
    "accent": "#E8A046",
    "accent-hover": "#F0B166",
    "accent-soft": "rgba(232,160,70,0.14)",
    "accent-line": "rgba(232,160,70,0.35)",
    "ok": "#9AC97E", "ok-deep": "#7CAE5E", "ok-soft": "rgba(154,201,126,0.14)",
    "warn": "#E0B24A", "warn-soft": "rgba(224,178,74,0.14)",
    "danger": "#D98A72", "danger-soft": "rgba(217,138,114,0.14)",
    "info": "#C9A96B", "info-soft": "rgba(201,169,107,0.14)",
    "ai": "#C9A9E0", "ai-soft": "rgba(201,169,224,0.12)", "ai-panel": "#2E2620",
    "line": "rgba(240,228,208,0.08)", "line-strong": "rgba(240,228,208,0.14)",
  },
};

// Consumer-facing surfaces (Consumer App, and later Restaurant/Driver apps)
// share the warm cream/clay/olive CIK brand from the public site rather than
// the neutral dark-ops palette above — same token *names*, different brand
// track, so every component still just reads var(--accent) etc.
export const CONSUMER_THEMES = {
  light: {
    "surface-shell": "#FFFFFF",
    "surface-page": "#F7F1E8",
    "surface-card": "#FFFFFF",
    "surface-raised": "#F0E8DA",
    "surface-input": "#FFFFFF",
    "text-heading": "#3B2C24",
    "text-body": "rgba(37,35,33,0.72)",
    "text-muted": "rgba(37,35,33,0.55)",
    "text-accent": "#A96343",
    "accent": "#A96343",
    "accent-hover": "#97583B",
    "accent-soft": "rgba(169,99,67,0.1)",
    "accent-line": "rgba(169,99,67,0.3)",
    "ok": "#4C7A3E", "ok-deep": "#3E6432", "ok-soft": "rgba(111,115,82,0.14)",
    "warn": "#B8792E", "warn-soft": "rgba(184,121,46,0.12)",
    "danger": "#C24B45", "danger-soft": "rgba(194,75,69,0.1)",
    "info": "#3B7DC9", "info-soft": "rgba(59,125,201,0.1)",
    "ai": "#8B7CF6", "ai-soft": "rgba(139,124,246,0.12)", "ai-panel": "#EFEAFB",
    "line": "rgba(59,44,36,0.14)", "line-strong": "rgba(59,44,36,0.22)",
  },
  dark: {
    "surface-shell": "#221A14",
    "surface-page": "#2A2019",
    "surface-card": "#322620",
    "surface-raised": "#3C2E26",
    "surface-input": "#1C1510",
    "text-heading": "#F7F1E8",
    "text-body": "#D8C9B8",
    "text-muted": "#A9967F",
    "text-accent": "#E0996A",
    "accent": "#D9855A",
    "accent-hover": "#E89A73",
    "accent-soft": "rgba(217,133,90,0.16)",
    "accent-line": "rgba(217,133,90,0.35)",
    "ok": "#8FBF7A", "ok-deep": "#72A05E", "ok-soft": "rgba(143,191,122,0.15)",
    "warn": "#E0B24A", "warn-soft": "rgba(224,178,74,0.15)",
    "danger": "#E08078", "danger-soft": "rgba(224,128,120,0.15)",
    "info": "#7AA8E0", "info-soft": "rgba(122,168,224,0.15)",
    "ai": "#B9AFFF", "ai-soft": "rgba(185,175,255,0.15)", "ai-panel": "#2E2840",
    "line": "rgba(247,241,232,0.08)", "line-strong": "rgba(247,241,232,0.14)",
  },
  shield: {
    "surface-shell": "#1D1712",
    "surface-page": "#221B15",
    "surface-card": "#2A2119",
    "surface-raised": "#33281F",
    "surface-input": "#17120D",
    "text-heading": "#EDE0CC",
    "text-body": "#C0AD91",
    "text-muted": "#8F7D65",
    "text-accent": "#D99A56",
    "accent": "#D99A56",
    "accent-hover": "#E3AB6E",
    "accent-soft": "rgba(217,154,86,0.15)",
    "accent-line": "rgba(217,154,86,0.32)",
    "ok": "#A3B87E", "ok-deep": "#8AA065", "ok-soft": "rgba(163,184,126,0.14)",
    "warn": "#D9AE52", "warn-soft": "rgba(217,174,82,0.14)",
    "danger": "#C98A72", "danger-soft": "rgba(201,138,114,0.14)",
    "info": "#C2A876", "info-soft": "rgba(194,168,118,0.13)",
    "ai": "#BFA3D9", "ai-soft": "rgba(191,163,217,0.13)", "ai-panel": "#2A2320",
    "line": "rgba(237,224,204,0.08)", "line-strong": "rgba(237,224,204,0.14)",
  },
};

export const THEME_OPTIONS = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "shield", label: "Shield" },
];

const KEY = "cik_theme_v1";

export function getTheme(fallback) {
  try {
    return localStorage.getItem(KEY) || fallback || "dark";
  } catch (e) {
    return fallback || "dark";
  }
}

export function setTheme(id) {
  try {
    localStorage.setItem(KEY, id);
  } catch (e) {
    /* storage unavailable — no-op */
  }
}

// themeSet defaults to the ops/dark-neutral track so existing callers
// (Founder/Operator Command Center) keep working unchanged; pass
// CONSUMER_THEMES for brand-warm surfaces.
export function themeVarsStyle(themeId, themeSet) {
  const set = themeSet || THEMES;
  const t = set[themeId] || set.dark || set.light;
  return Object.keys(t).map(function (k) { return "--" + k + ":" + t[k] + ";"; }).join("");
}
