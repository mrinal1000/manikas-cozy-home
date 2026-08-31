import type { GalleryCategory } from "./types";
import { todo } from "./types";

/**
 * GALLERY IMAGES LIVE HERE AND NOWHERE ELSE.
 *
 * To use a real photograph:
 *   1. Drop the file into `public/images/`, e.g. public/images/rooms/double-01.jpg
 *   2. Change that image's `src` from todo(...) to "/images/rooms/double-01.jpg"
 *   3. Check the `alt` text still describes the photo
 *
 * Until then the UI draws an illustrated stand-in chosen by `motif`, so the
 * layout is already correct and swapping in photos changes nothing else.
 * Add or remove images freely — the grid adapts.
 */
export const GALLERY: GalleryCategory[] = [
  {
    id: "rooms",
    title: "Rooms",
    description: "Where residents sleep, study and keep their things.",
    images: [
      { id: "room-1", src: todo("Photo of a double sharing room"), alt: "A double sharing room at Manika's Cozy Home", motif: "room" },
      { id: "room-2", src: todo("Photo of a triple sharing room"), alt: "A triple sharing room at Manika's Cozy Home", motif: "room" },
      { id: "room-3", src: todo("Photo of a four sharing room"), alt: "A four sharing room at Manika's Cozy Home", motif: "room" },
    ],
  },
  {
    id: "food",
    title: "Food",
    description: "Home-style meals cooked fresh each day.",
    images: [
      { id: "food-1", src: todo("Photo of a full meal plate"), alt: "A home-style meal served at Manika's Cozy Home", motif: "food" },
      { id: "food-2", src: todo("Photo of a chicken day meal"), alt: "Chicken served on a special menu day", motif: "food" },
      { id: "food-3", src: todo("Photo of high tea snacks"), alt: "High tea snacks served at Manika's Cozy Home", motif: "food" },
    ],
  },
  {
    id: "dining",
    title: "Dining",
    description: "Where everyone eats together.",
    images: [
      { id: "dining-1", src: todo("Photo of the dining area"), alt: "The dining area at Manika's Cozy Home", motif: "dining" },
      { id: "dining-2", src: todo("Photo of the kitchen or serving area"), alt: "The kitchen and serving area", motif: "dining" },
    ],
  },
  {
    id: "washrooms",
    title: "Washrooms",
    description: "Kept clean and well maintained.",
    images: [
      { id: "wash-1", src: todo("Photo of a washroom"), alt: "A clean washroom at Manika's Cozy Home", motif: "washroom" },
      { id: "wash-2", src: todo("Photo of the washing area"), alt: "The washing area", motif: "washroom" },
    ],
  },
  {
    id: "common",
    title: "Common Areas",
    description: "Shared spaces to sit, study and relax.",
    images: [
      { id: "common-1", src: todo("Photo of the common sitting area"), alt: "The common sitting area", motif: "common" },
      { id: "common-2", src: todo("Photo of the study area"), alt: "The shared study area", motif: "common" },
    ],
  },
  {
    id: "exterior",
    title: "Exterior",
    description: "The building and its surroundings.",
    images: [
      { id: "ext-1", src: todo("Photo of the building from outside"), alt: "Manika's Cozy Home seen from the street", motif: "exterior" },
      { id: "ext-2", src: todo("Photo of the entrance"), alt: "The entrance to Manika's Cozy Home", motif: "exterior" },
    ],
  },
];
