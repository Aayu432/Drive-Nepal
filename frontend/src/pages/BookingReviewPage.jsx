import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import InputField from "../components/ui/InputField";
import Container from "../components/ui/Container";
import Icon from "../components/ui/Icon";
import { vehicles } from "../features/vehicles/data";
import { defaultRentalDates, rentalDays } from "../lib/dates";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Small caption that names the step above each section heading. */
function StepLabel({ children }) {
  return <span className="text-label-md text-accent">{children}</span>;
}

/** One read-only tile in the rental period row (pickup, return, hub). */
function PeriodTile({ label, value, caption }) {
  return (
    <div className="flex flex-col gap-gutter-xs rounded-sm border border-border bg-surface-container-low p-gutter-md">
      <span className="text-body-sm text-on-surface-variant">{label}</span>
      <span className="text-label-lg text-on-surface tabular-nums">{value}</span>
      <span className="text-body-sm text-on-surface-variant">{caption}</span>
    </div>
  );
}

/**
 * Booking review step of the customer journey (Vehicle Details → Login →
 * Booking Review). The left column walks the customer through the selected
 * vehicle, the rental window, their details and the policy acknowledgement;
 * the sticky quote summary on the right itemizes the charges and owns the
 * submit action.
 *
 * Rental rates and the deposit are produced by the DriveNP availability API for
 * the chosen dates, so the charge rows show placeholder values instead of
 * pricing invented on the client.
 */
export default function BookingReviewPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    licence: "",
    notes: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const vehicle = vehicles.find((item) => item.id === slug);

  const fallback = defaultRentalDates();
  const pickup = searchParams.get("pickup") ?? fallback.pickup;
  const pickupTime = searchParams.get("pickupTime") ?? "09:00";
  const back = searchParams.get("return") ?? fallback.back;
  const returnTime = searchParams.get("returnTime") ?? "18:00";
  const hub = `${searchParams.get("location") ?? "Kathmandu"} Hub`;

  if (!vehicle) {
    return (
      <Container className="py-section-sm md:py-section-lg">
        <div className="mx-auto w-full max-w-2xl bg-surface border border-border rounded-md p-section-sm text-center flex flex-col items-center gap-gutter-md">
          <Icon name="search_off" className="text-headline-xl text-on-surface-variant" />
          <h2 className="font-headline text-headline-lg text-on-surface">Vehicle not found</h2>
          <p className="text-body-md text-on-surface-variant max-w-md">
            The vehicle you are booking is not part of the published DriveNP fleet.
          </p>
          <Button to="/vehicles" icon="arrow_back">
            Back to All Vehicles
          </Button>
        </div>
      </Container>
    );
  }

  const days = rentalDays(pickup, back);
  const vehicleHref = `/vehicles/${vehicle.id}`;

  function update(field) {
    return (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Enter the driver's full name.";
    if (!form.email.trim()) nextErrors.email = "Enter an email address.";
    else if (!EMAIL_PATTERN.test(form.email.trim()))
      nextErrors.email = "Enter a valid email address.";
    if (!form.phone.trim()) nextErrors.phone = "Enter a contact phone number.";
    if (!form.licence.trim()) nextErrors.licence = "Enter the driving licence number.";
    if (!agreed) nextErrors.agreement = "Accept the rental and cancellation policies to continue.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ tone: "danger", message: "Please correct the highlighted fields." });
      return;
    }

    setStatus({
      tone: "accent",
      message:
        "Details validated. Submitting the request and holding the vehicle is handled by the DriveNP booking service, which is not connected in this build.",
    });
  }

  function simulateConflict() {
    setStatus({
      tone: "danger",
      message:
        "Simulated response: the backend reports this vehicle is no longer available for the selected dates. Pick another window to continue.",
    });
  }

  return (
    <Container className="py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-md sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-xl-mobile text-on-surface md:text-headline-xl">
            Review Your Booking Request
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            Confirm your rental period, driver details, and policy terms before submitting.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={simulateConflict} className="shrink-0">
          Simulate Availability Conflict
        </Button>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid items-start gap-gutter-lg lg:grid-cols-[minmax(0,1fr)_380px]"
      >
        <div className="flex flex-col gap-gutter-lg">
          {/* Step 1 — Selected vehicle */}
          <Card className="p-gutter-lg flex flex-col gap-gutter-md sm:flex-row sm:items-center sm:gap-gutter-lg">
            <img
              src={vehicle.image.src}
              alt={vehicle.image.alt}
              className="h-28 w-full shrink-0 rounded-sm object-cover bg-surface-container sm:w-44"
            />
            <div className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
              <StepLabel>Step 1 · Selected Vehicle</StepLabel>
              <h2 className="font-title text-title-md text-on-surface">{vehicle.name}</h2>
              <p className="text-body-sm text-on-surface-variant">
                {vehicle.seats} Seats · {vehicle.transmission} · {vehicle.fuel} · DriveNP {hub}
              </p>
            </div>
            <Link
              to={vehicleHref}
              className="shrink-0 self-start rounded-sm text-label-lg text-accent transition-colors duration-150 ease-state-change hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:self-center"
            >
              Change vehicle
            </Link>
          </Card>

          {/* Step 2 — Rental period */}
          <Card className="p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <StepLabel>Step 2</StepLabel>
                <h2 className="font-title text-title-md text-on-surface">Rental Period &amp; Pickup</h2>
              </div>
              <Link
                to={vehicleHref}
                className="rounded-sm text-label-lg text-accent transition-colors duration-150 ease-state-change hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Edit dates
              </Link>
            </div>

            <div className="grid gap-gutter-md sm:grid-cols-3">
              <PeriodTile label="Pickup" value={pickup} caption={`${pickupTime} NPT`} />
              <PeriodTile label="Return" value={back} caption={`${returnTime} NPT`} />
              <PeriodTile label="Pickup Hub" value={hub} caption="Single-operator fleet" />
            </div>
          </Card>

          {/* Step 3 — Driver details */}
          <Card className="p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <StepLabel>Step 3</StepLabel>
              <h2 className="font-title text-title-md text-on-surface">
                Driver &amp; Contact Information
              </h2>
            </div>

            <div className="grid gap-gutter-md sm:grid-cols-2">
              <InputField
                id="booking-name"
                label="Full Name"
                value={form.name}
                onChange={update("name")}
                placeholder="As shown on driving license"
                autoComplete="name"
                error={errors.name}
              />
              <InputField
                id="booking-email"
                label="Email Address"
                type="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
                autoComplete="email"
                error={errors.email}
              />
              <InputField
                id="booking-phone"
                label="Phone Number"
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                placeholder="+977 98XXXXXXXX"
                autoComplete="tel"
                error={errors.phone}
              />
              <InputField
                id="booking-licence"
                label="Driving License Number"
                value={form.licence}
                onChange={update("licence")}
                placeholder="e.g. 01-06-00123456"
                error={errors.licence}
              />
            </div>

            <InputField
              id="booking-notes"
              label="Trip Notes (Optional)"
              multiline
              rows={3}
              value={form.notes}
              onChange={update("notes")}
              placeholder="Optional pickup notes for the DriveNP team"
            />
          </Card>

          {/* Step 4 — Policy acknowledgement */}
          <Card className="p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <StepLabel>Step 4</StepLabel>
              <h2 className="font-title text-title-md text-on-surface">Policy Acknowledgement</h2>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-start gap-gutter-sm">
                <input
                  id="booking-agreement"
                  type="checkbox"
                  checked={agreed}
                  onChange={(event) => setAgreed(event.target.checked)}
                  aria-describedby={errors.agreement ? "booking-agreement-error" : undefined}
                  aria-invalid={errors.agreement ? true : undefined}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded-sm border-border accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                />
                <label htmlFor="booking-agreement" className="text-body-sm text-on-surface-variant">
                  I confirm that my driving license is valid and I agree to the DriveNP{" "}
                  <Link to="/rental-policy" className="text-accent underline hover:text-primary">
                    Rental Policy
                  </Link>
                  ,{" "}
                  <Link
                    to="/cancellation-policy"
                    className="text-accent underline hover:text-primary"
                  >
                    Cancellation Policy
                  </Link>
                  , and{" "}
                  <Link to="/terms" className="text-accent underline hover:text-primary">
                    Terms &amp; Conditions
                  </Link>
                  .
                </label>
              </div>

              {errors.agreement && (
                <p id="booking-agreement-error" className="text-body-sm text-danger">
                  {errors.agreement}
                </p>
              )}
            </div>
          </Card>
        </div>

        {/* Step 5 — Quote summary */}
        <Card
          as="aside"
          className="p-gutter-lg flex flex-col gap-gutter-md lg:sticky lg:top-24"
        >
          <h2 className="font-title text-title-md text-on-surface">Quote Summary</h2>

          <dl className="flex flex-col gap-gutter-sm">
            <div className="flex items-baseline justify-between gap-gutter-md">
              <dt className="text-body-sm text-on-surface-variant">Rental Duration</dt>
              <dd className="text-label-lg text-on-surface tabular-nums">
                {days} {days === 1 ? "day" : "days"}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-gutter-md">
              <dt className="text-body-sm text-on-surface-variant">Rental Charges</dt>
              <dd className="text-label-lg text-on-surface">Calculated by API</dd>
            </div>
            <div className="flex items-baseline justify-between gap-gutter-md">
              <dt className="text-body-sm text-on-surface-variant">Applicable Fees</dt>
              <dd className="text-label-lg text-on-surface">Included in quote</dd>
            </div>
          </dl>

          <div className="flex items-baseline justify-between gap-gutter-md border-t border-border pt-gutter-md">
            <span className="text-label-lg text-on-surface">Total Rental Quote</span>
            <span className="font-price text-price-lg text-on-surface">NPR Quote</span>
          </div>

          <div className="flex flex-col gap-gutter-xs rounded-sm border border-border bg-surface-container-low p-gutter-md">
            <div className="flex items-baseline justify-between gap-gutter-md">
              <span className="text-label-md text-on-surface">Refundable Security Deposit</span>
              <span className="text-label-md text-on-surface">Separate</span>
            </div>
            <p className="text-body-sm text-on-surface-variant">
              Held separately from rental charges and refunded after return inspection.
            </p>
          </div>

          <Button type="submit" variant="accent" size="lg" className="w-full">
            Submit Booking Request
          </Button>

          <div role="status" aria-live="polite">
            {status && (
              <p
                className={
                  status.tone === "danger"
                    ? "text-body-sm text-danger"
                    : "text-body-sm text-accent"
                }
              >
                {status.message}
              </p>
            )}
          </div>

          <p className="text-body-sm text-on-surface-variant">
            Step 5: Your request will be reviewed before eSewa payment is enabled.
          </p>
        </Card>
      </form>
    </Container>
  );
}
