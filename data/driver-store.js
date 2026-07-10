// CIK — Driver App local working state.
// Same local-only pattern as data/partner-store.js. Scoped to ONE sample
// demo driver account (no real multi-driver auth yet). Sample tasks are
// clearly-labeled demo data — never derived from real dispatch, since no
// live dispatch backend exists.

const KEY_PROFILE = "cik_driver_profile_v1";
const KEY_VEHICLE = "cik_driver_vehicle_v1";
const KEY_SCHEDULE = "cik_driver_schedule_v1";
const KEY_TASKS = "cik_driver_tasks_v3";
const KEY_APP_SUB_ID = "cik_driver_app_submission_id_v1";
const KEY_CITY = "cik_driver_city_v1";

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

const DEFAULT_PROFILE = { name: "Sample Driver", email: "", phone: "" };
const DEFAULT_VEHICLE = { type: "Car", plate: "", insuranceConfirmed: false, winterReadyConfirmed: false };
const DEFAULT_SCHEDULE = {
  days: [
    { day: "Mon", available: true }, { day: "Tue", available: true }, { day: "Wed", available: true },
    { day: "Thu", available: true }, { day: "Fri", available: true }, { day: "Sat", available: false }, { day: "Sun", available: false },
  ],
};
const DEFAULT_TASKS = [
  { id: "task_1", kind: "on_demand_interest", label: "Meal delivery", pickup: "Partner kitchen · Fort St. John", area: "North Hill area", window: "As soon as possible", status: "requires_operator_dispatch" },
  { id: "task_2", kind: "meal_subscription_request", label: "Subscription meal delivery", pickup: "Partner kitchen · Fort St. John", area: "Downtown", window: "Morning window", status: "available" },
  { id: "task_3", kind: "senior_meal_request", label: "Senior Meals support", pickup: "Partner kitchen · Fort St. John", area: "Residential — caregiver coordination", window: "Midday window", status: "requires_operator_review", isSenior: true },
  { id: "task_4", kind: "institutional", label: "Workplace program delivery", pickup: "Partner kitchen · Fort St. John", area: "Business park", window: "Lunch window", status: "assigned_demo", isInstitutional: true },
  { id: "task_5", kind: "on_demand_grocery_request", label: "Grocery delivery", pickup: "Grocery partner · Fort St. John", area: "Southridge", window: "Next 1–2 days", status: "available" },
  { id: "task_6", kind: "on_demand_grocery_request", label: "Essentials pickup", pickup: "Local store · Fort St. John", area: "Downtown", window: "This week", status: "available" },
  { id: "task_7", kind: "errand_request", label: "Errand / local help", pickup: "Local pickup · Fort St. John", area: "Residential", window: "Flexible", status: "requires_operator_review", isErrand: true },
  { id: "task_8", kind: "walk_deliver_request", label: "Walk & Deliver", pickup: "Local pickup · Fort St. John", area: "Short-distance, walking/bike-friendly", window: "Flexible", status: "requires_operator_review", isWalkDeliver: true },
  { id: "task_9", kind: "truck_driver_os_inquiry", label: "Truck Driver meal support", pickup: "Partner kitchen · Fort St. John", area: "Highway service-road pickup point", window: "Coordinated by phone/text", status: "requires_operator_review", isTruckSupport: true },
];

export function getProfile() { return readJSON(KEY_PROFILE, DEFAULT_PROFILE); }
export function saveProfile(patch) { const next = Object.assign({}, getProfile(), patch); writeJSON(KEY_PROFILE, next); return next; }

export function getVehicle() { return readJSON(KEY_VEHICLE, DEFAULT_VEHICLE); }
export function saveVehicle(patch) { const next = Object.assign({}, getVehicle(), patch); writeJSON(KEY_VEHICLE, next); return next; }

export function getSchedule() { return readJSON(KEY_SCHEDULE, DEFAULT_SCHEDULE); }
export function saveSchedule(next) { writeJSON(KEY_SCHEDULE, next); return next; }

export function getTasks() { return readJSON(KEY_TASKS, DEFAULT_TASKS); }
export function updateTaskStatus(id, status) {
  const all = getTasks();
  const idx = all.findIndex(function (t) { return t.id === id; });
  if (idx >= 0) { all[idx].status = status; writeJSON(KEY_TASKS, all); }
  return all;
}

export function getAppSubmissionId() {
  try { return localStorage.getItem(KEY_APP_SUB_ID) || null; } catch (e) { return null; }
}
export function setAppSubmissionId(id) {
  try { localStorage.setItem(KEY_APP_SUB_ID, id); } catch (e) { /* ignore */ }
}

export function getCityId() {
  try { return localStorage.getItem(KEY_CITY) || "fort-st-john"; } catch (e) { return "fort-st-john"; }
}
export function setCityId(id) {
  try { localStorage.setItem(KEY_CITY, id); } catch (e) { /* ignore */ }
}
