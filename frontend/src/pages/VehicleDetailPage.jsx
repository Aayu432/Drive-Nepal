import { useState } from "react";
import { useParams } from "react-router-dom";
import Container from "../components/ui/Container";
import Breadcrumb from "../components/ui/Breadcrumb";
import Badge from "../components/ui/Badge";
import Icon from "../components/ui/Icon";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Reveal from "../components/ui/Reveal";
import VehicleCard from "../features/vehicles/VehicleCard";
import { vehicles } from "../features/vehicles/data";
import { cn } from "../lib/cn";

const SPEC_TILES = [
  { key: "category", label: "Category", icon: "category" },
  { key: "transmission", label: "Transmission", icon: "settings" },
  { key: "fuel", label: "Fuel type", icon: "local_gas_station" },
  { key: "seats", label: "Seating capacity", icon: "group" },
];

const RENTAL_REQUIREMENTS = [
  {
    icon: "badge",
    title: "Valid driving licence",
    description: "A current licence held by the named driver, presented at pickup.",
  },
  {
    icon: "id_card",
    title: "Government-issued ID",
    description: "Citizenship or passport matching the details on the booking.",
  },
  {
    icon: "verified_user",
    title: "Refundable deposit",
    description: "A refundable security deposit is collected before the vehicle is handed over.",
  },
  {
    icon: "receipt_long",
    title: "Confirmed rental terms",
    description: "Dates, rate and conditions are confirmed in writing before pickup.",
  },
];

const PICKUP_INFO = [
  { icon: "location_on", label: "Pickup location", value: "DriveNP pickup point, Kathmandu" },
  { icon: "schedule", label: "Collection hours", value: "Daily, 7:00 AM – 8:00 PM" },
  {
    icon: "assignment_return",
    label: "Return",
    value: "Same location, at the time confirmed in your booking",
  },
  { icon: "local_gas_station", label: "Fuel policy", value: "Return at the same fuel level as pickup" },
];

const RELATED_COUNT = 3;

function specValue(vehicle, key) {
  return key === "seats" ? `${vehicle.seats} seats` : vehicle[key];
}

function SectionTitle({ id, children }) {
  return (
    <h2 id={id} className="font-title text-title-md text-on-surface mb-gutter-md">
      {children}
    </h2>
  );
}

/** Primary image with a captioned thumbnail strip. */
function VehicleGallery({ vehicle }) {
  const images = [vehicle.image, ...vehicle.gallery];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex];

  return (
    <div className="flex flex-col gap-gutter-md">
      <figure className="rounded-lg overflow-hidden border border-border bg-surface">
        <img
          src={active.src}
          alt={active.alt}
          width="1200"
          height="750"
          className="w-full aspect-[16/10] object-cover bg-surface-container"
        />
        <figcaption className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm border-t border-border text-body-sm text-on-surface-variant">
          <Icon name="photo_camera" className="text-body-lg" />
          {active.label}
        </figcaption>
      </figure>

      <ul className="grid grid-cols-3 gap-gutter-sm">
        {images.map((image, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={image.label}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${image.label}`}
                aria-pressed={isActive}
                className={cn(
                  "block w-full rounded-md overflow-hidden border-2 cursor-pointer transition-colors duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                  isActive ? "border-accent" : "border-border hover:border-accent/60",
                )}
              >
                <img
                  src={image.src}
                  alt=""
                  className="w-full aspect-[16/10] object-cover bg-surface-container"
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SpecTile({ icon, label, value }) {
  return (
    <Card variant="elevated">
      <span className="inline-flex items-center gap-gutter-sm text-body-sm text-on-surface-variant">
        <Icon name={icon} className="text-body-lg text-accent" />
        {label}
      </span>
      <span className="font-title text-title-md text-on-surface">{value}</span>
    </Card>
  );
}

/** Sticky booking panel. Rates stay "Rate via API" — pricing is server-generated. */
function BookingPanel({ vehicle }) {
  return (
    <Card variant="surface" className="p-gutter-lg flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-xs">
        <span className="text-label-sm text-on-surface-variant">Daily rate</span>
        <span className="text-body-sm text-on-surface-variant">
          <span className="font-price text-price-lg text-on-surface tabular-nums">Rate via API</span>
          {" / day"}
        </span>
      </div>

      <dl className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-md">
          <dt className="inline-flex items-center gap-gutter-sm text-body-sm text-on-surface-variant">
            <Icon name="settings" className="text-body-lg" />
            Transmission
          </dt>
          <dd className="text-label-lg text-on-surface">{vehicle.transmission}</dd>
        </div>
        <div className="flex items-center justify-between gap-gutter-md">
          <dt className="inline-flex items-center gap-gutter-sm text-body-sm text-on-surface-variant">
            <Icon name="local_gas_station" className="text-body-lg" />
            Fuel type
          </dt>
          <dd className="text-label-lg text-on-surface">{vehicle.fuel}</dd>
        </div>
        <div className="flex items-center justify-between gap-gutter-md">
          <dt className="inline-flex items-center gap-gutter-sm text-body-sm text-on-surface-variant">
            <Icon name="group" className="text-body-lg" />
            Seating
          </dt>
          <dd className="text-label-lg text-on-surface">{vehicle.seats} seats</dd>
        </div>
      </dl>

      <div className="flex flex-col gap-gutter-sm">
        <Button
          to={`/vehicles/${vehicle.id}/book`}
          variant="accent"
          size="lg"
          icon="event_available"
          className="w-full"
        >
          Request Booking
        </Button>
        <Button to="/vehicles" variant="secondary" size="lg" className="w-full">
          Compare Other Vehicles
        </Button>
      </div>

      <p className="text-body-sm text-on-surface-variant">
        Rates, deposits and the final quotation are generated by the DriveNP availability API for
        your selected pickup and return dates.
      </p>
    </Card>
  );
}

/** Same-category vehicles first, then the rest of the published fleet. */
function RelatedVehicles({ vehicle }) {
  const sameCategory = vehicles.filter(
    (item) => item.id !== vehicle.id && item.category === vehicle.category,
  );
  const others = vehicles.filter(
    (item) => item.id !== vehicle.id && item.category !== vehicle.category,
  );
  const related = [...sameCategory, ...others].slice(0, RELATED_COUNT);

  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-title" className="mt-section-sm md:mt-section-lg">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <h2 id="related-title" className="font-headline text-headline-lg text-on-surface">
            Related vehicles
          </h2>
          <p className="text-body-md text-on-surface-variant">
            Other vehicles from the published DriveNP fleet.
          </p>
        </div>
        <Button to="/vehicles" variant="ghost" icon="arrow_forward" iconPosition="right">
          View All Vehicles
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {related.map((item, index) => (
          <Reveal key={item.id} delay={index * 70} className="h-full">
            <VehicleCard vehicle={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Compact booking action pinned to the bottom of the viewport on mobile. */
function MobileBookingBar({ vehicleId }) {
  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface shadow-overlay px-gutter-md pt-gutter-md pb-[calc(1rem_+_env(safe-area-inset-bottom))]">
      <div className="flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col">
          <span className="text-label-sm text-on-surface-variant">Daily rate</span>
          <span className="font-price text-price-lg text-on-surface tabular-nums">Rate via API</span>
        </div>
        <Button to={`/vehicles/${vehicleId}/book`} variant="accent" icon="event_available">
          Request Booking
        </Button>
      </div>
    </div>
  );
}

/**
 * Vehicle detail route. Reads the vehicle from the route parameter and renders
 * its gallery, specifications, rental requirements and pickup information.
 * Rental rates are labelled "Rate via API" because pricing is generated
 * server-side for the chosen dates.
 */
export default function VehicleDetailPage() {
  const { slug } = useParams();
  const vehicle = vehicles.find((item) => item.id === slug);

  if (!vehicle) {
    return (
      <Container className="py-section-lg">
        <div className="bg-surface border border-border rounded-md p-section-sm text-center flex flex-col items-center gap-gutter-md">
          <Icon name="search_off" className="text-headline-xl text-on-surface-variant" />
          <h1 className="font-headline text-headline-lg text-on-surface">Vehicle not found</h1>
          <p className="text-body-md text-on-surface-variant max-w-md">
            The vehicle you are looking for is not part of the published DriveNP fleet.
          </p>
          <Button to="/vehicles" icon="arrow_back">
            Back to All Vehicles
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <>
      <section className="pt-section-sm md:pt-section-lg pb-28 lg:pb-section-lg">
        <Container>
          <Breadcrumb
            className="mb-gutter-lg"
            items={[
              { label: "Home", to: "/" },
              { label: "Vehicles", to: "/vehicles" },
              { label: vehicle.name },
            ]}
          />

          <div className="flex flex-col gap-gutter-sm max-w-3xl mb-gutter-lg">
            <span className="text-label-sm text-accent">{vehicle.category}</span>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <h1 className="font-headline text-headline-xl-mobile text-on-surface md:text-headline-xl">
                {vehicle.name}
              </h1>
              <Badge tone="success" dot>
                Published
              </Badge>
            </div>
            <p className="text-body-lg text-on-surface-variant">{vehicle.description}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg xl:gap-gutter-xl items-start">
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-gutter-xl">
              <VehicleGallery vehicle={vehicle} />

              <section aria-labelledby="specs-title">
                <SectionTitle id="specs-title">Key specifications</SectionTitle>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
                  {SPEC_TILES.map((tile) => (
                    <SpecTile
                      key={tile.key}
                      icon={tile.icon}
                      label={tile.label}
                      value={specValue(vehicle, tile.key)}
                    />
                  ))}
                </div>
              </section>

              <section aria-labelledby="requirements-title">
                <SectionTitle id="requirements-title">Rental requirements</SectionTitle>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {RENTAL_REQUIREMENTS.map((item) => (
                    <li
                      key={item.title}
                      className="flex gap-gutter-md bg-surface border border-border rounded-md p-gutter-md"
                    >
                      <Icon name={item.icon} className="text-headline-md text-accent shrink-0" />
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="text-label-lg text-on-surface">{item.title}</span>
                        <span className="text-body-sm text-on-surface-variant">
                          {item.description}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="pickup-title">
                <SectionTitle id="pickup-title">Pickup and return</SectionTitle>
                <div className="bg-surface border border-border rounded-md divide-y divide-border">
                  {PICKUP_INFO.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md"
                    >
                      <span className="inline-flex items-center gap-gutter-sm text-body-sm text-on-surface-variant">
                        <Icon name={row.icon} className="text-body-lg" />
                        {row.label}
                      </span>
                      <span className="text-label-lg text-on-surface">{row.value}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
              <BookingPanel vehicle={vehicle} />
            </aside>
          </div>

          <RelatedVehicles vehicle={vehicle} />
        </Container>
      </section>

      <MobileBookingBar vehicleId={vehicle.id} />
    </>
  );
}
