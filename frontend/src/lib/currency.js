const NPR = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/**
 * Formats an amount of Nepalese Rupees, e.g. `49000` → `"NPR 49,000"`.
 * `en-IN` grouping matches the lakh/crore scale Nepali pricing uses.
 */
export function formatNPR(amount) {
  return `NPR ${NPR.format(amount)}`;
}
