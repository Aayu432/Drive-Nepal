import { useState } from "react";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import Button from "../../components/ui/Button";
import Reveal from "../../components/ui/Reveal";
import VehicleCard from "../vehicles/VehicleCard";
import { vehicles } from "../vehicles/data";
import {
  FleetEmptyState,
  FleetErrorState,
  FleetSkeletonGrid,
  FleetStatePreview,
} from "../vehicles/FleetStateViews";

const FEATURED_COUNT = 3;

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
          <FleetStatePreview
            state={fleetState}
            onChange={setFleetState}
            className="hidden lg:flex"
          />
        </div>

        {fleetState === "ready" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {vehicles.slice(0, FEATURED_COUNT).map((vehicle, index) => (
              <Reveal key={vehicle.id} delay={index * 70} className="h-full">
                <VehicleCard vehicle={vehicle} />
              </Reveal>
            ))}
          </div>
        )}

        {fleetState === "loading" && <FleetSkeletonGrid className="lg:grid-cols-3" />}

        {fleetState === "empty" && (
          <FleetEmptyState>
            <Button to="/vehicles">Browse Full Fleet</Button>
          </FleetEmptyState>
        )}

        {fleetState === "error" && <FleetErrorState onRetry={() => setFleetState("ready")} />}

        <div className="mt-gutter-xl flex justify-center">
          <Button variant="secondary" size="lg" to="/vehicles" icon="arrow_forward" iconPosition="right" className="w-full sm:w-auto">
            Browse All Vehicles
          </Button>
        </div>
      </Container>
    </section>
  );
}
