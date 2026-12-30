import { useState } from "react";
import { cn } from "../../lib/cn";
import Icon from "../ui/Icon";
import Button from "../ui/Button";
import { siteConfig } from "../../app/config/site";

function NavLink({ item, active, onNavigate, className }) {
  const isActive = item.href === active;

  return (
    <a
      href={item.href}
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
    </a>
  );
}

/**
 * Sticky site header. Collapses into a disclosure panel below the `lg` breakpoint.
 * @param {object} props
 * @param {string} [props.activeHref] Marks the current page in the navigation.
 */
export default function Header({ activeHref = "/" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { brand, navigation } = siteConfig;

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-18 flex items-center justify-between gap-gutter-lg">
        <a
          href="/"
          className="inline-flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="w-8 h-8 rounded bg-primary-950 text-on-primary flex items-center justify-center">
            <Icon name="directions_car" className="text-title-md" />
          </span>
          <span className="font-headline text-headline-md text-primary-950 tracking-tight">
            {brand.name}
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {navigation.map((item) => (
            <NavLink key={item.href} item={item} active={activeHref} className="py-1" />
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-gutter-md">
          <a
            href="/login"
            className="text-label-lg text-on-surface hover:text-primary px-3 py-2 rounded transition-colors duration-150 ease-state-change"
          >
            Login
          </a>
          <Button href="/vehicles">Find a Vehicle</Button>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded text-on-surface hover:bg-surface-container-low cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Icon name={menuOpen ? "close" : "menu"} className="text-headline-md" />
        </button>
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
            <NavLink key={item.href} item={item} active={activeHref} onNavigate={() => setMenuOpen(false)} />
          ))}
          <div className="flex flex-col gap-gutter-sm pt-gutter-md mt-gutter-xs border-t border-border">
            <a
              href="/login"
              className="text-label-lg text-on-surface hover:text-primary py-2"
            >
              Login
            </a>
            <Button href="/vehicles" className="w-full">
              Find a Vehicle
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
