import logoUrl from "../../assets/logo11.png";

/**
 * Central site configuration: brand voice, primary navigation and footer content.
 * Kept in one place so navigation stays consistent across layouts.
 *
 * `to` values are client-side route paths consumed by react-router. A path that
 * includes a hash (e.g. "/#how-it-works") navigates to that route and scrolls to
 * the matching element without reloading the document.
 */
export const siteConfig = {
  brand: {
    name: "DriveNP",
    logo: logoUrl,
    description:
      "Single-operator vehicle rental platform in Nepal. Transparent rates, verified availability, and eSewa checkout.",
  },
  navigation: [
    { label: "Home", to: "/" },
    { label: "Vehicles", to: "/vehicles" },
    { label: "How It Works", to: "/#how-it-works" },
    { label: "About Us", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],
  footer: {
    navigation: [
      { label: "Home", to: "/" },
      { label: "Vehicles", to: "/vehicles" },
      { label: "About Us", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
    policies: [
      { label: "Rental Policy", to: "/rental-policy" },
      { label: "Cancellation Policy", to: "/cancellation-policy" },
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms & Conditions", to: "/terms" },
    ],
  },
};
