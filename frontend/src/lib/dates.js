/**
 * Date helpers shared by the rental search form and the booking review step.
 * All values cross the UI as `YYYY-MM-DD` strings, which is the format the
 * native date inputs and the search query string both use.
 */

/** Converts a Date to a `YYYY-MM-DD` string in the visitor's local timezone. */
export function toDateInput(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

/** Default rental window shown before the visitor picks their own dates. */
export function defaultRentalDates() {
  const pickup = new Date();
  pickup.setDate(pickup.getDate() + 6);
  const back = new Date();
  back.setDate(back.getDate() + 9);
  return { pickup: toDateInput(pickup), back: toDateInput(back) };
}

/** Whole rental days between a pickup and a return date. Never below one. */
export function rentalDays(pickupDate, returnDate) {
  const start = new Date(`${pickupDate}T00:00:00`);
  const end = new Date(`${returnDate}T00:00:00`);
  const days = Math.round((end - start) / 86400000);
  return Number.isFinite(days) && days > 0 ? days : 1;
}
