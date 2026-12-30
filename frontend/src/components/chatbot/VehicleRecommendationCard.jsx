import Button from "../ui/Button";
import Icon from "../ui/Icon";

/**
 * A single vehicle returned by the assistant. Rate and availability are shown as
 * "confirmed by the booking API" rather than a number, because this build has no
 * availability service — the assistant must never invent either.
 * @param {object} props
 * @param {object} props.vehicle
 */
export default function VehicleRecommendationCard({ vehicle }) {
  const specs = [
    { icon: "airline_seat_recline_normal", label: `${vehicle.seats} seats` },
    { icon: "settings", label: vehicle.transmission },
    { icon: "local_gas_station", label: vehicle.fuel },
  ];

  return (
    <li className="overflow-hidden rounded-md border border-border bg-surface">
      <img
        src={vehicle.image.src}
        alt={vehicle.image.alt}
        loading="lazy"
        className="h-28 w-full object-cover"
      />
      <div className="flex flex-col gap-gutter-xs p-gutter-md">
        <div className="flex items-start justify-between gap-gutter-sm">
          <h4 className="font-title text-title-md text-on-surface">{vehicle.name}</h4>
          <span className="shrink-0 rounded-sm bg-accent-container px-2 py-0.5 text-label-sm text-on-accent-container">
            {vehicle.category}
          </span>
        </div>

        <ul className="flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs text-label-sm text-on-surface-variant">
          {specs.map((spec) => (
            <li key={spec.icon} className="inline-flex items-center gap-1">
              <Icon name={spec.icon} className="text-[14px]" />
              {spec.label}
            </li>
          ))}
        </ul>

        <p className="text-label-sm text-on-surface-variant">
          Rate and availability are confirmed by the booking API for your dates.
        </p>

        <Button
          to={vehicle.href}
          variant="secondary"
          size="sm"
          icon="arrow_forward"
          iconPosition="right"
          className="mt-gutter-xs w-full"
        >
          View vehicle
        </Button>
      </div>
    </li>
  );
}
