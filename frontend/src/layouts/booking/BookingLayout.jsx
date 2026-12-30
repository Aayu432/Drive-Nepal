import { Link, Outlet, useParams } from "react-router-dom";
import Icon from "../../components/ui/Icon";
import { siteConfig } from "../../app/config/site";

const FOOTER_LINKS = [
  { label: "Rental Policy", to: "/rental-policy" },
  { label: "Cancellation Policy", to: "/cancellation-policy" },
  { label: "Support", to: "/contact" },
];

/**
 * Focused shell for the booking flow. The public navigation is deliberately
 * omitted so the booking steps are the only thing on screen: a slim bar carries
 * a back affordance, the brand and the "backend-validated" trust label, and a
 * copyright strip closes the page.
 *
 * The header, the step content and the footer all share one centred, full-width
 * column so their edges line up on every breakpoint.
 */
export default function BookingLayout() {
  const { slug } = useParams();
  const backTo = slug ? `/vehicles/${slug}` : "/vehicles";
  const { brand } = siteConfig;

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <header className="sticky top-0 z-40 bg-surface border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-gutter-md md:px-gutter-xl h-18 flex items-center gap-gutter-md md:gap-gutter-lg">
          <Link
            to={backTo}
            className="inline-flex items-center gap-gutter-xs rounded-sm text-label-lg text-on-surface transition-colors duration-150 ease-state-change hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Icon name="arrow_back" className="text-body-lg" />
            Back to Vehicle
          </Link>

          <span aria-hidden="true" className="h-6 w-px bg-border" />

          <Link
            to="/"
            className="inline-flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <img src={brand.logo} alt="" className="h-8 w-8 rounded-md ring-1 ring-primary-950/10" />
            <span className="font-headline text-headline-md text-primary-950">{brand.name}</span>
          </Link>

          <p className="ml-auto hidden items-center gap-gutter-sm text-body-sm text-on-surface-variant md:inline-flex">
            <Icon name="verified_user" className="text-body-lg text-accent" />
            Backend-validated quote &amp; availability
          </p>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-primary-950 text-on-primary">
        <div className="mx-auto w-full max-w-7xl px-gutter-md md:px-gutter-xl py-gutter-md flex flex-col items-center justify-between gap-gutter-sm text-body-sm text-primary-container sm:flex-row">
          <span>© 2026 DriveNP. All rights reserved.</span>
          <nav aria-label="Booking footer" className="flex items-center gap-gutter-lg">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="transition-colors duration-150 ease-state-change hover:text-on-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
