/**
 * Every piece of editable content on the site, exported from one place.
 *
 * Components import from `@/content` and never hold content of their own. That
 * is what makes a CMS swap possible later: replace the modules behind this
 * barrel with fetched data and the components are unchanged.
 */
export * from "./types";
export { HOSTEL, whatsappLink, telLink, emailLink, ENQUIRY_MESSAGE } from "./hostel";
export { PRICING, formatPrice } from "./rooms";
export { FOOD, specialDays, daysServing } from "./food";
export { FACILITIES } from "./facilities";
export { GALLERY } from "./gallery";
export { FAQS } from "./faqs";
export { NAV_LINKS, FOOTER_LINKS } from "./navigation";
