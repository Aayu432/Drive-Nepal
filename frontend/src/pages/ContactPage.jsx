import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/ui/Container";
import PageHeader from "../components/layout/PageHeader";
import Card from "../components/ui/Card";
import InputField from "../components/ui/InputField";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact route. Validates the enquiry locally and reports a truthful status.
 * The DriveNP contact API is not wired in this build, so the form does not
 * claim that a message was delivered.
 */
export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  function update(key) {
    return (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Enter your full name.";
    if (!form.email.trim()) nextErrors.email = "Enter your email address.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!form.message.trim()) nextErrors.message = "Tell us how we can help.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ tone: "danger", message: "Please correct the highlighted fields." });
      return;
    }

    setStatus({
      tone: "success",
      message: `Thank you, ${form.name.trim()}. Your enquiry is validated. The DriveNP contact API is not connected in this build, so no message was actually sent.`,
    });
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the DriveNP Team"
        description="Send us a booking question, a corporate enquiry or feedback about a rental. We review every message submitted through this form."
      />

      <section aria-labelledby="contact-form-title" className="py-section-sm md:py-section-lg">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl">
          <div className="lg:col-span-7">
            <h2 id="contact-form-title" className="sr-only">
              Contact form
            </h2>
            <Card className="p-gutter-lg md:p-gutter-xl">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <InputField
                    id="contact-name"
                    label="Full name"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                    required
                    error={errors.name}
                  />
                  <InputField
                    id="contact-email"
                    label="Email address"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@example.com"
                    required
                    error={errors.email}
                  />
                </div>
                <InputField
                  id="contact-subject"
                  label="Subject"
                  value={form.subject}
                  onChange={update("subject")}
                  placeholder="Booking, corporate rental, feedback…"
                />
                <InputField
                  id="contact-message"
                  label="Message"
                  value={form.message}
                  onChange={update("message")}
                  placeholder="How can we help with your rental?"
                  multiline
                  rows={6}
                  required
                  error={errors.message}
                />
                <div className="flex justify-end pt-gutter-xs">
                  <Button type="submit" variant="accent" size="lg" icon="send" iconPosition="right">
                    Send Enquiry
                  </Button>
                </div>
                <div role="status" aria-live="polite">
                  {status && (
                    <p
                      className={
                        status.tone === "danger"
                          ? "text-body-sm text-danger"
                          : "text-body-sm text-success"
                      }
                    >
                      {status.message}
                    </p>
                  )}
                </div>
              </form>
            </Card>
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <Card variant="elevated" className="p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="w-10 h-10 rounded bg-accent-container text-on-accent-container flex items-center justify-center">
                <Icon name="support_agent" className="text-headline-md" />
              </span>
              <h3 className="font-title text-title-md text-on-surface">Before you write</h3>
              <p className="text-body-sm text-on-surface-variant">
                Many booking questions are already answered in our FAQ — from checking availability to
                the documents required at pickup.
              </p>
              <Link
                to="/faq"
                className="text-label-lg text-accent hover:text-primary inline-flex items-center gap-1"
              >
                Read the FAQ
                <Icon name="arrow_forward" className="text-body-lg" />
              </Link>
            </Card>

            <Card variant="elevated" className="p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center">
                <Icon name="directions_car" className="text-headline-md" />
              </span>
              <h3 className="font-title text-title-md text-on-surface">Ready to book</h3>
              <p className="text-body-sm text-on-surface-variant">
                Browse the published fleet and submit a rental request with your pickup and return
                dates.
              </p>
              <Link
                to="/vehicles"
                className="text-label-lg text-accent hover:text-primary inline-flex items-center gap-1"
              >
                Explore vehicles
                <Icon name="arrow_forward" className="text-body-lg" />
              </Link>
            </Card>
          </aside>
        </Container>
      </section>
    </>
  );
}
