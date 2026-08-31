import { daysServing, FOOD } from "./food";
import { formatPrice, PRICING } from "./rooms";
import type { Faq } from "./types";
import { confirmed } from "./types";

/**
 * FAQ answers are BUILT FROM the pricing and food data rather than retyped, so
 * an answer can never contradict a room card. Change a price in rooms.ts and
 * the matching answer here changes with it.
 *
 * Questions whose answer depends on information the owner has not given are
 * answered honestly — "get in touch" — rather than guessed at.
 */
function roomAnswer(id: string): string {
  const room = PRICING.rooms.find((r) => r.id === id);
  if (!room) return "Please get in touch and we will confirm.";
  const period = confirmed(PRICING.period);
  const priceText = period ? `${formatPrice(room.price)} ${period}` : formatPrice(room.price);
  return `A ${room.name.toLowerCase()} is ${priceText}, shared between ${room.occupants} residents. There is also a one-time admission fee of ${formatPrice(PRICING.admissionFee)}.`;
}

function list(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export const FAQS: Faq[] = [
  {
    id: "options",
    question: "What room options are available?",
    answer: `There are three: ${list(
      PRICING.rooms.map((r) => r.name.toLowerCase()),
    )}. Every room has study space, storage for each resident and Wi-Fi.`,
  },
  { id: "double", question: "How much does a double sharing room cost?", answer: roomAnswer("double-sharing") },
  { id: "triple", question: "How much does a triple sharing room cost?", answer: roomAnswer("triple-sharing") },
  { id: "four", question: "How much does a four sharing room cost?", answer: roomAnswer("four-sharing") },
  {
    id: "admission",
    question: "What is the admission fee?",
    answer: `The admission fee is ${formatPrice(
      PRICING.admissionFee,
    )}. It is paid once when you join, separately from the room price.`,
  },
  {
    id: "food",
    question: "Is food provided?",
    answer:
      "Yes. Home-style meals are cooked fresh every day, and there are special dishes on set days through the week. High tea snacks are served alongside your stay.",
  },
  {
    id: "chicken",
    question: "What days is chicken served?",
    answer: `Chicken is served on ${list(daysServing("Chicken"))}.`,
  },
  {
    id: "egg",
    question: "What days is egg curry served?",
    answer: `Egg curry is served on ${list(daysServing("Egg Curry"))}.`,
  },
  {
    id: "snacks",
    question: "What kind of high tea snacks are served?",
    answer: `Snacks include ${list(FOOD.snacks)}${
      FOOD.snacksArePartial ? ", and many more varieties" : ""
    }. The selection changes, so ask us what is being served this week.`,
  },
  {
    id: "wifi",
    question: "Is Wi-Fi available?",
    answer:
      "Yes. There is good Wi-Fi throughout, reliable enough for study, online classes, work and entertainment.",
  },
  {
    id: "washrooms",
    question: "Are the washrooms clean?",
    answer:
      "Yes. Washrooms are well maintained and cleaning is part of the daily routine, along with hygiene throughout the rest of the building.",
  },
  {
    id: "enquire",
    question: "How can I enquire about a room?",
    answer:
      "Call or message us on WhatsApp, or send an email. Tell us which room you are interested in and when you would like to move in, and we will take it from there.",
  },
];
