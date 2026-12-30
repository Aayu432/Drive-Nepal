import { buildImage } from "../../lib/images";

/**
 * Published fleet preview data used on the homepage.
 *
 * Note: daily rates are intentionally omitted from the client. DriveNP rates are
 * produced by the availability API, so the homepage presents a "Rate via API"
 * placeholder rather than inventing pricing.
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
    name: "Executive Touring Sedan",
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
    category: "SUV / 4WD",
    href: "/vehicles/highland-suv",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 7,
    status: "published",
    image: {
      src: buildImage(
        "professional automotive catalog photograph of a rugged dark green 4WD expedition SUV, three quarter front view, clean neutral light grey studio background",
        "landscape_16_9",
      ),
      alt: "Highland 4WD SUV prepared for rental",
    },
  },
];
