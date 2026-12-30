import { Link, useLocation } from "react-router-dom";
import Container from "../components/ui/Container";
import PageHeader from "../components/layout/PageHeader";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";

/**
 * Policy routes. Each entry lists the topics the policy covers; DriveNP
 * confirms the finalized terms with the customer at booking time, so the page
 * deliberately avoids stating specific fees or guarantees.
 */
const POLICIES = {
  "/rental-policy": {
    eyebrow: "Policies",
    title: "Rental Policy",
    description:
      "The terms that apply when you rent a vehicle from the DriveNP fleet. Finalized conditions are confirmed with you when a booking is approved.",
    sections: [
      {
        heading: "Booking approval",
        body: "DriveNP reviews each booking request before it is confirmed. A rental is only final once the operator approves the request and payment is completed.",
      },
      {
        heading: "Driver requirements",
        body: "Renters must hold a valid driving licence and present government-issued identification matching the booking details at pickup.",
      },
      {
        heading: "Vehicle condition",
        body: "Vehicles are inspected and documented at pickup and again at return so both parties have a shared record of the vehicle's condition.",
      },
      {
        heading: "Deposits",
        body: "A refundable security deposit may apply to your rental. Where it applies, it is itemized separately from the rental rate.",
      },
    ],
  },
  "/cancellation-policy": {
    eyebrow: "Policies",
    title: "Cancellation Policy",
    description:
      "How cancellation requests are handled for DriveNP bookings. Refund outcomes depend on the booking status at the time of the request.",
    sections: [
      {
        heading: "Submitting a request",
        body: "Cancellation requests are submitted against your booking. The request is recorded with the DriveNP team for review.",
      },
      {
        heading: "Refund eligibility",
        body: "Whether a payment is refundable depends on the booking status when the cancellation is requested. The DriveNP team confirms the outcome for your specific booking.",
      },
      {
        heading: "Approved and paid bookings",
        body: "Bookings that have already been approved and paid follow the confirmed terms provided with that booking.",
      },
    ],
  },
  "/privacy-policy": {
    eyebrow: "Policies",
    title: "Privacy Policy",
    description:
      "How DriveNP handles the information you provide when you create an account, request a booking and complete a rental.",
    sections: [
      {
        heading: "Information we collect",
        body: "Account details, booking information, payment references and the documents you submit for rental verification.",
      },
      {
        heading: "How it is used",
        body: "To process bookings and payments, verify eligibility for a rental, and manage vehicle handovers and returns.",
      },
      {
        heading: "Your control",
        body: "You can request access to, correction of, or deletion of your account information by contacting the DriveNP team.",
      },
    ],
  },
  "/terms": {
    eyebrow: "Policies",
    title: "Terms & Conditions",
    description:
      "The general terms for using the DriveNP vehicle rental platform. Rental-specific conditions are confirmed at booking.",
    sections: [
      {
        heading: "Use of the platform",
        body: "The DriveNP platform is provided for discovering vehicles, requesting rentals and managing bookings with DriveNP as the rental operator.",
      },
      {
        heading: "Accounts",
        body: "You are responsible for keeping your account credentials secure and for the accuracy of the details you provide.",
      },
      {
        heading: "Payments",
        body: "Payments are made through the supported payment method once a booking request has been approved for payment.",
      },
      {
        heading: "Vehicle use",
        body: "Rented vehicles must be used lawfully and in line with the conditions confirmed for your booking.",
      },
    ],
  },
};

/** Renders the policy matching the current route. */
export default function PolicyPage() {
  const { pathname } = useLocation();
  const policy = POLICIES[pathname];

  if (!policy) {
    return (
      <Container className="py-section-lg">
        <div className="bg-surface border border-border rounded-md p-section-sm text-center flex flex-col items-center gap-gutter-md">
          <Icon name="policy" className="text-headline-xl text-on-surface-variant" />
          <h1 className="font-headline text-headline-lg text-on-surface">Policy unavailable</h1>
          <Button to="/" icon="arrow_back">
            Back to Home
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow={policy.eyebrow}
        title={policy.title}
        description={policy.description}
      />

      <section className="py-section-sm md:py-section-lg">
        <Container width="narrow">
          <div className="flex flex-col gap-gutter-lg">
            {policy.sections.map((section, index) => (
              <article key={section.heading} className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-on-surface">
                  <span className="text-accent tabular-nums mr-2">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.heading}
                </h2>
                <p className="text-body-md text-on-surface-variant text-pretty">{section.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-gutter-xl bg-surface-container-low border border-border rounded-md p-gutter-lg">
            <p className="text-body-sm text-on-surface-variant">
              This page summarises {policy.title.toLowerCase()} for orientation. DriveNP confirms the
              finalized terms for your rental when a booking is approved. Questions? {" "}
              <Link to="/contact" className="text-accent hover:text-primary underline">
                Contact the team
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
