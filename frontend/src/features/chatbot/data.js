/**
 * Static, approved content for the DriveNP Assistant.
 *
 * Everything here is derived from content that already ships on the public
 * website (FAQ, policies, fleet catalogue and site config) so the assistant
 * never invents prices, availability, policies or contact details.
 */

import assistantAvatarUrl from "../../assets/assistant-support.jpg";

/** Assistant identity shown in the panel header. */
export const assistant = {
  name: "DriveNP Assistant",
  status: "Online",
  availability: "Available",
  supporting: "Your vehicle rental assistant",
  /**
   * Illustrated support-agent portrait used as the assistant's identity mark on
   * the launcher, the panel header and each assistant message. Decorative only —
   * it is not a claim that a human agent is online, so it is rendered with an
   * empty alt and the surrounding text carries the meaning.
   */
  avatar: assistantAvatarUrl,
};

/** First message shown when the panel opens. Wording is fixed by the brief. */
export const WELCOME_MESSAGE =
  "Hello! Welcome to DriveNP 👋\n\n" +
  "I'm your DriveNP rental assistant. I can help you explore vehicles, understand rental services and guide you through the booking process.\n\n" +
  "How can I help you today?";

/**
 * Welcome-screen starters. Each one is submitted as a real user message — none
 * of them are inert.
 */
export const SUGGESTED_QUESTIONS = [
  "Explore available vehicles",
  "How does vehicle booking work?",
  "Rental pricing and requirements",
  "Contact customer support",
];

/** Reusable replies for the states the brief calls out. */
export const FALLBACK_REPLIES = {
  unavailable:
    "I don't have confirmed information about that right now. Please contact our support team for assistance.",
  networkError: "Unable to connect right now. Please check your connection and try again.",
  backendError: "Something went wrong on our side. Please try again in a moment.",
  offline:
    "You're offline, so live assistance isn't available right now. Reconnect and try again, or reach the team through the Contact page.",
};

/** Shown once, under the header, when responses come from local demo content. */
export const DEVELOPMENT_NOTICE =
  "Development preview — replies use local demo content, not the live AI service.";
