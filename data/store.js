// CIK — shared client-side submission store.
// Simulates the intake layer for every public lead/request form across CIK
// surfaces (public website, consumer app, restaurant/driver onboarding).
// Backed by localStorage only — no network calls, no fake payments. Every
// call site passes a stable `type` + plain `payload` object, which maps
// directly onto a future POST /leads-style backend endpoint — swap this
// module for real RPCs without touching any calling UI.

const KEY = "cik_os_submissions_v1";

function readAll() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function writeAll(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    /* storage unavailable — no-op */
  }
}

export function addSubmission(type, payload) {
  const all = readAll();
  const record = {
    id: "sub_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8),
    type: type,
    payload: payload || {},
    status: "new", // operator pipeline stage — Founder/Operator Command Center
    productionStage: "new", // kitchen production stage — Restaurant/Partner Command Center
    createdAt: new Date().toISOString(),
  };
  all.unshift(record);
  writeAll(all);
  return record;
}

// Restaurant/Partner Command Center tracks fulfillment separately from the
// operator's own pipeline stage (both live on the same record, different
// fields, so neither surface overwrites the other's view of a request).
export function updateProductionStage(id, stage) {
  const all = readAll();
  const idx = all.findIndex(function (r) { return r.id === id; });
  if (idx >= 0) {
    all[idx].productionStage = stage;
    all[idx].productionUpdatedAt = new Date().toISOString();
    writeAll(all);
  }
  return all;
}

export function getSubmissions() {
  return readAll();
}

export function getSubmissionsByType(type) {
  return readAll().filter(function (r) { return r.type === type; });
}

export function updateSubmissionStatus(id, status) {
  const all = readAll();
  const idx = all.findIndex(function (r) { return r.id === id; });
  if (idx >= 0) {
    all[idx].status = status;
    all[idx].updatedAt = new Date().toISOString();
    writeAll(all);
  }
  return all;
}

export function countByType() {
  const all = readAll();
  const counts = {};
  all.forEach(function (r) {
    counts[r.type] = (counts[r.type] || 0) + 1;
  });
  return counts;
}

export function clearAllSubmissions() {
  writeAll([]);
}

export const SUBMISSION_TYPES = {
  CONTACT_GENERAL: "contact_general",
  FAMILY_EARLY_ACCESS: "family_early_access",
  RESTAURANT_PARTNER_APPLICATION: "restaurant_partner_application",
  WORKPLACE_INQUIRY: "workplace_inquiry",
  INSTITUTION_INQUIRY: "institution_inquiry",
  HOTEL_INQUIRY: "hotel_inquiry",
  DRIVER_APPLICATION: "driver_application",
  CITY_OPERATOR_INQUIRY: "city_operator_inquiry",
  SUPPLIER_INQUIRY: "supplier_inquiry",
  CITY_EXPANSION_REQUEST: "city_expansion_request",
  SENIOR_MEAL_REQUEST: "senior_meal_request",
  ON_DEMAND_INTEREST: "on_demand_interest",
  MEAL_SUBSCRIPTION_REQUEST: "meal_subscription_request",
  SCHEDULED_GROCERY_REQUEST: "scheduled_grocery_request",
  ON_DEMAND_GROCERY_REQUEST: "on_demand_grocery_request",
  ERRAND_REQUEST: "errand_request",
  WALK_DELIVER_REQUEST: "walk_deliver_request",
  CORPORATE_OFFICE_INQUIRY: "corporate_office_inquiry",
  TRUCK_DRIVER_OS_INQUIRY: "truck_driver_os_inquiry",
  WORKPLACE_ACCESS_REQUEST: "workplace_access_request",
  INSTITUTION_ACCESS_REQUEST: "institution_access_request",
};
