import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/cn";
import Icon from "../ui/Icon";
import Button from "../ui/Button";
import { siteConfig } from "../../app/config/site";

/**
 * Navigation entry rendered as a router link. Active state is derived from the
 * current URL so it stays correct after client-side navigation — a path with a
 * hash only matches when that hash is the current one.
 */
function NavLink({ item, onNavigate, className }) {
  const { pathname, hash } = useLocation();
  const [targetPath, targetHash] = item.to.split("#");
  const path = targetPath || "/";

  const isActive = targetHash
    ? pathname === path && hash === `#${targetHash}`
    : pathname === path && hash === "";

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
        className,
      )}
    >
      {item.label}
    </Link>
  );
}

/**
 * Sticky site header. Collapses into a disclosure panel below the `lg` breakpoint.
 * Rendered once by `PublicLayout` so it never remounts during navigation.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { brand, navigation } = siteConfig;

  return (
    <header className="sticky top-0 z-40 bg-primary-950 lg:bg-surface border-b border-primary-900 lg:border-border">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-18 flex items-center justify-between gap-gutter-lg">
        <Link
          to="/"
          className="group inline-flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="logo-float relative inline-flex h-9 w-9 shrink-0 items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-md bg-accent/0 blur-md transition-all duration-300 ease-hero-reveal group-hover:scale-125 group-hover:bg-accent/45"
            />
            <img
              src={brand.logo}
              alt=""
              className="relative h-9 w-9 rounded-md ring-1 ring-white/20 shadow-sm transition-transform duration-300 ease-hero-reveal group-hover:-rotate-6 group-hover:scale-110 lg:ring-primary-950/10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-md"
            >
              <span className="absolute inset-y-0 -left-3/4 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 ease-hero-reveal group-hover:left-[130%] group-hover:opacity-100" />
            </span>
          </span>
          <span className="font-headline text-headline-md text-on-primary tracking-tight transition-colors duration-300 ease-hero-reveal group-hover:text-accent lg:text-primary-950">
            {brand.name}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {navigation.map((item) => (
            <NavLink key={item.to} item={item} className="py-1" />
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-gutter-md">
          <Link
            to="/login"
            className="text-label-lg text-on-surface hover:text-primary px-3 py-2 rounded transition-colors duration-150 ease-state-change"
          >
            Login
          </Link>
          <Button to="/vehicles">Find a Vehicle</Button>
        </div>

        <div className="flex items-center gap-gutter-sm lg:hidden">
          <Button to="/vehicles" variant="outline" size="sm">
            Find a Vehicle
          </Button>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex items-center justify-center w-10 h-10 rounded text-on-primary hover:bg-primary-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Icon name={menuOpen ? "close" : "menu"} className="text-headline-md" />
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!menuOpen}
        className="lg:hidden border-t border-border bg-surface"
      >
        <nav
          aria-label="Mobile navigation"
          className="max-w-7xl mx-auto px-gutter-md py-gutter-md flex flex-col gap-gutter-md"
        >
          {navigation.map((item) => (
            <NavLink key={item.to} item={item} onNavigate={() => setMenuOpen(false)} />
          ))}
          <div className="flex flex-col gap-gutter-sm pt-gutter-md mt-gutter-xs border-t border-border">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="text-label-lg text-on-surface hover:text-primary py-2"
            >
              Login
            </Link>
            <Button to="/vehicles" className="w-full" onClick={() => setMenuOpen(false)}>
              Find a Vehicle
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
