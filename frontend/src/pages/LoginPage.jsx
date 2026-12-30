import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/ui/Container";
import Card from "../components/ui/Card";
import InputField from "../components/ui/InputField";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BENEFITS = [
  { icon: "confirmation_number", text: "Track every booking request and its approval status." },
  { icon: "receipt_long", text: "Review rental quotes, deposits and payment records." },
  { icon: "folder_shared", text: "Keep licence and identification documents on file." },
];

/**
 * Sign-in route. The form validates credentials locally; authentication itself
 * is handled by the DriveNP backend and is not connected in this build.
 */
export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  function update(key) {
    return (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = "Enter your email address.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!form.password) nextErrors.password = "Enter your password.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ tone: "danger", message: "Please correct the highlighted fields." });
      return;
    }

    setStatus({
      tone: "accent",
      message:
        "Credentials validated. Sign-in is handled by the DriveNP authentication service, which is not connected in this build.",
    });
  }

  return (
    <section className="py-section-sm md:py-section-lg">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
        <div className="lg:col-span-5 lg:col-start-1">
          <Card className="p-gutter-lg md:p-gutter-xl">
            <h1 className="font-headline text-headline-lg text-on-surface mb-gutter-xs">Sign In</h1>
            <p className="text-body-md text-on-surface-variant mb-gutter-lg">
              Access your DriveNP bookings, payments and rental documents.
            </p>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              <InputField
                id="login-email"
                label="Email address"
                type="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
                required
                error={errors.email}
              />
              <InputField
                id="login-password"
                label="Password"
                type="password"
                value={form.password}
                onChange={update("password")}
                placeholder="Your password"
                required
                error={errors.password}
              />
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Sign In
              </Button>
              <div role="status" aria-live="polite">
                {status && (
                  <p
                    className={
                      status.tone === "danger"
                        ? "text-body-sm text-danger"
                        : "text-body-sm text-accent"
                    }
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>

            <p className="mt-gutter-lg text-body-sm text-on-surface-variant">
              Don&apos;t have an account?{" "}
              <Link to="/contact" className="text-accent hover:text-primary underline">
                Contact DriveNP
              </Link>{" "}
              to register as a customer.
            </p>
          </Card>
        </div>

        <aside className="lg:col-span-6 lg:col-start-7 flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-lg text-on-surface">
            Your account keeps rentals organised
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
          <p className="text-body-sm text-on-surface-variant">
            Customer accounts can only see their own bookings, payments and documents.
          </p>
        </aside>
      </Container>
    </section>
  );
}
