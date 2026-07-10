// CIK — the 8 audiences the public site and consumer/partner surfaces are
// built around. Shared so the Home hub grid, footer sitemap, and the
// audience pages themselves (cross-links) never drift out of sync.
// `page` matches the routing id used by Public-Website-Audiences.dc.html.

export const AUDIENCES = [
  { page: "for-restaurants", label: "Restaurants", blurb: "Run orders, subscriptions, and delivery from one dashboard.", icon: "flame", status: "partner_onboarding" },
  { page: "for-families", label: "Families", blurb: "Household meal plans, budgeting, and on-demand ordering.", icon: "users", status: "launching" },
  { page: "for-workplaces", label: "Workplaces / Industrial Workers", blurb: "Shift-friendly meals and essentials for industrial teams.", icon: "briefcase", status: "pilot_interest" },
  { page: "for-corporate", label: "Corporate Offices / Office Teams", blurb: "Office lunches, meeting meals, and scheduled team orders.", icon: "briefcase", status: "pilot_interest" },
  { page: "for-hospitals", label: "Hospitals & Institutions", blurb: "Meal access programs for hospitals and care facilities.", icon: "check", status: "waitlist" },
  { page: "for-hotels", label: "Hotels", blurb: "Guest meal programs for hotel partners.", icon: "moon", status: "waitlist" },
  { page: "for-drivers", label: "Drivers (Courier)", blurb: "Delivery and pickup work, one city at a time.", icon: "truck", status: "partner_onboarding" },
  { page: "for-truck-drivers", label: "Truck Drivers", blurb: "Meals, essentials, and receipt-friendly requests on the road.", icon: "truck", status: "pilot_interest" },
  { page: "for-city-operators", label: "City Operators", blurb: "Bring the CIK operating system to your city or region.", icon: "grid", status: "coming_soon" },
  { page: "for-suppliers", label: "Suppliers & Warehouses", blurb: "Ingredient sourcing, storage, and fulfillment.", icon: "box", status: "coming_soon" },
];

export function audienceByPage(page) {
  return AUDIENCES.find(function (a) { return a.page === page; });
}
