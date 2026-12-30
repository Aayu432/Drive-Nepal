import { buildImage } from "../../lib/images";

/** Shared prompt fragments so every catalogue image stays visually consistent. */
const STUDIO = "clean neutral light grey studio background";
const CATALOG = "professional automotive catalog photograph of";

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
 *
 * `gallery` holds the supporting shots shown after `image` on the detail page.
 * Every image carries a `label` so the gallery can caption what is on screen.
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
    description:
      "A compact hatchback sized for city traffic and short trips around the Kathmandu Valley. The manual petrol drivetrain keeps running costs low and the short body makes tight parking straightforward.",
    image: {
      label: "Front three-quarter view",
      src: buildImage(
        `${CATALOG} a compact silver city hatchback car, three quarter front view, ${STUDIO}`,
      ),
      alt: "Silver compact city hatchback photographed from the front three-quarter angle",
    },
    gallery: [
      {
        label: "Cabin and dashboard",
        src: buildImage(
          `${CATALOG} the clean cabin and dashboard of a compact city hatchback, driver viewpoint, ${STUDIO}`,
        ),
        alt: "Interior cabin and dashboard of the compact city hatchback",
      },
      {
        label: "Rear three-quarter view",
        src: buildImage(
          `${CATALOG} the rear three quarter of a compact silver city hatchback car, ${STUDIO}`,
        ),
        alt: "Rear three-quarter view of the compact city hatchback",
      },
    ],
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
    description:
      "A quiet automatic sedan suited to business travel and airport transfers. Seating for five with a luggage-friendly boot and a comfortable ride for highway journeys.",
    image: {
      label: "Front three-quarter view",
      src: buildImage(
        `${CATALOG} a dark grey executive touring sedan, three quarter front view, ${STUDIO}`,
      ),
      alt: "Dark grey executive sedan photographed from the front three-quarter angle",
    },
    gallery: [
      {
        label: "Cabin and dashboard",
        src: buildImage(
          `${CATALOG} the leather cabin and dashboard of an executive touring sedan, driver viewpoint, ${STUDIO}`,
        ),
        alt: "Interior cabin and dashboard of the executive sedan",
      },
      {
        label: "Rear three-quarter view",
        src: buildImage(
          `${CATALOG} the rear three quarter of a dark grey executive touring sedan, ${STUDIO}`,
        ),
        alt: "Rear three-quarter view of the executive sedan",
      },
    ],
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
    description:
      "A high-clearance 4WD SUV built for highway drives and hill routes. Seven seats and a diesel engine give it the range and torque needed for longer journeys outside the valley.",
    image: {
      label: "Front three-quarter view",
      src: buildImage(
        `${CATALOG} a rugged white 4WD expedition SUV, three quarter front view, ${STUDIO}`,
      ),
      alt: "White 4WD expedition SUV photographed from the front three-quarter angle",
    },
    gallery: [
      {
        label: "Cabin and dashboard",
        src: buildImage(
          `${CATALOG} the spacious cabin and dashboard of a seven seat 4WD SUV, driver viewpoint, ${STUDIO}`,
        ),
        alt: "Interior cabin and dashboard of the seven seat 4WD SUV",
      },
      {
        label: "Rear three-quarter view",
        src: buildImage(
          `${CATALOG} the rear three quarter of a rugged white 4WD expedition SUV, ${STUDIO}`,
        ),
        alt: "Rear three-quarter view of the 4WD SUV",
      },
    ],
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
    description:
      "A mid-size crossover that balances city comfort with the ground clearance needed for rougher roads. Automatic transmission and seating for five keep daily driving relaxed.",
    image: {
      label: "Front three-quarter view",
      src: buildImage(
        `${CATALOG} a modern blue urban crossover SUV, three quarter front view, ${STUDIO}`,
      ),
      alt: "Blue urban crossover SUV photographed from the front three-quarter angle",
    },
    gallery: [
      {
        label: "Cabin and dashboard",
        src: buildImage(
          `${CATALOG} the modern cabin and dashboard of an urban crossover SUV, driver viewpoint, ${STUDIO}`,
        ),
        alt: "Interior cabin and dashboard of the urban crossover SUV",
      },
      {
        label: "Rear three-quarter view",
        src: buildImage(
          `${CATALOG} the rear three quarter of a modern blue urban crossover SUV, ${STUDIO}`,
        ),
        alt: "Rear three-quarter view of the urban crossover SUV",
      },
    ],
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
    description:
      "A seven-seat MPV with flexible cabin space for families and group travel. The diesel engine keeps long-distance running costs predictable on valley and highway routes.",
    image: {
      label: "Front three-quarter view",
      src: buildImage(
        `${CATALOG} a silver seven seat family MPV minivan, three quarter front view, ${STUDIO}`,
      ),
      alt: "Silver seven seat MPV photographed from the front three-quarter angle",
    },
    gallery: [
      {
        label: "Cabin and seating",
        src: buildImage(
          `${CATALOG} the flexible three row seating cabin of a seven seat family MPV, ${STUDIO}`,
        ),
        alt: "Three-row seating cabin of the seven seat family MPV",
      },
      {
        label: "Rear three-quarter view",
        src: buildImage(
          `${CATALOG} the rear three quarter of a silver seven seat family MPV minivan, ${STUDIO}`,
        ),
        alt: "Rear three-quarter view of the seven seat MPV",
      },
    ],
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
    description:
      "A fully electric SUV with automatic transmission and no tailpipe emissions. Best suited to daily city driving and shorter regional trips within range of charging points.",
    image: {
      label: "Front three-quarter view",
      src: buildImage(
        `${CATALOG} a white electric SUV with closed grille, three quarter front view, ${STUDIO}`,
      ),
      alt: "White electric SUV photographed from the front three-quarter angle",
    },
    gallery: [
      {
        label: "Cabin and dashboard",
        src: buildImage(
          `${CATALOG} the minimal cabin and dashboard of an electric SUV with a digital display, driver viewpoint, ${STUDIO}`,
        ),
        alt: "Interior cabin and dashboard of the electric SUV",
      },
      {
        label: "Charging port",
        src: buildImage(
          `${CATALOG} the charging port of a white electric SUV with the flap open, ${STUDIO}`,
        ),
        alt: "Charging port of the electric SUV",
      },
    ],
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
