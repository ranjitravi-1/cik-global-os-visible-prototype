// CIK — global module / product status registry.
// Single source of truth for every module across the OS. Public website,
// founder console, and consumer app all read this file so the status of
// e.g. "POS Integration" can never drift between surfaces.

export const MODULE_CATEGORIES = [
  { id: "ordering", label: "Ordering & Meals", icon: "bowl" },
  { id: "account", label: "Account & Membership", icon: "box" },
  { id: "grocery", label: "Grocery & Essentials", icon: "bag" },
  { id: "restaurant", label: "Restaurant Operations", icon: "flame" },
  { id: "dispatch", label: "Dispatch & Driver Operations", icon: "truck" },
  { id: "institutional", label: "Institutional & Corporate Access", icon: "briefcase" },
  { id: "finance", label: "Finance & Fulfillment", icon: "dollar" },
  { id: "trust", label: "Trust, Support & Security", icon: "users" },
  { id: "intelligence", label: "AI & Intelligence", icon: "sparkle" },
];

export const MODULES = [
  { id: "on-demand-ordering", name: "On-Demand Ordering", category: "ordering", status: "launching", blurb: "Order now from onboarded local kitchens." },
  { id: "meal-subscriptions", name: "Meal Subscriptions", category: "ordering", status: "launching", blurb: "Recurring weekly plans, like the Morning and Dinner Plans." },
  { id: "family-meal-management", name: "Family Meal Management", category: "ordering", status: "launching", blurb: "One household account with shared meal planning." },
  { id: "senior-meals", name: "Senior Meals", category: "ordering", status: "waitlist", blurb: "Recurring senior meal interest and meal planning for families." },
  { id: "sip-pass", name: "Sip Pass", category: "ordering", status: "waitlist", blurb: "One drink a day from the CIK beverage line." },
  { id: "loyalty-memberships", name: "Loyalty / Memberships", category: "ordering", status: "coming_soon", blurb: "Cross-city membership perks and portability." },
  { id: "truck-driver-os", name: "Truck Drivers", category: "ordering", status: "pilot_interest", blurb: "Meals, essentials, and receipt-friendly requests for drivers passing through or working near a CIK city." },

  { id: "scheduled-grocery", name: "Scheduled Grocery", category: "grocery", status: "launching", blurb: "Weekly, biweekly, or monthly grocery and household-essentials planning. Request-based." },
  { id: "on-demand-grocery", name: "On-Demand Grocery", category: "grocery", status: "launching", blurb: "Same-day or near-term grocery and essentials requests. Request-based, no live checkout." },
  { id: "household-essentials", name: "Household Essentials", category: "grocery", status: "launching", blurb: "Everyday non-food essentials, requested alongside a grocery order or on their own." },
  { id: "errands-local-help", name: "Errands / Local Help", category: "grocery", status: "launching", blurb: "Small lawful local tasks — essentials pickup, drop-offs, basic help. Every request is reviewed before acceptance." },
  { id: "walk-deliver", name: "Walk & Deliver", category: "grocery", status: "launching", blurb: "Short-distance local pickup/drop-off and nearby help, reviewed before acceptance." },

  { id: "universal-vault", name: "Universal Vault", category: "account", status: "coming_soon", blurb: "One account layer for household members, preferences, receipts, and city portability." },
  { id: "family-vault", name: "Family Vault", category: "account", status: "launching", blurb: "Shared household members and permissions — who can request what, for your family." },
  { id: "membership-portability", name: "Membership Portability", category: "account", status: "launching", blurb: "Your CIK account and plans travel with you between activated cities." },

  { id: "restaurant-operations", name: "Restaurant Operations", category: "restaurant", status: "partner_onboarding", blurb: "Order queue, production view, and menu management for partner kitchens." },
  { id: "kitchen-production", name: "Kitchen Production", category: "restaurant", status: "partner_onboarding", blurb: "Live prep and station status for onboarded kitchens." },
  { id: "pos-integration", name: "POS Integration", category: "restaurant", status: "requires_integration", blurb: "Two-way sync with a restaurant's existing point-of-sale system." },
  { id: "print-routing", name: "Print Routing", category: "restaurant", status: "requires_integration", blurb: "Auto-routes tickets to the right kitchen printer or station." },

  { id: "dispatch-fleet", name: "Dispatch & Fleet", category: "dispatch", status: "launching", blurb: "Assigns and tracks deliveries across the active driver fleet." },
  { id: "driver-operations", name: "Driver Operations", category: "dispatch", status: "partner_onboarding", blurb: "Driver onboarding, tasks, routes, and delivery workflow." },

  { id: "corporate-meals", name: "Corporate Offices / Office Teams", category: "institutional", status: "pilot_interest", blurb: "Office lunches, meeting meals, staff meal programs, and scheduled team orders." },
  { id: "workplace-industrial", name: "Workplaces / Industrial Workers", category: "institutional", status: "pilot_interest", blurb: "Shift-friendly meals and essentials for industrial, field, and oilfield workplaces." },
  { id: "hospital-institution-meals", name: "Hospital / Institution Meals", category: "institutional", status: "waitlist", blurb: "Meal access programs for hospitals and care institutions." },
  { id: "hotel-meals", name: "Hotel Meals", category: "institutional", status: "waitlist", blurb: "Guest meal programs for hotel partners." },

  { id: "warehouse-fulfillment", name: "Warehouse / Fulfillment", category: "finance", status: "coming_soon", blurb: "Storage and fulfillment for packaged and retail items." },
  { id: "supplier-procurement", name: "Supplier / Procurement", category: "finance", status: "coming_soon", blurb: "Ingredient and supply sourcing for partner kitchens." },
  { id: "finance-settlement", name: "Finance & Settlement", category: "finance", status: "internal_only", blurb: "Calculates and schedules partner and driver payouts." },
  { id: "refunds", name: "Refunds", category: "finance", status: "requires_approval", blurb: "Customer refund requests, reviewed by the operator team." },

  { id: "customer-support", name: "Customer Support", category: "trust", status: "launching", blurb: "Support and escalation for customers, partners, and drivers." },
  { id: "security-operations", name: "Security Operations", category: "trust", status: "internal_only", blurb: "Account security, fraud review, and access control." },
  { id: "human-approval", name: "Human Approval", category: "trust", status: "internal_only", blurb: "Routes high-risk actions to a human operator before they take effect." },

  { id: "ai-operations", name: "AI Operations", category: "intelligence", status: "internal_only", blurb: "AI-assisted recommendations for kitchen and dispatch operators." },
  { id: "external-intelligence", name: "External Intelligence", category: "intelligence", status: "requires_integration", blurb: "External demand, weather, and market signals." },
];

export function modulesByCategory(categoryId) {
  return MODULES.filter(function (m) { return m.category === categoryId; });
}

export function moduleById(id) {
  return MODULES.find(function (m) { return m.id === id; });
}
