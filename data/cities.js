// CIK — city activation model.
// A city is DATA, not code: activating a new market means adding a record
// here (and, in production, its backend counterpart) — never branching
// product code on a city name. Fort St. John is seeded as the first active
// launch city; every other record is a future/waitlist market so the model
// is proven multi-city from day one.

export const CITIES = [
  {
    id: "fort-st-john",
    name: "Fort St. John",
    region: "British Columbia",
    country: "Canada",
    timezone: "America/Vancouver — Pacific Time",
    currency: "CAD",
    status: "launching",
    activeModules: [
      "on-demand-ordering", "meal-subscriptions", "family-meal-management",
      "scheduled-grocery", "on-demand-grocery", "household-essentials", "errands-local-help", "walk-deliver",
      "family-vault", "membership-portability",
      "restaurant-operations", "kitchen-production", "dispatch-fleet",
      "driver-operations", "customer-support",
    ],
    restaurantPipeline: { applied: 14, onboarding: 5, live: 0 },
    driverPipeline: { applied: 22, approved: 6, active: 0 },
    institutionPipeline: { inquiries: 4 },
    operatingHours: "7:00 AM – 10:00 PM, 7 days a week",
    localRulesNote: "BC food-safety and delivery-licensing requirements apply to every onboarded kitchen.",
    weatherNote: "Winter routing plans account for highway closures and extreme-cold advisories.",
    marketNotes: "First activated market. Its configuration is the template every later city inherits.",
  },
  {
    id: "dawson-creek",
    name: "Dawson Creek",
    region: "British Columbia",
    country: "Canada",
    timezone: "America/Vancouver — Pacific Time",
    currency: "CAD",
    status: "waitlist",
    activeModules: [],
    marketNotes: "Neighbouring Peace Region market — natural second city.",
  },
  {
    id: "grande-prairie",
    name: "Grande Prairie",
    region: "Alberta",
    country: "Canada",
    timezone: "America/Edmonton — Mountain Time",
    currency: "CAD",
    status: "waitlist",
    activeModules: [],
    marketNotes: "Cross-border Peace Region expansion candidate.",
  },
  {
    id: "fort-mcmurray",
    name: "Fort McMurray",
    region: "Alberta",
    country: "Canada",
    timezone: "America/Edmonton — Mountain Time",
    currency: "CAD",
    status: "waitlist",
    activeModules: [],
    marketNotes: "Camp and shift-work meal demand, similar profile to Fort St. John.",
  },
  {
    id: "vancouver",
    name: "Vancouver",
    region: "British Columbia",
    country: "Canada",
    timezone: "America/Vancouver — Pacific Time",
    currency: "CAD",
    status: "coming_soon",
    activeModules: [],
    marketNotes: "Future expansion — dense urban market, later phase.",
  },
  {
    id: "calgary",
    name: "Calgary",
    region: "Alberta",
    country: "Canada",
    timezone: "America/Edmonton — Mountain Time",
    currency: "CAD",
    status: "coming_soon",
    activeModules: [],
    marketNotes: "Future expansion candidate.",
  },
  {
    id: "edmonton",
    name: "Edmonton",
    region: "Alberta",
    country: "Canada",
    timezone: "America/Edmonton — Mountain Time",
    currency: "CAD",
    status: "coming_soon",
    activeModules: [],
    marketNotes: "Future expansion candidate.",
  },
];

export function activeCity() {
  return CITIES.find(function (c) { return c.status === "launching" || c.status === "active"; }) || CITIES[0];
}

export function cityById(id) {
  return CITIES.find(function (c) { return c.id === id; });
}
