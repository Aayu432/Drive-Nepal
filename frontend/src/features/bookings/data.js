import { vehicles } from "../vehicles/data";

/**
 * Reservation history for the signed-in customer.
 *
 * DriveNP is the single operator, so a reservation carries its own immutable
 * snapshot of the vehicle, the rental window and the deposit — the catalogue in
 * `features/vehicles/data.js` can change without rewriting past bookings.
 *
 * Rates come from the availability API, so amounts are stored as the backend
 * returned them (a rental quote plus a refundable deposit) rather than being
 * recomputed on the client.
 */

/**
 * Booking lifecycle states. `code` is the machine state the backend reports
 * (shown on the status screen), `label` is the customer-facing badge, and
 * `heading`/`description` lead the status screen.
 */
export const BOOKING_STATUS = {
  awaitingPayment: {
    code: "AWAITING_PAYMENT",
    label: "Approved — Awaiting eSewa",
    tone: "warning",
    heading: "Approved — Complete Payment",
    description:
      "Your booking request is approved. Complete payment via eSewa so our backend can verify and confirm your reservation.",
  },
  pendingApproval: {
    code: "PENDING_APPROVAL",
    label: "Pending Approval",
    tone: "neutral",
    heading: "Pending Approval",
    description:
      "Your request is with the DriveNP team. You will be able to pay once it has been approved.",
  },
  confirmed: {
    code: "CONFIRMED",
    label: "Confirmed",
    tone: "success",
    heading: "Booking Confirmed",
    description:
      "Payment has been verified and your reservation is confirmed. Bring your driving licence to the pickup hub.",
  },
  completed: {
    code: "COMPLETED",
    label: "Completed",
    tone: "neutral",
    heading: "Rental Completed",
    description:
      "This rental is closed and the refundable deposit has been settled against the return inspection.",
  },
};

/** Payment states as they are reported by the payment service. */
export const PAYMENT_STATUS = {
  initiated: { label: "Payment: INITIATED", tone: "neutral" },
  notStarted: { label: "Payment: NOT_STARTED", tone: "neutral" },
  success: { label: "Payment: SUCCESS", tone: "success" },
  refunded: { label: "Deposit Refunded", tone: "neutral" },
};

/**
 * Filter tabs for the reservations list. The per-tab counts are derived from
 * the data below, so a tab never advertises a number it cannot show.
 */
export const BOOKING_TABS = [
  { id: "all", label: "All Bookings" },
  { id: "awaiting-payment", label: "Awaiting Payment" },
  { id: "pending-approval", label: "Pending Approval" },
  { id: "confirmed", label: "Confirmed" },
  { id: "completed", label: "Completed" },
];

const RAW_BOOKINGS = [
  {
    ref: "DNP-2027-0148",
    status: "awaitingPayment",
    payment: "initiated",
    vehicleId: "highland-suv",
    hub: "DriveNP Kathmandu Hub",
    pickup: "2027-01-05",
    back: "2027-01-08",
    /** Inclusive calendar days the vehicle is off the lot, as shown on the pass. */
    days: 4,
    amount: {
      label: "Rental + Refundable Deposit",
      breakdown: [
        { value: 34000 },
        { value: 15000, prefix: "+", suffix: "deposit" },
      ],
      total: 49000,
    },
    action: { label: "Pay via eSewa", variant: "accent" },
    /** The tab this reservation is counted under. */
    tab: "awaiting-payment",
  },
  {
    ref: "DNP-2027-0152",
    status: "pendingApproval",
    payment: "notStarted",
    vehicleId: "executive-sedan",
    hub: "DriveNP Pokhara Hub",
    pickup: "2027-01-18",
    back: "2027-01-20",
    days: 3,
    amount: {
      label: "Estimated Quote + Deposit",
      breakdown: [
        { value: 16500 },
        { value: 10000, prefix: "+", suffix: "deposit" },
      ],
      total: 26500,
    },
    action: { label: "View Request", variant: "secondary" },
    tab: "pending-approval",
  },
  {
    ref: "DNP-2027-0131",
    status: "confirmed",
    payment: "success",
    vehicleId: "eco-electric-suv",
    hub: "DriveNP Kathmandu Hub",
    pickup: "2027-01-02",
    back: "2027-01-03",
    days: 2,
    amount: {
      label: "Paid via eSewa",
      breakdown: [{ value: 8000, prefix: "Includes", suffix: "deposit" }],
      total: 17600,
    },
    action: { label: "View Pickup Pass", variant: "primary" },
    tab: "confirmed",
  },
  {
    ref: "DNP-2026-0984",
    status: "completed",
    payment: "refunded",
    vehicleId: "city-compact",
    hub: "DriveNP Kathmandu Hub",
    pickup: "2026-12-12",
    back: "2026-12-14",
    days: 3,
    amount: {
      label: "Final Rental Total",
      breakdown: [{ value: 8000, suffix: "deposit returned" }],
      noteTone: "success",
      total: 11400,
    },
    action: { label: "View Receipt", variant: "secondary" },
    tab: "completed",
  },
];

/** Each reservation joined to its catalogue vehicle for the thumbnail and specs. */
export const bookings = RAW_BOOKINGS.map((booking) => ({
  ...booking,
  vehicle: vehicles.find((vehicle) => vehicle.id === booking.vehicleId),
}));

/** Number of reservations a tab would show. */
export function countBookings(tabId) {
  if (tabId === "all") return bookings.length;
  return bookings.filter((booking) => booking.tab === tabId).length;
}
