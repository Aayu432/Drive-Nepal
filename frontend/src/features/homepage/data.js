import { buildImage } from "../../lib/images";

/** Static, factual homepage copy. No testimonials, ratings or invented guarantees. */

export const heroContent = {
  title: "Find the Right Ride for Your Next Journey.",
  description:
    "Discover reliable vehicles, transparent rental options and a smoother way to travel with DriveNP.",
  image: {
    src: buildImage(
      "professional automotive photograph of a modern white SUV parked on a paved mountain overlook road in the Himalayas Nepal, clear daylight, cinematic wide shot, clean composition",
      "landscape_16_9",
    ),
    alt: "Modern SUV parked on a paved mountain overlook road in Nepal",
  },
};

export const whyChoose = [
  {
    id: "booking",
    icon: "event_available",
    title: "Convenient Booking Experience",
    description:
      "Check real-time fleet availability and submit your rental request online in minutes.",
  },
  {
    id: "clarity",
    icon: "receipt_long",
    title: "Clear Rental Information",
    description:
      "Review daily rates, refundable deposits, and pickup terms upfront before confirming.",
  },
  {
    id: "options",
    icon: "commute",
    title: "Suitable Vehicle Options",
    description:
      "Hatchbacks, sedans, and 4WD SUVs maintained directly by the DriveNP fleet team.",
  },
  {
    id: "payment",
    icon: "verified_user",
    title: "Secure Online Payment",
    description:
      "Pay approved bookings securely through eSewa with backend-verified confirmation.",
  },
];

export const howItWorks = [
  {
    id: "search",
    step: "Step 1",
    title: "Search Vehicles",
    description:
      "Enter your pickup and return dates to view vehicles available for your schedule.",
  },
  {
    id: "choose",
    step: "Step 2",
    title: "Choose Your Vehicle",
    description: "Compare seating, transmission, fuel type, and complete rental pricing.",
  },
  {
    id: "book",
    step: "Step 3",
    title: "Submit Your Booking",
    description:
      "Review the quote and rental conditions, then submit your booking request for approval.",
  },
  {
    id: "confirm",
    step: "Step 4",
    title: "Confirm & Enjoy Your Journey",
    description:
      "Complete payment via eSewa once approved and pick up your vehicle at the scheduled time.",
  },
];

export const useCases = [
  {
    id: "city",
    title: "City Travel",
    description: "Agile hatchbacks for urban errands and daily commuting.",
    href: "/vehicles?category=hatchback",
    image: {
      src: buildImage(
        "street photograph of a compact hatchback car driving through a busy Kathmandu city street in Nepal, daylight",
        "landscape_4_3",
      ),
      alt: "Compact car navigating Kathmandu city traffic",
    },
  },
  {
    id: "family",
    title: "Family Trips",
    description: "Spacious 7-seater cabins with room for luggage and comfort.",
    href: "/vehicles?seats=7",
    image: {
      src: buildImage(
        "photograph of a spacious seven seater family SUV parked by a lakeside in Pokhara Nepal with mountains in the background",
        "landscape_4_3",
      ),
      alt: "Family SUV parked by a Pokhara lakeside",
    },
  },
  {
    id: "business",
    title: "Business Travel",
    description: "Quiet, punctual sedans for client visits and corporate schedules.",
    href: "/vehicles?category=sedan",
    image: {
      src: buildImage(
        "photograph of a clean dark executive sedan parked outside a modern glass office building in a business district",
        "landscape_4_3",
      ),
      alt: "Executive sedan parked outside a modern office",
    },
  },
  {
    id: "nepal",
    title: "Exploring Nepal",
    description: "High-clearance 4WD vehicles for weekend and highway routes.",
    href: "/vehicles?category=suv",
    image: {
      src: buildImage(
        "photograph of a rugged 4WD SUV driving on a winding mountain highway in Nepal with snow capped Himalayan peaks",
        "landscape_4_3",
      ),
      alt: "4WD SUV on a mountain highway in Nepal",
    },
  },
];

export const aboutContent = {
  title: "About DriveNP",
  paragraphs: [
    "DriveNP was built to make vehicle rental in Nepal predictable and transparent. Rather than coordinating through informal brokers or fragmented listings, customers rent directly from a single managed fleet.",
    "From real-time availability checks to clear deposit policies and verified online payments, every step is designed around reliability.",
  ],
  ctaLabel: "Learn More",
  ctaHref: "/about",
  image: {
    src: buildImage(
      "photograph of a row of clean well maintained rental cars parked in a bright vehicle handover bay, organized fleet",
      "landscape_16_9",
    ),
    alt: "DriveNP vehicle handover bay",
  },
};

export const trustPoints = [
  {
    id: "accountability",
    icon: "fact_check",
    title: "Single-Operator Accountability",
    description:
      "Every listed vehicle is operated and inspected by DriveNP—no third-party marketplace guesswork.",
  },
  {
    id: "checkout",
    icon: "payments",
    title: "Verified eSewa Checkout",
    description:
      "Payments are confirmed directly against the DriveNP backend before your booking is finalized.",
  },
  {
    id: "deposit",
    icon: "policy",
    title: "Transparent Deposit Terms",
    description:
      "Refundable security deposits are itemized separately from your rental rate at every step.",
  },
];

export const faqs = [
  {
    id: "how-to-book",
    question: "How do I book a vehicle?",
    answer:
      "Enter your pickup and return dates, select an available vehicle, review the rental quote and policies, and submit your booking request. Once approved, complete payment via eSewa to confirm.",
  },
  {
    id: "availability",
    question: "How can I check vehicle availability?",
    answer:
      "Use the search widget with your desired pickup and return date-times. DriveNP checks real-time availability against active reservations before showing eligible vehicles.",
  },
  {
    id: "payment-methods",
    question: "What payment methods are supported?",
    answer:
      "DriveNP supports online payment via eSewa once your booking request is approved for payment.",
  },
  {
    id: "pickup-documents",
    question: "What documents are required at pickup?",
    answer:
      "You will need a valid driving license and government-issued identification (citizenship or passport) matching the booking details.",
  },
];

export const finalCta = {
  title: "Your Next Journey Starts with the Right Vehicle.",
  ctaLabel: "Explore Vehicles",
  ctaHref: "/vehicles",
};

/** Stable keys for the fleet API state preview (loading / empty / error handling). */
export const fleetStates = [
  { id: "ready", label: "Published Fleet" },
  { id: "loading", label: "Loading" },
  { id: "empty", label: "Empty" },
  { id: "error", label: "API Error" },
];
