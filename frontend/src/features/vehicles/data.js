import { buildImage } from "../../lib/images";

/**
 * Published fleet data used by the discovery page, the detail page and the
 * homepage preview.
 *
 * Daily rates are intentionally omitted from the client: DriveNP rates are
 * produced by the availability API, so the UI presents a "Rate via API"
 * placeholder rather than inventing pricing.
 *
 * `category` values map to the discovery-page filter groups (see `filters.js`):
 * "Hatchback" | "Sedan" | "SUV" | "MPV".
 */
export const vehicles = [
  {
    id: "city-compact",
    name: "City Compact",
    category: "Hatchback",
    href: "/vehicles/city-compact",
    transmission: "Manual",
    fuel: "Petrol",
    seats: 5,
    status: "published",
    image: {
      src: buildImage(
        "professional automotive catalog photograph of a compact silver city hatchback car, three quarter front view, clean neutral light grey studio background",
        "landscape_16_9",
      ),
      alt: "Compact silver city hatchback prepared for rental",
    },
  },
  {
    id: "executive-sedan",
    name: "Executive Sedan",
    category: "Sedan",
    href: "/vehicles/executive-sedan",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    status: "published",
    image: {
      src: buildImage(
        "professional automotive catalog photograph of a dark grey executive touring sedan, three quarter front view, clean neutral light grey studio background",
        "landscape_16_9",
      ),
      alt: "Executive touring sedan prepared for rental",
    },
  },
  {
    id: "highland-suv",
    name: "Highland 4WD SUV",
    category: "SUV",
    href: "/vehicles/highland-suv",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 7,
    status: "published",
    image: {
      src: buildImage(
        "professional automotive catalog photograph of a rugged white 4WD expedition SUV, three quarter front view, clean neutral light grey studio background",
        "landscape_16_9",
      ),
      alt: "Highland 4WD SUV prepared for rental",
    },
  },
  {
    id: "urban-crossover",
    name: "Urban Crossover",
    category: "SUV",
    href: "/vehicles/urban-crossover",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    status: "published",
    image: {
      src: buildImage(
        "professional automotive catalog photograph of a modern blue urban crossover SUV, three quarter front view, clean neutral light grey studio background",
        "landscape_16_9",
      ),
      alt: "Urban crossover SUV prepared for rental",
    },
  },
  {
    id: "valley-family-mpv",
    name: "Valley Family MPV",
    category: "MPV",
    href: "/vehicles/valley-family-mpv",
    transmission: "Manual",
    fuel: "Diesel",
    seats: 7,
    status: "published",
    image: {
      src: buildImage(
        "professional automotive catalog photograph of a silver seven seat family MPV minivan, three quarter front view, clean neutral light grey studio background",
        "landscape_16_9",
      ),
      alt: "Valley family MPV prepared for rental",
    },
  },
  {
    id: "eco-electric-suv",
    name: "Eco Electric SUV",
    category: "SUV",
    href: "/vehicles/eco-electric-suv",
    transmission: "Automatic",
    fuel: "Electric",
    seats: 5,
    status: "published",
    image: {
      src: buildImage(
        "professional automotive catalog photograph of a white electric SUV with closed grille, three quarter front view, clean neutral light grey studio background",
        "landscape_16_9",
      ),
      alt: "Eco electric SUV prepared for rental",
    },
  },
];

/**
 * Fleet API states mirrored from the backend contract. Drives the state preview
 * control shared by the homepage preview grid and the discovery page.
 */
export const fleetStates = [
  { id: "ready", label: "Published Fleet" },
  { id: "loading", label: "Loading" },
  { id: "empty", label: "Empty" },
  { id: "error", label: "API Error" },
];
