import { useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import InputField from "../components/ui/InputField";
import Container from "../components/ui/Container";
import { demoCustomer } from "../features/account/data";

const QUICK_LINKS = [
  { label: "View My Bookings", to: "/bookings", icon: "arrow_forward" },
  { label: "Rental & Deposit FAQ", to: "/faq", icon: "arrow_forward" },
];

const NOTIFICATION_PREFS = [
  {
    id: "approval",
    title: "Booking approval & eSewa payment alerts",
    description: "Receive email and SMS updates when a booking is approved for payment.",
  },
  {
    id: "pickup",
    title: "Pickup & return reminders",
    description: "Reminder 24 hours before scheduled vehicle handover.",
  },
];

/** First letters of the customer's name, used for the avatar monogram. */
function initialsOf(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** Read-only identity summary: monogram, account type, licence and home city. */
function IdentityCard() {
  const { name, email, accountType, licenceVerified, city, country } = demoCustomer;

  return (
    <Card className="p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-center gap-gutter-md">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-950 font-title text-title-md text-on-primary">
          {initialsOf(name)}
        </span>
        <div className="flex min-w-0 flex-col gap-gutter-xs">
          <span className="font-title text-title-md text-on-surface">{name}</span>
          <span className="truncate text-body-sm text-on-surface-variant">{email}</span>
        </div>
      </div>

      <dl className="flex flex-col gap-gutter-md border-t border-border pt-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <dt className="text-body-sm text-on-surface-variant">Account Type</dt>
          <dd>
            <Badge tone="neutral">{accountType}</Badge>
          </dd>
        </div>
        <div className="flex items-center justify-between gap-gutter-md">
          <dt className="text-body-sm text-on-surface-variant">Driver&apos;s License</dt>
          <dd className="inline-flex items-center gap-gutter-xs text-label-lg text-success">
            {licenceVerified && <Icon name="verified" className="text-body-md" />}
            {licenceVerified ? "Verified" : "Not verified"}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-gutter-md">
          <dt className="text-body-sm text-on-surface-variant">Primary City</dt>
          <dd className="text-label-lg text-on-surface">
            {city}, {country}
          </dd>
        </div>
      </dl>
    </Card>
  );
}

/** Shortcut list, closed by the sign-out action. */
function QuickLinksCard() {
  return (
    <Card className="flex flex-col">
      <h2 className="p-gutter-lg font-title text-title-md text-on-surface">Quick Links</h2>

      <div className="flex flex-col divide-y divide-border border-t border-border">
        {QUICK_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md text-body-md text-on-surface transition-colors duration-150 ease-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {link.label}
            <Icon name={link.icon} className="text-body-lg text-on-surface-variant" />
          </Link>
        ))}

        <Link
          to="/login"
          className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md text-body-md text-danger transition-colors duration-150 ease-state-change hover:bg-danger-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
        >
          Sign Out
          <Icon name="logout" className="text-body-lg" />
        </Link>
      </div>
    </Card>
  );
}

/**
 * Customer profile. Contact and licence details the pickup hub relies on, plus
 * the notification preferences that decide which booking updates are sent.
 *
 * Edits are held locally and the save is acknowledged with a placeholder, since
 * the DriveNP account service that persists them is not connected in this build.
 */
export default function ProfilePage() {
  const [form, setForm] = useState({
    name: demoCustomer.name,
    phone: demoCustomer.phone,
    email: demoCustomer.email,
    city: demoCustomer.city,
    licenceNumber: demoCustomer.licenceNumber,
    licenceExpiry: demoCustomer.licenceExpiry,
  });
  const [notifications, setNotifications] = useState({ approval: true, pickup: true });
  const [status, setStatus] = useState(null);

  function update(field) {
    return (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setStatus(
      "Changes validated. Persisting your profile is handled by the DriveNP account service, which is not connected in this build.",
    );
  }

  return (
    <Container className="py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
      <header className="flex flex-col gap-gutter-sm border-b border-border pb-gutter-lg">
        <h1 className="font-headline text-headline-xl-mobile text-on-surface md:text-headline-xl">
          Customer Profile
        </h1>
        <p className="max-w-2xl text-body-lg text-on-surface-variant">
          Manage your contact details, driver&apos;s license information, and booking notifications.
        </p>
      </header>

      <div className="grid items-start gap-gutter-lg lg:grid-cols-[340px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-gutter-lg">
          <IdentityCard />
          <QuickLinksCard />
        </aside>

        <div className="flex flex-col gap-gutter-lg">
          <Card className="p-gutter-lg">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
              <section className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-title text-title-md text-on-surface">Personal Information</h2>
                  <p className="text-body-sm text-on-surface-variant">
                    Used on your rental agreements and pickup verification.
                  </p>
                </div>

                <div className="grid gap-gutter-md sm:grid-cols-2">
                  <InputField
                    id="profile-name"
                    label="Full Name"
                    value={form.name}
                    onChange={update("name")}
                    autoComplete="name"
                  />
                  <InputField
                    id="profile-phone"
                    label="Mobile Number"
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    autoComplete="tel"
                  />
                  <InputField
                    id="profile-email"
                    label="Email Address"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    autoComplete="email"
                  />
                  <InputField
                    id="profile-city"
                    label="City"
                    value={form.city}
                    onChange={update("city")}
                    autoComplete="address-level2"
                  />
                </div>
              </section>

              <section className="flex flex-col gap-gutter-md border-t border-border pt-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-title text-title-md text-on-surface">
                    Driver&apos;s License Details
                  </h2>
                  <p className="text-body-sm text-on-surface-variant">
                    Required at vehicle handover. Bring your original physical license at pickup.
                  </p>
                </div>

                <div className="grid gap-gutter-md sm:grid-cols-2">
                  <InputField
                    id="profile-licence"
                    label="License Number"
                    value={form.licenceNumber}
                    onChange={update("licenceNumber")}
                  />
                  <InputField
                    id="profile-licence-expiry"
                    label="Expiry Date"
                    type="date"
                    value={form.licenceExpiry}
                    onChange={update("licenceExpiry")}
                  />
                </div>
              </section>

              <div className="flex flex-col items-end gap-gutter-md border-t border-border pt-gutter-lg">
                <Button type="submit" variant="accent" size="lg">
                  Save Changes
                </Button>

                <div role="status" aria-live="polite" className="w-full">
                  {status && (
                    <p className="text-right text-body-sm text-accent">{status}</p>
                  )}
                </div>
              </div>
            </form>
          </Card>

          <Card className="p-gutter-lg flex flex-col gap-gutter-lg">
            <h2 className="font-title text-title-md text-on-surface">Booking Notifications</h2>

            <div className="flex flex-col divide-y divide-border">
              {NOTIFICATION_PREFS.map((pref, index) => {
                const enabled = notifications[pref.id];
                return (
                  <div
                    key={pref.id}
                    className={
                      index === 0
                        ? "flex items-start justify-between gap-gutter-lg"
                        : "flex items-start justify-between gap-gutter-lg py-gutter-md"
                    }
                  >
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="text-label-lg text-on-surface">{pref.title}</span>
                      <span className="text-body-sm text-on-surface-variant">
                        {pref.description}
                      </span>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={pref.title}
                      onClick={() =>
                        setNotifications((prev) => ({ ...prev, [pref.id]: !prev[pref.id] }))
                      }
                      className="shrink-0 cursor-pointer rounded-full transition-colors duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      <Icon
                        name={enabled ? "check_circle" : "radio_button_unchecked"}
                        className={enabled ? "text-headline-md text-accent" : "text-headline-md text-outline"}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </Container>
  );
}
