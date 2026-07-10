// CIK — Restaurant/Partner Command Center local working state.
// Same pattern as data/ops-store.js: localStorage-backed, swappable for
// real backend tables. Scoped to ONE sample demo partner account — this
// build does not implement real multi-tenant auth, so there is exactly one
// local "partner" whose data lives here, clearly marked sample/demo.

const KEY_MENU = "cik_partner_menu_v1";
const KEY_PROFILE = "cik_partner_profile_v1";
const KEY_HOURS = "cik_partner_hours_v1";
const KEY_STAFF = "cik_partner_staff_v1";
const KEY_INTEGRATIONS = "cik_partner_integrations_v1";

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function writeJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    /* storage unavailable — no-op */
  }
}

const DEFAULT_MENU = [
  { id: "item_1", name: "Sample breakfast item", category: "Breakfast", price: "8.50", available: true },
  { id: "item_2", name: "Sample dinner item", category: "Lunch & Dinner", price: "14.00", available: true },
  { id: "item_3", name: "Sample beverage", category: "Drinks", price: "5.00", available: false },
];

const DEFAULT_PROFILE = {
  businessName: "Sample Kitchen Partner",
  contactName: "",
  contactEmail: "",
  cityId: "fort-st-john",
  locations: [{ id: "loc_1", label: "Main kitchen", address: "" }],
};

const DEFAULT_HOURS = {
  days: [
    { day: "Mon", open: "07:00", close: "20:00", closed: false },
    { day: "Tue", open: "07:00", close: "20:00", closed: false },
    { day: "Wed", open: "07:00", close: "20:00", closed: false },
    { day: "Thu", open: "07:00", close: "20:00", closed: false },
    { day: "Fri", open: "07:00", close: "21:00", closed: false },
    { day: "Sat", open: "08:00", close: "21:00", closed: false },
    { day: "Sun", open: "08:00", close: "18:00", closed: false },
  ],
  paused: false,
};

const DEFAULT_STAFF = [
  { id: "staff_1", name: "Sample Owner", role: "Owner / Admin (placeholder)" },
];

// ---- Menu ----
export function getMenu() { return readJSON(KEY_MENU, DEFAULT_MENU); }
export function addMenuItem(item) {
  const all = getMenu();
  const rec = Object.assign({ id: "item_" + Date.now().toString(36), available: true }, item);
  all.push(rec);
  writeJSON(KEY_MENU, all);
  return all;
}
export function updateMenuItem(id, patch) {
  const all = getMenu();
  const idx = all.findIndex(function (m) { return m.id === id; });
  if (idx >= 0) { all[idx] = Object.assign({}, all[idx], patch); writeJSON(KEY_MENU, all); }
  return all;
}
export function removeMenuItem(id) {
  const all = getMenu().filter(function (m) { return m.id !== id; });
  writeJSON(KEY_MENU, all);
  return all;
}

// ---- Business / location profile ----
export function getProfile() { return readJSON(KEY_PROFILE, DEFAULT_PROFILE); }
export function saveProfile(patch) {
  const next = Object.assign({}, getProfile(), patch);
  writeJSON(KEY_PROFILE, next);
  return next;
}

// ---- Hours & availability ----
export function getHours() { return readJSON(KEY_HOURS, DEFAULT_HOURS); }
export function saveHours(next) { writeJSON(KEY_HOURS, next); return next; }

// ---- Staff (placeholder/structure only — no real auth) ----
export function getStaff() { return readJSON(KEY_STAFF, DEFAULT_STAFF); }
export function addStaffMember(member) {
  const all = getStaff();
  const rec = Object.assign({ id: "staff_" + Date.now().toString(36) }, member);
  all.push(rec);
  writeJSON(KEY_STAFF, all);
  return all;
}
export function removeStaffMember(id) {
  const all = getStaff().filter(function (m) { return m.id !== id; });
  writeJSON(KEY_STAFF, all);
  return all;
}

// ---- POS / Print integration connection state ----
// Allowed values: not_connected | ready_for_setup | connected_demo | requires_integration
export function getIntegrations() { return readJSON(KEY_INTEGRATIONS, { pos: "not_connected", print: "not_connected" }); }
export function setIntegration(key, value) {
  const next = Object.assign({}, getIntegrations(), { [key]: value });
  writeJSON(KEY_INTEGRATIONS, next);
  return next;
}
