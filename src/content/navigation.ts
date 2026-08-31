import type { NavLink } from "./types";

/** Header navigation. Each href is a section id on the single page. */
export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Rooms & Pricing", href: "#rooms" },
  { label: "Food", href: "#food" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/** Footer navigation — shorter labels, same destinations. */
export const FOOTER_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "Food", href: "#food" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];
