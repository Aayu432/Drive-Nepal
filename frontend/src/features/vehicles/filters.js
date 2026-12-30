/**
 * Discovery-page filter and sort configuration.
 *
 * Only filters that map to real stored vehicle fields are exposed — the design
 * spec forbids filters that do not correspond to actual data. Selected values
 * live in the URL query string (repeated keys, e.g. `?category=suv&category=mpv`)
 * so a filtered view is shareable and navigation stays client-side.
 */
export const FILTER_GROUPS = [
  {
    param: "category",
    title: "Vehicle Category",
    options: [
      { id: "hatchback", label: "Hatchback", match: (vehicle) => vehicle.category === "Hatchback" },
      { id: "sedan", label: "Sedan", match: (vehicle) => vehicle.category === "Sedan" },
      { id: "suv", label: "SUV / 4WD", match: (vehicle) => vehicle.category === "SUV" },
      { id: "mpv", label: "MPV / Van", match: (vehicle) => vehicle.category === "MPV" },
    ],
  },
  {
    param: "transmission",
    title: "Transmission",
    options: [
      { id: "automatic", label: "Automatic", match: (vehicle) => vehicle.transmission === "Automatic" },
      { id: "manual", label: "Manual", match: (vehicle) => vehicle.transmission === "Manual" },
    ],
  },
  {
    param: "fuel",
    title: "Fuel Type",
    options: [
      { id: "petrol", label: "Petrol", match: (vehicle) => vehicle.fuel === "Petrol" },
      { id: "diesel", label: "Diesel", match: (vehicle) => vehicle.fuel === "Diesel" },
      { id: "electric", label: "Electric", match: (vehicle) => vehicle.fuel === "Electric" },
    ],
  },
  {
    param: "seats",
    title: "Seating Capacity",
    options: [
      { id: "5", label: "5 Seats", match: (vehicle) => vehicle.seats <= 5 },
      { id: "7", label: "7+ Seats", match: (vehicle) => vehicle.seats >= 7 },
    ],
  },
];

/** Sort options backed by real fields (no price sorting — rates come from the API). */
export const SORT_OPTIONS = [
  { id: "recommended", label: "Recommended" },
  { id: "name", label: "Name: A–Z" },
  { id: "seats", label: "Seating: high to low" },
];

/**
 * Display label for a vehicle's category, reusing the discovery filter wording
 * (e.g. "SUV / 4WD") so the same fleet is described the same way everywhere.
 */
export function categoryLabel(vehicle) {
  const group = FILTER_GROUPS.find((item) => item.param === "category");
  const option = group.options.find((item) => item.match(vehicle));
  return option ? option.label : vehicle.category;
}

/** Reads the selected ids for every filter group out of the URL. */
export function readFilters(searchParams) {
  const selected = {};
  for (const group of FILTER_GROUPS) selected[group.param] = searchParams.getAll(group.param);
  return selected;
}

/** Writes a selection map back onto a copy of the URL query string. */
export function writeFilters(searchParams, selected) {
  const next = new URLSearchParams(searchParams);
  for (const group of FILTER_GROUPS) {
    next.delete(group.param);
    (selected[group.param] ?? []).forEach((id) => next.append(group.param, id));
  }
  return next;
}

/**
 * Applies every group as an OR-within-group, AND-across-groups filter.
 * A group with no selection does not constrain the results.
 */
export function filterVehicles(list, selected) {
  return list.filter((vehicle) =>
    FILTER_GROUPS.every((group) => {
      const chosen = selected[group.param] ?? [];
      if (chosen.length === 0) return true;
      return group.options.some((option) => chosen.includes(option.id) && option.match(vehicle));
    }),
  );
}

/** Returns a sorted copy of the list. `recommended` keeps the source order. */
export function sortVehicles(list, sortId) {
  const copy = [...list];
  if (sortId === "name") copy.sort((a, b) => a.name.localeCompare(b.name));
  else if (sortId === "seats") copy.sort((a, b) => b.seats - a.seats);
  return copy;
}
