import { Link, Outlet } from "react-router-dom";
import Icon from "../../components/ui/Icon";

/**
 * Focused, narrow shell for the booking status / payment hand-off. Mirrors the
 * booking flow chrome but drops the brand lockup for a single back affordance
 * and the screen title, so the payment step reads as one continuous task.
 */
export default function BookingStatusLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <header className="sticky top-0 z-40 bg-surface border-b border-border">
        <div className="mx-auto w-full max-w-xl px-gutter-md h-16 grid grid-cols-[1fr_auto_1fr] items-center gap-gutter-md">
          <Link
            to="/vehicles"
            className="justify-self-start inline-flex items-center gap-gutter-xs rounded-sm text-label-lg text-on-surface transition-colors duration-150 ease-state-change hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Icon name="arrow_back" className="text-body-lg" />
            Vehicles
          </Link>

          <h1 className="font-title text-title-md text-on-surface text-center">Booking Status</h1>

          {/* Balances the back link so the title stays optically centred. */}
          <span aria-hidden="true" />
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-primary-950 text-on-primary">
        <div className="mx-auto w-full max-w-xl px-gutter-md py-gutter-md text-center text-body-sm text-primary-container">
          © 2026 DriveNP. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
