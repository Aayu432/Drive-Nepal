import { useState } from "react";
import { cn } from "../lib/cn";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Container from "../components/ui/Container";
import { formatNPR } from "../lib/currency";
import {
  bookings,
  BOOKING_TABS,
  BOOKING_STATUS,
  PAYMENT_STATUS,
  countBookings,
} from "../features/bookings/data";

/** Leading glyph per lifecycle state, so the badges read at a glance. */
const STATUS_ICONS = {
  awaitingPayment: "schedule",
  pendingApproval: "pending",
  confirmed: "check_circle",
  completed: "task_alt",
};

/** Renders a stored amount breakdown, e.g. `["NPR 34,000", "+ NPR 15,000 deposit"]`. */
function breakdownText(breakdown) {
  return breakdown
    .map((part) => [part.prefix, formatNPR(part.value), part.suffix].filter(Boolean).join(" "))
    .join(" ");
}

/** One reservation row: vehicle, references, rental window and amount. */
function BookingRow({ booking }) {
  const status = BOOKING_STATUS[booking.status];
  const payment = PAYMENT_STATUS[booking.payment];
  const { vehicle, amount } = booking;
  const href = `/bookings/${booking.ref}`;

  return (
    <Card className="p-gutter-md grid items-center gap-gutter-lg lg:grid-cols-[minmax(0,1fr)_288px]">
      <div className="flex flex-col gap-gutter-md sm:flex-row">
        <img
          src={vehicle.image.src}
          alt={vehicle.image.alt}
          className="h-36 w-full shrink-0 rounded-sm object-cover bg-surface-container sm:h-32 sm:w-56"
        />

        <div className="flex min-w-0 flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="text-label-md text-on-surface-variant tabular-nums">
              Ref: {booking.ref}
            </span>
            <Badge tone={status.tone}>
              <Icon name={STATUS_ICONS[booking.status]} className="text-body-sm" />
              {status.label}
            </Badge>
            <Badge tone={payment.tone}>{payment.label}</Badge>
          </div>

          <h3 className="font-headline text-headline-md text-on-surface">{vehicle.name}</h3>

          <div className="flex flex-wrap items-center gap-gutter-md text-body-sm text-on-surface-variant">
            <span className="inline-flex items-center gap-gutter-xs tabular-nums">
              <Icon name="event" className="text-body-md" />
              {booking.pickup} to {booking.back} ({booking.days} days)
            </span>
            <span className="inline-flex items-center gap-gutter-xs">
              <Icon name="location_on" className="text-body-md" />
              {booking.hub}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-sm border-t border-border pt-gutter-md lg:border-l lg:border-t-0 lg:pl-gutter-lg lg:pt-0 lg:items-end">
        <span className="text-body-sm text-on-surface-variant lg:text-right">{amount.label}</span>
        <span className="font-price text-price-lg text-on-surface tabular-nums">
          {formatNPR(amount.total)}
        </span>
        <span
          className={cn(
            "text-body-sm lg:text-right",
            amount.noteTone === "success" ? "text-success" : "text-on-surface-variant",
          )}
        >
          {breakdownText(amount.breakdown)}
        </span>
        <Button
          to={href}
          variant={booking.action.variant}
          size="md"
          className="mt-gutter-xs w-full lg:w-auto"
        >
          {booking.action.label}
        </Button>
      </div>
    </Card>
  );
}

/**
 * Reservations list for the signed-in customer. Tabs filter the list by
 * lifecycle state; each row carries its own amount breakdown and the next
 * action the customer can take, so the list doubles as a task queue.
 */
export default function MyBookingsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const visible =
    activeTab === "all" ? bookings : bookings.filter((booking) => booking.tab === activeTab);
  const pendingPayments = countBookings("awaiting-payment");

  return (
    <Container className="py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-md sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-xl-mobile text-on-surface md:text-headline-xl">
            My Bookings
          </h1>
          <p className="max-w-2xl text-body-lg text-on-surface-variant">
            Track approval status, complete eSewa payments for approved requests, and review your
            DriveNP rental history.
          </p>
        </div>

        {pendingPayments > 0 && (
          <Card className="flex shrink-0 items-center gap-gutter-md p-gutter-md">
            <Icon name="assignment_late" className="text-headline-md text-warning" />
            <div className="flex flex-col">
              <span className="text-label-sm text-on-surface-variant">Action Required</span>
              <span className="text-label-lg text-on-surface">
                {pendingPayments} Payment{pendingPayments === 1 ? "" : "s"} Pending
              </span>
            </div>
          </Card>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap gap-gutter-sm">
          {BOOKING_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-label-lg cursor-pointer transition-colors duration-150 ease-state-change",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                  isActive
                    ? "bg-primary-950 text-on-primary border-primary-950"
                    : "bg-surface text-on-surface-variant border-border hover:border-accent hover:text-primary",
                )}
              >
                {tab.label} ({countBookings(tab.id)})
              </button>
            );
          })}
        </div>

        <span className="text-body-sm text-on-surface-variant tabular-nums">
          Showing {visible.length} reservation{visible.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="flex flex-col gap-gutter-md">
        {visible.map((booking) => (
          <BookingRow key={booking.ref} booking={booking} />
        ))}
      </div>
    </Container>
  );
}
