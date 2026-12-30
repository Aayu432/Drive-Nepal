import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Icon from "../../components/ui/Icon";
import Button from "../../components/ui/Button";

const STATUS_LABELS = {
  published: "Published",
  unavailable: "Unavailable",
};

function Spec({ icon, children, tabular = false }) {
  return (
    <li className="inline-flex items-center gap-1">
      <Icon name={icon} className="text-body-md" />
      <span className={tabular ? "tabular-nums" : undefined}>{children}</span>
    </li>
  );
}

/**
 * Vehicle card used in the featured-fleet grid.
 * Daily rate is rendered as "Rate via API" because pricing is server-generated.
 */
export default function VehicleCard({ vehicle }) {
  return (
    <Card as="article" className="overflow-hidden flex flex-col justify-between h-full">
      <div className="flex flex-col">
        <img
          src={vehicle.image.src}
          alt={vehicle.image.alt}
          width="640"
          height="400"
          loading="lazy"
          className="w-full aspect-[16/10] object-cover border-b border-border bg-surface-container"
        />
        <div className="p-gutter-lg flex flex-col gap-gutter-sm">
          <header className="flex items-start justify-between gap-gutter-sm">
            <div>
              <span className="text-label-sm text-accent">{vehicle.category}</span>
              <h3 className="font-headline text-headline-md text-on-surface">{vehicle.name}</h3>
            </div>
            <Badge tone="success" dot>
              {STATUS_LABELS[vehicle.status] ?? vehicle.status}
            </Badge>
          </header>
          <ul className="flex flex-wrap items-center gap-gutter-md text-body-sm text-on-surface-variant pt-gutter-xs">
            <Spec icon="settings">{vehicle.transmission}</Spec>
            <Spec icon="local_gas_station">{vehicle.fuel}</Spec>
            <Spec icon="group" tabular>
              {vehicle.seats} Seats
            </Spec>
          </ul>
        </div>
      </div>
      <footer className="px-gutter-lg py-gutter-md border-t border-border flex items-center justify-between gap-gutter-md bg-surface-container-low">
        <span className="text-body-sm text-on-surface-variant">
          <span className="font-price text-price-lg text-on-surface tabular-nums">Rate via API</span>
          {" / day"}
        </span>
        <Button href={vehicle.href} size="sm">
          View Details
        </Button>
      </footer>
    </Card>
  );
}
