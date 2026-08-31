import type { Pricing } from "./types";
import { todo } from "./types";

/**
 * ROOM PRICES LIVE HERE AND NOWHERE ELSE.
 *
 * To change a price, edit the `price` number below. Room cards, the FAQ and
 * every other mention update automatically, because they all read from here.
 * Prices are numbers, not strings, so they format consistently.
 */
export const PRICING: Pricing = {
  currency: "NPR",

  rooms: [
    {
      id: "double-sharing",
      name: "Double Sharing Room",
      price: 14000,
      currency: "NPR",
      occupants: 2,
      description:
        "The most private option. A room shared with one other resident, with " +
        "space to study and keep your things.",
      facilities: ["Shared between 2", "Study space", "Storage for each resident", "Good Wi-Fi"],
    },
    {
      id: "triple-sharing",
      name: "Triple Sharing Room",
      price: 12500,
      currency: "NPR",
      occupants: 3,
      description:
        "A balance of space and cost. Shared with two others, with room to " +
        "work and rest.",
      facilities: ["Shared between 3", "Study space", "Storage for each resident", "Good Wi-Fi"],
    },
    {
      id: "four-sharing",
      name: "Four Sharing Room",
      price: 12000,
      currency: "NPR",
      occupants: 4,
      description:
        "The most affordable room, shared with three others — sociable, and " +
        "easiest on the budget.",
      facilities: ["Shared between 4", "Study space", "Storage for each resident", "Good Wi-Fi"],
    },
  ],

  admissionFee: 2000,

  /**
   * NOT CONFIRMED. Whether NPR 14,000 is per month, per semester or otherwise
   * has not been stated by the owner, so the site does not claim either way.
   * Replace with e.g. "per month" and every price label updates at once.
   */
  period: todo(
    "Pricing period",
    'Is the room price per month, per semester, or something else? Replace this with e.g. "per month".',
  ),

  notes: todo(
    "Anything else shown with the prices",
    "For example what the price includes, or when payment is due.",
  ),
};

/** Formats a number as an NPR price string. One implementation, used everywhere. */
export function formatPrice(amount: number): string {
  return `NPR ${amount.toLocaleString("en-IN")}`;
}
