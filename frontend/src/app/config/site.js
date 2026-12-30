/**
 * Central site configuration: brand voice, primary navigation and footer content.
 * Kept in one place so navigation stays consistent across layouts.
 */
export const siteConfig = {
  brand: {
    name: "DriveNP",
    description:
      "Single-operator vehicle rental platform in Nepal. Transparent rates, verified availability, and eSewa checkout.",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Vehicles", href: "/vehicles" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footer: {
    navigation: [
      { label: "Home", href: "/" },
      { label: "Vehicles", href: "/vehicles" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    policies: [
      { label: "Rental Policy", href: "/rental-policy" },
      { label: "Cancellation Policy", href: "/cancellation-policy" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
};
