import type { Food } from "./types";

/**
 * FOOD INFORMATION LIVES HERE AND NOWHERE ELSE.
 *
 * All seven days are listed so the week reads as a real week. Only the four
 * days the owner confirmed carry a special; the rest have an empty `specials`
 * array and the UI shows "Home-style meals" rather than inventing a dish.
 * Add a dish to any day and it appears on the site immediately.
 */
export const FOOD: Food = {
  weeklyMenu: [
    { day: "Sunday", specials: [] },
    { day: "Monday", specials: ["Egg Curry"] },
    { day: "Tuesday", specials: [] },
    { day: "Wednesday", specials: ["Chicken"] },
    { day: "Thursday", specials: [] },
    { day: "Friday", specials: ["Egg Curry"] },
    { day: "Saturday", specials: ["Chicken"] },
  ],

  snacks: ["Aloo Paratha", "Chowmein", "Burger", "Roti Sabji", "Muffins"],

  /** The owner said "many more varieties", so the list is openly partial. */
  snacksArePartial: true,
};

/** Days carrying a confirmed special, for the menu rail and the FAQ. */
export function specialDays() {
  return FOOD.weeklyMenu.filter((entry) => entry.specials.length > 0);
}

/** Every day serving a named dish, e.g. daysServing("Chicken"). */
export function daysServing(dish: string): string[] {
  return FOOD.weeklyMenu
    .filter((entry) => entry.specials.some((s) => s.toLowerCase() === dish.toLowerCase()))
    .map((entry) => entry.day);
}
