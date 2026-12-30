import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/ui/Container";
import Card from "../components/ui/Card";
import InputField from "../components/ui/InputField";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import { registerAccount } from "../features/auth/api";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9][0-9\s-]{6,17}$/;

const EMPTY_FORM = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

const BENEFITS = [
  { icon: "confirmation_number", text: "Track every booking request and its approval status." },
  { icon: "receipt_long", text: "Review rental quotes, deposits and payment records." },
  { icon: "folder_shared", text: "Keep licence and identification documents on file." },
];

/**
 * Honest outcomes for each failure the account client can report. Account
 * creation is never reported as successful unless the backend confirmed it.
 */
const STATUS_MESSAGES = {
  duplicate: "An account already exists for this email address. Sign in instead, or use a different email.",
  unavailable:
    "Account creation is handled by the DriveNP account service, which is not connected in this build. Your details were validated on this page and nothing was submitted.",
  offline: "You appear to be offline. Reconnect and try again.",
  timeout: "The account service did not respond in time. Please try again.",
  backend: "The account service could not complete your request. Please try again in a moment.",
};

/** Password rules shown live under the password field. */
function passwordChecks(password) {
  return [
    { key: "length", label: "At least 8 characters", met: password.length >= 8 },
    { key: "letter", label: "Includes a letter", met: /[A-Za-z]/.test(password) },
    { key: "number", label: "Includes a number", met: /[0-9]/.test(password) },
  ];
}

function validate(values, consent) {
  const nextErrors = {};

  if (!values.fullName.trim()) nextErrors.fullName = "Enter your full name.";
  else if (values.fullName.trim().length < 2) {
    nextErrors.fullName = "Enter your full name as it appears on your licence.";
  }

  if (!values.email.trim()) nextErrors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) {
    nextErrors.email = "Enter a valid email address.";
  }

  if (!values.phone.trim()) nextErrors.phone = "Enter a phone number we can reach you on.";
  else if (!PHONE_PATTERN.test(values.phone.trim())) {
    nextErrors.phone = "Enter a valid phone number, for example +977 98XXXXXXXX.";
  }

  if (!values.password) nextErrors.password = "Choose a password.";
  else if (passwordChecks(values.password).some((check) => !check.met)) {
    nextErrors.password = "Your password must meet all the requirements listed below.";
  }

  if (!values.confirmPassword) nextErrors.confirmPassword = "Re-enter your password.";
  else if (values.confirmPassword !== values.password) {
    nextErrors.confirmPassword = "Passwords do not match.";
  }

  if (!consent) {
    nextErrors.consent = "Accept the Privacy Policy and Terms & Conditions to continue.";
  }

  return nextErrors;
}

/**
 * Registration route.
 *
 * The form validates locally and then submits to the DriveNP account service.
 * That service is not connected in this build, so a finished submission reports
 * the real outcome instead of showing a false success. The form never offers a
 * role field — public registration creates customer accounts only.
 */
export default function RegisterPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const checks = passwordChecks(form.password);
  const showPasswordRules = form.password.length > 0;

  function update(key) {
    return (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(form, consent);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ tone: "danger", message: "Please correct the highlighted fields." });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      await registerAccount({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
      });
      setForm(EMPTY_FORM);
      setConsent(false);
      setStatus({ tone: "accent", message: "Account created. You can now sign in with your email address." });
    } catch (error) {
      setStatus({
        tone: "danger",
        message: STATUS_MESSAGES[error.kind] ?? STATUS_MESSAGES.backend,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="py-section-sm md:py-section-lg">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
        <div className="lg:col-span-6 lg:col-start-1">
          <Card className="p-gutter-lg md:p-gutter-xl">
            <h1 className="font-headline text-headline-lg text-on-surface mb-gutter-xs">
              Create your account
            </h1>
            <p className="text-body-md text-on-surface-variant mb-gutter-lg">
              Register to request bookings, follow the approval of each rental and keep your
              documents in one place.
            </p>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              <InputField
                id="register-full-name"
                label="Full name"
                value={form.fullName}
                onChange={update("fullName")}
                placeholder="As shown on your driving licence"
                autoComplete="name"
                required
                error={errors.fullName}
              />
              <InputField
                id="register-email"
                label="Email address"
                type="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
                autoComplete="email"
                required
                error={errors.email}
              />
              <InputField
                id="register-phone"
                label="Phone number"
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                placeholder="+977 98XXXXXXXX"
                autoComplete="tel"
                required
                error={errors.phone}
              />

              <div className="flex flex-col gap-gutter-sm">
                <InputField
                  id="register-password"
                  label="Password"
                  type="password"
                  value={form.password}
                  onChange={update("password")}
                  placeholder="Choose a password"
                  autoComplete="new-password"
                  required
                  error={errors.password}
                />
                {showPasswordRules && (
                  <ul className="flex flex-col gap-gutter-xs rounded-sm bg-surface-container-low px-gutter-md py-gutter-sm">
                    {checks.map((check) => (
                      <li key={check.key} className="flex items-center gap-gutter-sm text-body-sm">
                        <Icon
                          name={check.met ? "check_circle" : "radio_button_unchecked"}
                          className={check.met ? "text-body-lg text-success" : "text-body-lg text-on-surface-variant"}
                        />
                        <span className={check.met ? "text-on-surface" : "text-on-surface-variant"}>
                          {check.label}
                        </span>
                        <span className="sr-only">{check.met ? "met" : "not met"}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <InputField
                id="register-confirm-password"
                label="Confirm password"
                type="password"
                value={form.confirmPassword}
                onChange={update("confirmPassword")}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
                error={errors.confirmPassword}
              />

              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-start gap-gutter-sm">
                  <input
                    id="register-consent"
                    name="consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                    aria-invalid={errors.consent ? true : undefined}
                    aria-describedby={errors.consent ? "register-consent-error" : undefined}
                    className="mt-1 h-4 w-4 shrink-0 rounded-sm border-border accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  />
                  <label htmlFor="register-consent" className="text-body-sm text-on-surface-variant">
                    I agree to the{" "}
                    <Link to="/privacy-policy" className="text-accent underline hover:text-primary">
                      Privacy Policy
                    </Link>{" "}
                    and the{" "}
                    <Link to="/terms" className="text-accent underline hover:text-primary">
                      Terms &amp; Conditions
                    </Link>
                    , and I confirm the details above are accurate.
                  </label>
                </div>
                {errors.consent && (
                  <p id="register-consent-error" className="text-body-sm text-danger">
                    {errors.consent}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={submitting}
                className="w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Creating your account…" : "Create account"}
              </Button>

              <div role="status" aria-live="polite">
                {status && (
                  <p
                    className={
                      status.tone === "danger" ? "text-body-sm text-danger" : "text-body-sm text-accent"
                    }
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>

            <p className="mt-gutter-lg text-body-sm text-on-surface-variant">
              Already have an account?{" "}
              <Link to="/login" className="text-accent hover:text-primary underline">
                Sign in
              </Link>
              .
            </p>
          </Card>
        </div>

        <aside className="lg:col-span-5 lg:col-start-8 flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-lg text-on-surface">
            One account for every rental
          </h2>
          <ul className="flex flex-col gap-gutter-md">
            {BENEFITS.map((benefit) => (
              <li key={benefit.text} className="flex items-start gap-gutter-md">
                <span className="w-10 h-10 shrink-0 rounded bg-accent-container text-on-accent-container flex items-center justify-center">
                  <Icon name={benefit.icon} className="text-headline-md" />
                </span>
                <span className="text-body-md text-on-surface-variant pt-2">{benefit.text}</span>
              </li>
            ))}
          </ul>

          <Card variant="elevated">
            <h3 className="font-title text-title-md text-on-surface">Customer accounts only</h3>
            <p className="text-body-sm text-on-surface-variant">
              Registration creates a customer account. DriveNP grants operator and staff access
              separately — it is never selectable from a public form.
            </p>
          </Card>

          <p className="text-body-sm text-on-surface-variant">
            Trouble registering? Reach the team through the{" "}
            <Link to="/contact" className="text-accent hover:text-primary underline">
              Contact page
            </Link>
            .
          </p>
        </aside>
      </Container>
    </section>
  );
}
