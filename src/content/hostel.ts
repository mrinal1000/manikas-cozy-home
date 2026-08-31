import type { Hostel } from "./types";
import { todo } from "./types";

/**
 * Identity, contact and location.
 *
 * Everything the owner has not yet supplied is wrapped in `todo(...)` and shows
 * on the site as a visible "to be confirmed" chip. Replace a `todo(...)` with a
 * plain string and it renders as real content — no other file needs touching.
 */
export const HOSTEL: Hostel = {
  name: "Manika's Cozy Home",
  shortName: "Manika's",
  tagline: "A clean, comfortable and safe home away from home.",
  description:
    "Manika's Cozy Home is a home-style place to live, not a hotel and not a " +
    "dormitory. Rooms are comfortable, washrooms are kept clean, the Wi-Fi is " +
    "good enough to study and work on, and the kitchen cooks proper home-style " +
    "food every day.",

  contact: {
    phone: todo("Phone number", "The number residents and parents should call."),
    whatsappNumber: todo(
      "WhatsApp number",
      "Digits only with country code, e.g. 9779800000000. Used to build the chat link.",
    ),
    email: todo("Email address"),
    social: {
      facebook: todo("Facebook page URL"),
      instagram: todo("Instagram profile URL"),
      tiktok: todo("TikTok profile URL"),
    },
  },

  location: {
    address: todo("Full hostel address"),
    city: todo("City / area"),
    nearbyInstitutions: todo(
      "Nearby colleges and universities",
      "Students compare hostels by how far they are from campus — this matters.",
    ),
    landmarks: todo("Nearby landmarks"),
    transport: todo("How to get here", "Bus routes, main road, walking time."),
    mapsUrl: todo("Google Maps share link", "Drives the Get directions button."),
    mapEmbedUrl: todo(
      "Google Maps embed URL",
      "Optional. Maps > Share > Embed a map > copy the src value.",
    ),
  },
};

/**
 * Builds a WhatsApp deep link with the message already written.
 * Returns undefined while the number is still a placeholder, so callers can
 * hide the button rather than render a link that goes nowhere.
 */
export function whatsappLink(message: string): string | undefined {
  const number = HOSTEL.contact.whatsappNumber;
  if (typeof number !== "string") return undefined;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function telLink(): string | undefined {
  const phone = HOSTEL.contact.phone;
  if (typeof phone !== "string") return undefined;
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function emailLink(subject: string): string | undefined {
  const email = HOSTEL.contact.email;
  if (typeof email !== "string") return undefined;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

/** The default message used by every "Enquire now" action. */
export const ENQUIRY_MESSAGE =
  "Hello! I would like to enquire about a room at Manika's Cozy Home.";
