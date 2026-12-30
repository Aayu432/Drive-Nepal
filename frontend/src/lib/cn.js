/**
 * Minimal className joiner.
 * Keeps conditional class logic readable without pulling in an extra dependency.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
