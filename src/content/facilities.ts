import type { Facility } from "./types";

/**
 * What the hostel actually offers.
 *
 * Only claims the owner confirmed. Deliberately absent: 24/7 security, CCTV,
 * guards, biometric access, laundry, hot water, backup power. Do not add any of
 * these until the owner confirms them — a hostel claim that turns out to be
 * untrue is the fastest way to lose a parent's trust.
 */
export const FACILITIES: Facility[] = [
  {
    id: "food",
    title: "High-Quality Food",
    description:
      "Nutritious and tasty home-style meals, with special chicken and egg curry days through the week.",
    icon: "pot",
  },
  {
    id: "wifi",
    title: "Good Wi-Fi",
    description:
      "Reliable Wi-Fi for study, work, communication and entertainment.",
    icon: "wifi",
  },
  {
    id: "washrooms",
    title: "Clean Washrooms",
    description: "Well-maintained and clean washroom facilities.",
    icon: "droplet",
  },
  {
    id: "hygiene",
    title: "Hygiene",
    description:
      "A strong focus on cleanliness and hygiene throughout the living environment.",
    icon: "sparkle",
  },
  {
    id: "safe",
    title: "Safe Environment",
    description: "A secure, comfortable and welcoming environment for residents.",
    icon: "shield",
  },
  {
    id: "home",
    title: "Comfortable, Home-Like",
    description:
      "A warm atmosphere that feels more like home than a traditional hostel.",
    icon: "home",
  },
];
