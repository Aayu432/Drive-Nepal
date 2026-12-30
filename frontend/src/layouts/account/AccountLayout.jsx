import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { cn } from "../../lib/cn";
import Icon from "../../components/ui/Icon";
import Button from "../../components/ui/Button";
import { siteConfig } from "../../app/config/site";
import { demoCustomer } from "../../features/account/data";

const ACCOUNT_NAV = [
  { label: "Home", to: "/" },
  { label: "Vehicles", to: "/vehicles" },
  { label: "My Bookings", to: "/bookings" },
  { label: "Profile", to: "/profile" },
];

const FOOTER_LINKS = [
  { label: "FAQ", to: "/faq" },
  { label: "Policies", to: "/rental-policy" },
  { label: "Contact Us", to: "/contact" },
];

/**
 * Account navigation entry. Active state comes from the current URL so it stays
 * correct after client-side navigation.
 */
function AccountNavLink({ item, onNavigate }) {
  const { pathname } = useLocation();
  const isActive = pathname === item.to;

  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "text-label-lg transition-colors duration-150 ease-state-change",
        isActive
          ? "text-primary border-b-2 border-accent"
          : "text-on-surface-variant hover:text-primary",
      )}
    >
      {item.label}
    </Link>
  );
}

/** Signed-in customer identity, shown in place of the public Login link. */
function UserChip() {
  return (
    <span className="inline-flex items-center gap-gutter-sm rounded-full bg-surface-container px-3 py-2 text-label-lg text-on-surface">
      <Icon name="person" className="text-body-lg" />
      {demoCustomer.name}
    </span>
  );
}

/**
 * Shell for the signed-in customer area. Reuses the public header geometry but
 * swaps the marketing navigation for the account links and the Login action for
 * the customer chip, so the reservations list reads as an authenticated page.
 */
export default function AccountLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { brand } = siteConfig;

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <header className="sticky top-0 z-40 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-18 flex items-center justify-between gap-gutter-lg">
          <Link
            to="/"
            className="inline-flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <img src={brand.logo} alt="" className="h-9 w-9 rounded-md ring-1 ring-primary-950/10" />
            <span className="font-headline text-headline-md text-primary-950">{brand.name}</span>
          </Link>

          <nav aria-label="Account navigation" className="hidden lg:flex items-center gap-gutter-lg">
            {ACCOUNT_NAV.map((item) => (
              <AccountNavLink key={item.to} item={item} />
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-gutter-md">
            <UserChip />
            <Button to="/vehicles">Find a Vehicle</Button>
          </div>

          <div className="flex items-center gap-gutter-sm lg:hidden">
            <Button to="/vehicles" variant="secondary" size="sm">
              Find a Vehicle
            </Button>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="account-navigation"
              aria-label={menuOpen ? "Close account menu" : "Open account menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex items-center justify-center w-10 h-10 rounded text-on-surface hover:bg-surface-container-low cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Icon name={menuOpen ? "close" : "menu"} className="text-headline-md" />
            </button>
          </div>
        </div>

        <div
          id="account-navigation"
          hidden={!menuOpen}
          className="lg:hidden border-t border-border bg-surface"
        >
          <nav
            aria-label="Account navigation"
            className="max-w-7xl mx-auto px-gutter-md py-gutter-md flex flex-col gap-gutter-md"
          >
            {ACCOUNT_NAV.map((item) => (
              <AccountNavLink key={item.to} item={item} onNavigate={() => setMenuOpen(false)} />
            ))}
            <div className="pt-gutter-md mt-gutter-xs border-t border-border">
              <UserChip />
            </div>
          </nav>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-primary-950 text-on-primary">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex flex-col items-center justify-between gap-gutter-sm text-body-sm text-primary-container sm:flex-row">
          <span>© 2026 DriveNP. All rights reserved.</span>
          <nav aria-label="Account footer" className="flex items-center gap-gutter-lg">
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
