/**
 * Content contract for Manika's Cozy Home.
 *
 * These types are the single source of truth for the SHAPE of the site's
 * content. Today the values live in plain TypeScript files next to this one.
 * When a CMS or API replaces them, keep these interfaces and change only where
 * the data is fetched from — every component reads through them, so nothing in
 * the UI needs rewriting.
 */

/* ------------------------------------------------------------------ *
 * Placeholders
 *
 * Some facts genuinely are not known yet — the address, the phone number, the
 * pricing period. Rather than inventing them or leaving an empty string that
 * silently renders as nothing, they are marked with `todo()`. The UI renders
 * these as visible "to be confirmed" chips, so nobody mistakes a gap for a
 * fact, and a search for `todo(` lists everything still outstanding.
 * ------------------------------------------------------------------ */

export interface Placeholder {
  readonly __placeholder: true;
  /** What will eventually live here, e.g. "Full hostel address". */
  readonly label: string;
  /** Optional extra instruction for whoever fills it in. */
  readonly note?: string;
}

export function todo(label: string, note?: string): Placeholder {
  return { __placeholder: true, label, note };
}

export function isPlaceholder(value: unknown): value is Placeholder {
  return (
    typeof value === "object" &&
    value !== null &&
    "__placeholder" in value &&
    (value as Placeholder).__placeholder === true
  );
}

/** A value that is either confirmed content or an explicit gap. */
export type Maybe<T> = T | Placeholder;

/** Narrow a Maybe to a real value, or undefined when still outstanding. */
export function confirmed<T>(value: Maybe<T>): T | undefined {
  return isPlaceholder(value) ? undefined : value;
}

/* ------------------------------------------------------------------ *
 * Content shapes
 * ------------------------------------------------------------------ */

export interface ContactDetails {
  phone: Maybe<string>;
  /** Digits only, international format, e.g. "9779800000000". */
  whatsappNumber: Maybe<string>;
  email: Maybe<string>;
  social: {
    facebook: Maybe<string>;
    instagram: Maybe<string>;
    tiktok: Maybe<string>;
  };
}

export interface LocationDetails {
  address: Maybe<string>;
  city: Maybe<string>;
  /** Nearby colleges and universities, for students comparing options. */
  nearbyInstitutions: Maybe<string[]>;
  landmarks: Maybe<string[]>;
  transport: Maybe<string[]>;
  /** A share link from Google Maps. Drives the "Get directions" button. */
  mapsUrl: Maybe<string>;
  /** An <iframe> embed src from Google Maps, if the owner wants a live map. */
  mapEmbedUrl: Maybe<string>;
}

export interface Hostel {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  contact: ContactDetails;
  location: LocationDetails;
}

export interface Room {
  id: string;
  name: string;
  /** Numeric so it can be formatted and compared. Never a pre-formatted string. */
  price: number;
  currency: "NPR";
  occupants: number;
  description: string;
  facilities: string[];
}

export interface Pricing {
  rooms: Room[];
  admissionFee: number;
  currency: "NPR";
  /**
   * Whether the room price is monthly, per semester or otherwise has NOT been
   * confirmed by the owner, so it is deliberately not stated anywhere on the
   * site. Fill this in and the label updates everywhere at once.
   */
  period: Maybe<string>;
  /** Anything else the owner wants shown next to the prices. */
  notes: Maybe<string[]>;
}

export interface MenuDay {
  day: "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  /** Confirmed special dishes. An empty array means nothing confirmed for that day. */
  specials: string[];
}

export interface Food {
  weeklyMenu: MenuDay[];
  snacks: string[];
  /** True when the snack list is known to be partial. */
  snacksArePartial: boolean;
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  /** Key into the icon map in components/Icon.tsx. */
  icon: string;
}

export interface GalleryCategory {
  id: string;
  title: string;
  description: string;
  images: GalleryImage[];
}

export interface GalleryImage {
  id: string;
  /**
   * Path to the real photograph, relative to `public/`, e.g.
   * "/images/rooms/double-01.jpg". Leave as a Placeholder until the owner's
   * photo is dropped in — the UI draws an illustrated stand-in instead.
   */
  src: Maybe<string>;
  /** Always written, so the alt text is ready the moment a photo lands. */
  alt: string;
  /** Chooses which illustrated stand-in to draw while `src` is outstanding. */
  motif: "room" | "food" | "dining" | "washroom" | "common" | "exterior";
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}
