import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import { formatNPR } from "../lib/currency";
import { bookings, BOOKING_STATUS, PAYMENT_STATUS } from "../features/bookings/data";

/**
 * Booking status / payment hand-off screen. Reached from the "Pay via eSewa"
 * action on the reservations list, it reports the state the backend holds for
 * the reservation and, while payment is outstanding, offers the eSewa hand-off.
 *
 * Payment verification happens server-side after the customer returns from
 * eSewa, so the payment states shown here are the ones the payment service
 * reported rather than anything computed on the client.
 */
export default function BookingStatusPage() {
  const { ref } = useParams();
  const [notice, setNotice] = useState(null);

  const booking = bookings.find((item) => item.ref === ref);

  if (!booking) {
    return (
      <div className="mx-auto w-full max-w-xl px-gutter-md py-gutter-md">
        <Card className="p-section-sm text-center flex flex-col items-center gap-gutter-md">
          <Icon name="receipt_long" className="text-headline-xl text-on-surface-variant" />
          <h2 className="font-headline text-headline-lg text-on-surface">Booking not found</h2>
          <p className="text-body-md text-on-surface-variant max-w-md">
            We could not find a DriveNP reservation with reference {ref}.
          </p>
          <Button to="/bookings" icon="arrow_back">
            Back to My Bookings
          </Button>
        </Card>
      </div>
    );
  }

  const status = BOOKING_STATUS[booking.status];
  const payment = PAYMENT_STATUS[booking.payment];
  const vehicle = booking.vehicle;
  const awaitingPayment = booking.status === "awaitingPayment";

  return (
    <div className="mx-auto w-full max-w-xl px-gutter-md py-gutter-md flex flex-col gap-gutter-md">
      <Card className="p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="text-label-md text-on-surface-variant tabular-nums">
            Ref: {booking.ref}
          </span>
          <Badge tone={status.tone}>{status.code}</Badge>
        </div>

        <div className="flex">
          <Badge tone={payment.tone}>{payment.label}</Badge>
        </div>

        <h2 className="font-headline text-headline-lg text-on-surface">{status.heading}</h2>
        <p className="text-body-md text-on-surface-variant">{status.description}</p>
      </Card>

      {awaitingPayment ? (
        <Card className="p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-on-surface">eSewa Payment</h2>

          <dl className="flex flex-col gap-gutter-sm">
            <div className="flex items-baseline justify-between gap-gutter-md">
              <dt className="text-body-sm text-on-surface-variant">Rental Charges</dt>
              <dd className="text-label-lg text-on-surface">Backend Quote</dd>
            </div>
            <div className="flex items-baseline justify-between gap-gutter-md">
              <dt className="text-body-sm text-on-surface-variant">Refundable Deposit</dt>
              <dd className="text-label-lg text-on-surface">Separate</dd>
            </div>
          </dl>

          <Button
            variant="success"
            size="lg"
            icon="account_balance_wallet"
            className="w-full"
            onClick={() =>
              setNotice(
                "The eSewa hand-off is issued by the DriveNP payment service, which is not connected in this build.",
              )
            }
          >
            Continue to eSewa
          </Button>

          <div role="status" aria-live="polite">
            {notice && <p className="text-body-sm text-on-surface-variant">{notice}</p>}
          </div>

          <p className="text-body-sm text-on-surface-variant">
            Payment status is verified with the DriveNP backend upon return from eSewa.
          </p>
        </Card>
      ) : (
        <Card className="p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-on-surface">Payment</h2>
          <div className="flex items-baseline justify-between gap-gutter-md">
            <span className="text-body-sm text-on-surface-variant">{booking.amount.label}</span>
            <span className="font-price text-price-lg text-on-surface tabular-nums">
              {formatNPR(booking.amount.total)}
            </span>
          </div>
        </Card>
      )}

      <Card className="p-gutter-md flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <img
            src={vehicle.image.src}
            alt={vehicle.image.alt}
            className="h-20 w-28 shrink-0 rounded-sm object-cover bg-surface-container"
          />
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-title text-title-md text-on-surface">{vehicle.name}</span>
            <span className="text-body-sm text-on-surface-variant tabular-nums">
              {booking.pickup} to {booking.back}
            </span>
          </div>
        </div>

        <Link
          to="/contact"
          className="self-start rounded-sm text-label-lg text-accent transition-colors duration-150 ease-state-change hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Contact DriveNP Support
        </Link>
      </Card>
    </div>
  );
}
