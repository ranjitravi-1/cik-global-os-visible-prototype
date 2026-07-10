// CIK — Founder/Operator local working-state store.
// Separate from data/store.js (public submissions, the producer/consumer
// contract with the public website). This file holds OPERATOR-ONLY state:
// issues/escalations, module & city status overrides, and checklist
// progress. All localStorage-backed, all swappable for real backend tables
// later — see the Handoff view in the Founder/Operator Command Center for
// the exact mapping.

const ISSUES_KEY = "cik_ops_issues_v1";
const MODULE_OVERRIDES_KEY = "cik_ops_module_overrides_v1";
const CITY_OVERRIDES_KEY = "cik_ops_city_overrides_v1";
const CHECKLIST_KEY = "cik_ops_checklists_v1";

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

// ---- Issues / escalations ----
export function getIssues() {
  return readJSON(ISSUES_KEY, []);
}
export function addIssue(payload) {
  const all = getIssues();
  const rec = Object.assign(
    {
      id: "iss_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7),
      status: "open",
      createdAt: new Date().toISOString(),
    },
    payload
  );
  all.unshift(rec);
  writeJSON(ISSUES_KEY, all);
  return all;
}
export function setIssueStatus(id, status) {
  const all = getIssues();
  const idx = all.findIndex(function (i) { return i.id === id; });
  if (idx >= 0) {
    all[idx].status = status;
    writeJSON(ISSUES_KEY, all);
  }
  return all;
}

// ---- Module status overrides: { moduleId: statusKey } ----
export function getModuleOverrides() {
  return readJSON(MODULE_OVERRIDES_KEY, {});
}
export function setModuleOverride(moduleId, statusKey) {
  const all = getModuleOverrides();
  all[moduleId] = statusKey;
  writeJSON(MODULE_OVERRIDES_KEY, all);
  return all;
}
export function clearModuleOverride(moduleId) {
  const all = getModuleOverrides();
  delete all[moduleId];
  writeJSON(MODULE_OVERRIDES_KEY, all);
  return all;
}

// ---- City overrides: { cityId: { status?, note? } } ----
export function getCityOverrides() {
  return readJSON(CITY_OVERRIDES_KEY, {});
}
export function setCityOverride(cityId, patch) {
  const all = getCityOverrides();
  all[cityId] = Object.assign({}, all[cityId], patch);
  writeJSON(CITY_OVERRIDES_KEY, all);
  return all;
}

// ---- Checklists: { checklistId: { itemId: bool } } ----
export function getAllChecklists() {
  return readJSON(CHECKLIST_KEY, {});
}
export function toggleChecklistItem(checklistId, itemId) {
  const all = readJSON(CHECKLIST_KEY, {});
  const cl = Object.assign({}, all[checklistId]);
  cl[itemId] = !cl[itemId];
  all[checklistId] = cl;
  writeJSON(CHECKLIST_KEY, all);
  return all;
}
