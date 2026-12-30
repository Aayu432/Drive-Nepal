import Container from "../../components/ui/Container";
import VehicleSearchForm from "../vehicles/VehicleSearchForm";

/**
 * Homepage search widget. Wraps the shared `<VehicleSearchForm />` in the
 * "Check Availability" card that overlaps the hero. Navigation stays
 * client-side — submitting routes to the vehicle discovery page.
 */
export default function SearchWidget() {
  return (
    <section aria-label="Search available vehicles" className="relative z-20 -mt-gutter-lg">
      <Container>
        <div className="bg-surface border border-border rounded-md p-gutter-md md:p-gutter-lg shadow-overlay">
          <h2 className="font-headline text-headline-md text-on-surface mb-gutter-md">
            Check Availability
          </h2>
          <VehicleSearchForm idPrefix="home-search" />
        </div>
      </Container>
    </section>
  );
}
