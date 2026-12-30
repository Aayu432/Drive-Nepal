import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import InputField from "../../components/ui/InputField";
import { cn } from "../../lib/cn";

function toDateInput(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function defaultDates() {
  const pickup = new Date();
  pickup.setDate(pickup.getDate() + 6);
  const back = new Date();
  back.setDate(back.getDate() + 9);
  return { pickup: toDateInput(pickup), back: toDateInput(back) };
}

/**
 * Vehicle search widget. Validates the date range locally, explains problems
 * inline, and on success routes to the fleet page with the search encoded in
 * the URL — a client-side transition that never reloads the document.
 */
export default function SearchWidget() {
  const navigate = useNavigate();
  const [dates] = useState(defaultDates);
  const [location, setLocation] = useState("Kathmandu");
  const [pickupDate, setPickupDate] = useState(dates.pickup);
  const [pickupTime, setPickupTime] = useState("09:00");
  const [returnDate, setReturnDate] = useState(dates.back);
  const [returnTime, setReturnTime] = useState("18:00");
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!location.trim()) nextErrors.location = "Enter a pickup city or hub.";
    if (!pickupDate) nextErrors.pickupDate = "Choose a pickup date.";
    if (!returnDate) {
      nextErrors.returnDate = "Choose a return date.";
    } else if (pickupDate && returnDate < pickupDate) {
      nextErrors.returnDate = "Return date must be on or after the pickup date.";
    } else if (pickupDate && returnDate === pickupDate && returnTime <= pickupTime) {
      nextErrors.returnTime = "Return time must be after the pickup time.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFeedback({
        tone: "danger",
        message: "Please correct the highlighted fields before searching.",
      });
      return;
    }

    const params = new URLSearchParams({
      location: location.trim(),
      pickup: pickupDate,
      return: returnDate,
    });
    navigate(`/vehicles?${params.toString()}`);
  }

  return (
    <section aria-label="Search available vehicles" className="relative z-20 -mt-gutter-lg">
      <Container>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-surface border border-border rounded-md p-gutter-md md:p-gutter-lg shadow-overlay"
        >
          <h2 className="font-headline text-headline-md text-on-surface mb-gutter-md">
            Check Availability
          </h2>
          <div className="flex flex-col lg:flex-row lg:items-end gap-gutter-md">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-gutter-md flex-1">
              <InputField
                id="search-location"
                label="Pickup Location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="City or pickup hub"
                error={errors.location}
                className="col-span-2 lg:col-span-1"
              />
              <InputField
                id="pickup-date"
                label="Pickup Date"
                type="date"
                value={pickupDate}
                required
                onChange={(event) => setPickupDate(event.target.value)}
                error={errors.pickupDate}
              />
              <InputField
                id="pickup-time"
                label="Pickup Time"
                type="time"
                value={pickupTime}
                required
                onChange={(event) => setPickupTime(event.target.value)}
              />
              <InputField
                id="return-date"
                label="Return Date"
                type="date"
                value={returnDate}
                required
                min={pickupDate}
                onChange={(event) => setReturnDate(event.target.value)}
                error={errors.returnDate}
              />
              <InputField
                id="return-time"
                label="Return Time"
                type="time"
                value={returnTime}
                required
                onChange={(event) => setReturnTime(event.target.value)}
                error={errors.returnTime}
              />
            </div>

            <div className="shrink-0">
              <Button type="submit" variant="accent" icon="search" className="w-full lg:w-auto">
                Search Available Vehicles
              </Button>
            </div>
          </div>

          <div role="status" aria-live="polite" className="mt-gutter-sm">
            {feedback && (
              <p
                className={cn(
                  "text-body-sm",
                  feedback.tone === "danger" ? "text-danger" : "text-accent",
                )}
              >
                {feedback.message}
              </p>
            )}
          </div>
        </form>
      </Container>
    </section>
  );
}
