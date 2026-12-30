import { Link, Outlet, useParams } from "react-router-dom";
import Icon from "../../components/ui/Icon";

/**
 * Focused shell for the booking flow. The public header, navigation and footer
 * are deliberately omitted so the booking steps are the only thing on screen:
 * a slim bar carries the step title and a back affordance, and a single
 * copyright strip closes the page.
 *
 * The top bar, the step content and the copyright strip all share one centred
 * column so their edges line up on every breakpoint.
 *
 * @param {object} props
 * @param {string} props.title Booking step shown in the centre of the top bar.
 */
export default function BookingLayout({ title }) {
  const { slug } = useParams();
  const backTo = slug ? `/vehicles/${slug}` : "/vehicles";

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <header className="sticky top-0 z-40 bg-surface border-b border-border">
        <div className="mx-auto w-full max-w-2xl px-gutter-md h-16 grid grid-cols-[1fr_auto_1fr] items-center gap-gutter-md">
          <Link
            to={backTo}
            className="justify-self-start inline-flex items-center gap-gutter-xs rounded-sm text-label-lg text-on-surface-variant transition-colors duration-150 ease-state-change hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Icon name="arrow_back" className="text-body-lg" />
            Back
          </Link>

          <h1 className="font-title text-title-md text-on-surface text-center">{title}</h1>

          {/* Balances the back link so the title stays optically centred. */}
          <span aria-hidden="true" />
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-primary-950 text-on-primary">
        <div className="mx-auto w-full max-w-2xl px-gutter-md py-gutter-md text-center text-body-sm text-primary-container">
          © 2026 DriveNP. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
