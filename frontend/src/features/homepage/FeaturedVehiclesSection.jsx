import { useState } from "react";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import Reveal from "../../components/ui/Reveal";
import VehicleCard from "../vehicles/VehicleCard";
import { vehicles } from "../vehicles/data";
import { fleetStates } from "./data";
import { cn } from "../../lib/cn";

function FleetStatePreview({ state, onChange }) {
  return (
    <div className="hidden lg:flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Fleet API state preview">
      {fleetStates.map((option) => {
        const active = option.id === state;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={cn(
              "px-3 py-1.5 rounded-sm text-label-sm cursor-pointer transition-colors duration-150 ease-state-change",
              active
                ? "bg-primary text-on-primary"
                : "bg-surface border border-border text-on-surface-variant hover:text-on-surface",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function VehicleSkeleton() {
  return (
    <div className="bg-surface border border-border rounded-md overflow-hidden p-gutter-lg flex flex-col gap-gutter-md">
      <div className="w-full aspect-[16/10] bg-surface-container rounded-sm" />
      <div className="h-5 w-2/3 bg-surface-container rounded-sm" />
      <div className="h-4 w-1/2 bg-surface-container rounded-sm" />
      <div className="h-10 w-full bg-surface-container rounded-sm mt-gutter-sm" />
    </div>
  );
}

function EmptyState() {
  return (
    <div className="bg-surface border border-border rounded-md p-section-sm text-center flex flex-col items-center gap-gutter-md">
      <Icon name="directions_car" className="text-headline-xl text-on-surface-variant" />
      <h3 className="font-headline text-headline-md text-on-surface">
        No vehicles available for these dates
      </h3>
      <p className="text-body-md text-on-surface-variant max-w-md">
        Try adjusting your pickup or return dates to check availability across the DriveNP fleet.
      </p>
      <Button to="/vehicles">Browse Full Fleet</Button>
    </div>
  );
}

function ErrorState({ onRetry }) {
  return (
    <div
      role="alert"
      className="bg-danger-container border border-danger rounded-md p-gutter-lg md:p-gutter-xl flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg"
    >
      <div className="flex items-start gap-gutter-md">
        <Icon name="error" className="text-headline-md text-danger" />
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-title text-title-md text-on-danger-container">
            Unable to load published vehicles
          </h3>
          <p className="text-body-sm text-on-danger-container">
            We could not reach the DriveNP availability service. Please retry in a moment.
          </p>
        </div>
      </div>
      <Button variant="danger" onClick={onRetry} className="shrink-0">
        Retry
      </Button>
    </div>
  );
}

export default function FeaturedVehiclesSection() {
  const [fleetState, setFleetState] = useState("ready");

  return (
    <section aria-labelledby="fleet-title" className="py-section-sm md:py-section-lg">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-gutter-lg mb-gutter-xl">
          <SectionHeading
            titleId="fleet-title"
            title="Explore Our Vehicles"
            description="Choose a vehicle that fits your journey."
          />
          <FleetStatePreview state={fleetState} onChange={setFleetState} />
        </div>

        {fleetState === "ready" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {vehicles.map((vehicle, index) => (
              <Reveal key={vehicle.id} delay={index * 70} className="h-full">
                <VehicleCard vehicle={vehicle} />
              </Reveal>
            ))}
          </div>
        )}

        {fleetState === "loading" && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg"
            aria-busy="true"
            aria-label="Loading vehicles"
          >
            {[0, 1, 2].map((key) => (
              <VehicleSkeleton key={key} />
            ))}
          </div>
        )}

        {fleetState === "empty" && <EmptyState />}

        {fleetState === "error" && <ErrorState onRetry={() => setFleetState("ready")} />}

        <div className="mt-gutter-xl flex justify-center">
          <Button variant="secondary" size="lg" to="/vehicles" icon="arrow_forward" iconPosition="right" className="w-full sm:w-auto">
            View All Vehicles
          </Button>
        </div>
      </Container>
    </section>
  );
}
