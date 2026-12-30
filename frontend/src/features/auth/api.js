/**
 * Account API client.
 *
 * Targets the DriveNP backend contract at `POST /api/v1/auth/register`, matching
 * the existing Express conventions (`/api/v1` prefix, JSON body, `{ success, data }`
 * envelope).
 *
 * The endpoint does not exist in this build yet, so the request fails and the
 * page reports that honestly — a registration is never reported as successful
 * unless the account service actually confirms it.
 *
 * The body carries no role. Public registration can only ever create a customer
 * account; operator and staff access is granted separately by DriveNP.
 */

const REGISTER_ENDPOINT = "/api/v1/auth/register";
const REQUEST_TIMEOUT_MS = 15000;

/** Error carrying a coarse kind so the UI can pick the right message. */
export class AccountRequestError extends Error {
  constructor(kind, message) {
    super(message);
    this.name = "AccountRequestError";
    this.kind = kind;
  }
}

/**
 * Creates a customer account.
 * @param {{fullName: string, email: string, phone: string, password: string}} params
 * @returns {Promise<object>} The created account as returned by the account service.
 */
export async function registerAccount({ fullName, email, phone, password }) {
  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(new AccountRequestError("timeout", "Request timed out")),
    REQUEST_TIMEOUT_MS,
  );

  try {
    const response = await fetch(REGISTER_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ fullName, email, phone, password }),
      signal: controller.signal,
    });

    if (response.status === 409) {
      throw new AccountRequestError("duplicate", "An account with this email already exists");
    }

    // 404/405 means the route is not deployed — distinct from a server-side
    // rejection of the submitted details.
    if (response.status === 404 || response.status === 405) {
      throw new AccountRequestError("unavailable", "Account service is not deployed");
    }

    if (!response.ok) {
      throw new AccountRequestError("backend", `Account service responded ${response.status}`);
    }

    const payload = await response.json();
    if (!payload?.success) {
      throw new AccountRequestError("backend", "Account service returned an unexpected payload");
    }

    return payload.data;
  } catch (error) {
    if (error instanceof AccountRequestError) throw error;

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      throw new AccountRequestError("offline", "Device is offline");
    }

    throw new AccountRequestError("unavailable", "Unable to reach the account service");
  } finally {
    clearTimeout(timer);
  }
}
