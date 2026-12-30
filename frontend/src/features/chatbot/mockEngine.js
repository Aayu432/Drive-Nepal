/**
 * DEVELOPMENT MOCK ENGINE — not the production assistant.
 *
 * The DriveNP AI service is not wired up in this build, so the widget falls back
 * to this module when the `/api/v1/chatbot/messages` endpoint is unavailable.
 * It answers from content that already ships on the public website (the FAQ,
 * the policy pages, the fleet catalogue and the site navigation) using simple
 * keyword routing — there is no model behind it.
 *
 * It never invents prices, availability, policies or contact details: where the
 * backend would supply a value, the reply says so instead.
 *
 * The `ChatbotPanel` labels every reply that comes from here, so a mock answer
 * is never presented as production AI output.
 */
import { vehicles } from "../vehicles/data";
import { faqs } from "../homepage/data";
import { FALLBACK_REPLIES, SUGGESTED_QUESTIONS } from "./data";
import { createMessageId } from "./utils";

/** Maps a catalogue vehicle onto the shape the recommendation card renders. */
function toRecommendation(vehicle) {
  return {
    id: vehicle.id,
    name: vehicle.name,
    category: vehicle.category,
    transmission: vehicle.transmission,
    fuel: vehicle.fuel,
    seats: vehicle.seats,
    image: vehicle.image,
    href: vehicle.href,
    /** Supplied by the availability API in production — never guessed here. */
    rate: null,
    availability: null,
  };
}

/** Category / spec filters recognised in a discovery question. */
const VEHICLE_FILTERS = [
  { test: /\b(suv|4wd|4x4|off[- ]?road|jeep|crossover)\b/i, label: "SUVs", match: (v) => v.category === "SUV" },
  { test: /\b(sedan|saloon)\b/i, label: "sedans", match: (v) => v.category === "Sedan" },
  { test: /\b(hatchback|hatch|compact car)\b/i, label: "hatchbacks", match: (v) => v.category === "Hatchback" },
  { test: /\b(mpv|van|minivan|family|group|7[- ]?seat|seven[- ]?seat)\b/i, label: "people carriers", match: (v) => v.category === "MPV" || v.seats >= 7 },
  { test: /\b(electric|ev|battery)\b/i, label: "electric vehicles", match: (v) => v.fuel === "Electric" },
  { test: /\bautomatic\b/i, label: "automatic vehicles", match: (v) => v.transmission === "Automatic" },
  { test: /\bmanual\b/i, label: "manual vehicles", match: (v) => v.transmission === "Manual" },
  { test: /\bdiesel\b/i, label: "diesel vehicles", match: (v) => v.fuel === "Diesel" },
  { test: /\bpetrol\b/i, label: "petrol vehicles", match: (v) => v.fuel === "Petrol" },
];

const DISCOVERY_PATTERN =
  /\b(vehicle|car|suv|sedan|hatchback|mpv|van|4wd|4x4|jeep|crossover|electric|ev|automatic|manual|diesel|petrol|seat|available|availability|fleet|browse|show me|recommend|options)\b/i;

const BOOKING_SUGGESTIONS = [
  "What documents do I need?",
  "How can I pay using eSewa?",
  "Can I cancel my booking?",
];

const VEHICLE_SUGGESTIONS = [
  "Check availability for my dates",
  "What documents do I need?",
  "How does vehicle booking work?",
];

const faqDigest = faqs.map((faq) => `• ${faq.question}\n${faq.answer}`).join("\n\n");

/**
 * Ordered intent table. The first matching rule wins, so more specific intents
 * are listed before broader ones.
 */
const INTENTS = [
  {
    id: "support",
    test: /\b(contact|support|customer care|helpline|phone|email|talk to (a )?(human|person|team|someone)|complaint)\b/i,
    content:
      "You can reach the DriveNP team through the [Contact](/contact) page — that's the official channel for booking questions, corporate enquiries and feedback. Common questions are also answered in the [FAQ](/faq).\n\n" +
      "I don't have confirmed phone numbers or support hours to share here, so please use the Contact page and the team will follow up.",
    suggestions: ["Read the FAQ", "How does vehicle booking work?", "Rental pricing and requirements"],
  },
  {
    id: "payment",
    test: /\b(esewa|e-sewa|payment|pay|refund|deposit|khalti|card|bank transfer)\b/i,
    content:
      "DriveNP supports online payment through eSewa. Payment is only enabled after your booking request is approved, and a payment counts as complete only once the DriveNP backend verifies it — returning from the eSewa page on its own doesn't confirm anything.\n\n" +
      "For your security I'll never ask for your eSewa password, PIN or OTP, and you shouldn't share them with anyone.\n\n" +
      "You can review a booking's payment step from [My Bookings](/bookings).",
    suggestions: ["How does vehicle booking work?", "Can I cancel my booking?", "Contact customer support"],
  },
  {
    id: "cancellation",
    test: /\b(cancel|cancell?ation|refund my)\b/i,
    content:
      "Cancellation requests are submitted against your booking and reviewed by the DriveNP team. Whether a payment can be refunded depends on the booking's status when you request the cancellation — the team confirms the outcome for your specific booking.\n\n" +
      "The [Cancellation Policy](/cancellation-policy) explains how requests are handled. If you're signed in, your reservations are listed in [My Bookings](/bookings).",
    suggestions: ["How can I pay using eSewa?", "Contact customer support", "How does vehicle booking work?"],
  },
  {
    id: "documents",
    test: /\b(document|licence|license|requirement|eligib|citizenship|passport|identification|id card|what do i need|pricing)\b/i,
    content:
      "To rent from DriveNP you'll need:\n\n" +
      "• A valid driving licence.\n" +
      "• Government-issued identification (citizenship or passport) matching the booking details.\n\n" +
      "Rental rates and any refundable security deposit are quoted for your specific dates — enter them on the [Vehicles](/vehicles) page to see the rate for a vehicle. The full terms are in the [Rental Policy](/rental-policy).",
    suggestions: ["How does vehicle booking work?", "How can I pay using eSewa?", "Can I cancel my booking?"],
  },
  {
    id: "bookingLookup",
    test: /\b(my booking|my reserv|booking status|where is my|look up|track)\b/i,
    content:
      "Booking details are private to your account, so I can't look them up here without you signing in. Once you're signed in, your reservations — with their status and payment step — are in [My Bookings](/bookings).\n\n" +
      "You can sign in from the [Login](/login) page. For privacy I can't access another customer's booking.",
    suggestions: ["How can I pay using eSewa?", "Can I cancel my booking?", "Contact customer support"],
  },
  {
    id: "booking",
    test: /\b(book|booking|reserve|reservation|rent a car|how do i rent|confirm my)\b/i,
    content:
      "Booking a DriveNP vehicle takes four steps:\n\n" +
      "1. Search vehicles with your pickup and return dates.\n" +
      "2. Choose a vehicle and review the rental quote.\n" +
      "3. Submit your booking request for approval.\n" +
      "4. Complete payment via eSewa once the team approves it.\n\n" +
      "Start on the [Vehicles](/vehicles) page. A booking is only confirmed after the DriveNP team approves the request and payment is verified — I can't create or confirm a booking on your behalf.",
    suggestions: BOOKING_SUGGESTIONS,
  },
  {
    id: "pricing",
    test: /\b(price|pricing|cost|rate|rates|how much|per day|charge|budget|cheap)\b/i,
    content:
      "Rental rates are calculated by the DriveNP availability API for your exact pickup and return dates, so I can't quote a price without them. Every quote shows the rental charge and any refundable security deposit separately.\n\n" +
      "Enter your dates on the [Vehicles](/vehicles) page to see the rate for a specific vehicle.",
    suggestions: ["What documents do I need?", "How does vehicle booking work?", "Can I cancel my booking?"],
  },
  {
    id: "faq",
    test: /\b(faq|frequently asked|common questions)\b/i,
    content: `Here are the questions we publish most often:\n\n${faqDigest}\n\nThere's more detail on the [FAQ](/faq) page.`,
    suggestions: ["Contact customer support", "How does vehicle booking work?", "How can I pay using eSewa?"],
  },
  {
    id: "greeting",
    test: /^\s*(hi|hii|hello|hey|namaste|good (morning|afternoon|evening))\b/i,
    content:
      "Hello! I'm the DriveNP rental assistant. I can help you explore vehicles, explain rental services and guide you through booking.\n\n" +
      "What would you like to look at first?",
    suggestions: SUGGESTED_QUESTIONS,
  },
];

/**
 * Builds the reply payload for a matched intent, adding vehicle cards when
 * relevant. `contextVehicle` is the catalogue entry for the vehicle detail page
 * the visitor is currently on, when there is one.
 */
function resolveReply(message, contextVehicle) {
  const intent = INTENTS.find((rule) => rule.test.test(message));

  if (intent) {
    return { content: intent.content, suggestions: intent.suggestions, vehicles: [] };
  }

  if (DISCOVERY_PATTERN.test(message)) {
    const filter = VEHICLE_FILTERS.find((entry) => entry.test.test(message));
    const matches = filter ? vehicles.filter(filter.match) : vehicles.slice(0, 3);
    const baseline = matches.length > 0 ? matches : vehicles.slice(0, 3);

    // With no explicit category asked for, lead with the vehicle on screen.
    const pool =
      !filter && contextVehicle
        ? [contextVehicle, ...baseline.filter((vehicle) => vehicle.id !== contextVehicle.id)]
        : baseline;

    const opening =
      !filter && contextVehicle
        ? `You're looking at the ${contextVehicle.name}.`
        : filter
          ? `Here are the ${filter.label} in the DriveNP fleet.`
          : "Here's a look at the DriveNP fleet.";

    return {
      content:
        `${opening} Rates and availability are confirmed against your pickup and return dates.\n\n` +
        "When do you need the vehicle, and for how many days?",
      suggestions: VEHICLE_SUGGESTIONS,
      vehicles: pool.slice(0, 3).map(toRecommendation),
    };
  }

  return { content: FALLBACK_REPLIES.unavailable, suggestions: SUGGESTED_QUESTIONS, vehicles: [] };
}

/** Simulated network latency so the typing indicator is exercised in development. */
function latency() {
  return new Promise((resolve) => setTimeout(resolve, 550 + Math.random() * 450));
}

/**
 * Produces a development-only assistant reply.
 * @param {{conversationId?: string, message: string, context?: {vehicleId?: string}}} params
 * @returns {Promise<{conversationId: string, message: {role: string, content: string}, suggestions: string[], vehicles: object[]}>}
 */
export async function buildMockReply({ conversationId, message, context }) {
  await latency();

  const contextVehicle = context?.vehicleId
    ? vehicles.find((vehicle) => vehicle.id === context.vehicleId)
    : undefined;

  const reply = resolveReply(String(message ?? "").trim(), contextVehicle);

  return {
    conversationId: conversationId ?? createMessageId(),
    message: { role: "assistant", content: reply.content },
    suggestions: reply.suggestions,
    vehicles: reply.vehicles,
  };
}
