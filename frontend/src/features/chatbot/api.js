/**
 * Assistant API client.
 *
 * Targets the DriveNP backend contract at `POST /api/v1/chatbot/messages`,
 * which matches the existing Express conventions (`/api/v1` prefix, JSON body,
 * `{ success, data }` envelope). AI provider keys and business rules live on the
 * server; nothing sensitive is sent from here beyond the conversation text.
 *
 * The endpoint does not exist in this build yet. In development the client falls
 * back to `mockEngine` and marks the reply `source: "mock"` so the UI can label
 * it. In a production build the same failure surfaces as an honest error state
 * with a retry action — mock answers are never presented as live AI output.
 */
import { buildMockReply } from "./mockEngine";

const ENDPOINT = "/api/v1/chatbot/messages";
const REQUEST_TIMEOUT_MS = 20000;

/** True only in the Vite dev server, where the labelled mock fallback may run. */
export const CHATBOT_DEVELOPMENT_MODE = import.meta.env.DEV;

/** Error carrying a coarse kind so the UI can pick the right message. */
export class ChatbotRequestError extends Error {
  constructor(kind, message) {
    super(message);
    this.name = "ChatbotRequestError";
    this.kind = kind;
  }
}

function withTimeout(signal) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new ChatbotRequestError("timeout", "Request timed out")), REQUEST_TIMEOUT_MS);

  if (signal) {
    if (signal.aborted) controller.abort(signal.reason);
    else signal.addEventListener("abort", () => controller.abort(signal.reason), { once: true });
  }

  return { signal: controller.signal, done: () => clearTimeout(timer) };
}

/**
 * Sends a message to the assistant.
 *
 * `context` carries only public page information (currently the vehicle id of
 * the detail page the visitor is on). Form input and private customer data are
 * never collected or forwarded.
 * @param {{conversationId?: string, message: string, context?: {vehicleId?: string}, signal?: AbortSignal}} params
 * @returns {Promise<{conversationId: string, message: {role: string, content: string}, suggestions: string[], vehicles: object[], source: "live"|"mock"}>}
 */
export async function sendChatMessage({ conversationId, message, context, signal }) {
  const { signal: requestSignal, done } = withTimeout(signal);

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ conversationId, message, context }),
      signal: requestSignal,
    });

    if (!response.ok) {
      throw new ChatbotRequestError("backend", `Assistant endpoint responded ${response.status}`);
    }

    const payload = await response.json();
    if (!payload?.success || !payload?.data?.message) {
      throw new ChatbotRequestError("backend", "Assistant endpoint returned an unexpected payload");
    }

    return { ...payload.data, source: "live" };
  } catch (error) {
    // An intentional cancel from the caller must not be swallowed.
    if (signal?.aborted) throw error;

    if (CHATBOT_DEVELOPMENT_MODE) {
      return { ...(await buildMockReply({ conversationId, message, context })), source: "mock" };
    }

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      throw new ChatbotRequestError("offline", "Device is offline");
    }

    if (error instanceof ChatbotRequestError) throw error;
    throw new ChatbotRequestError("network", "Unable to reach the assistant service");
  } finally {
    done();
  }
}
