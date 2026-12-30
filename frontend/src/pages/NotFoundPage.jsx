import { Link } from "react-router-dom";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/vehicles", label: "Vehicles" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

/** 404 route. Rendered for any URL that does not match a defined page. */
export default function NotFoundPage() {
  return (
    <section className="py-section-lg">
      <Container width="narrow">
        <div className="bg-surface border border-border rounded-md p-section-sm text-center flex flex-col items-center gap-gutter-md">
          <span className="w-12 h-12 rounded bg-surface-container text-on-surface-variant flex items-center justify-center">
            <Icon name="explore_off" className="text-headline-lg" />
          </span>
          <p className="font-price text-price-lg text-accent tabular-nums">404</p>
          <h1 className="font-headline text-headline-xl-mobile md:text-headline-lg text-on-surface">
            This page could not be found
          </h1>
          <p className="text-body-md text-on-surface-variant max-w-md">
            The page you requested does not exist or may have moved. Try one of these instead.
          </p>
          <Button to="/" icon="arrow_back">
            Back to Home
          </Button>
          <ul className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm text-body-sm">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-accent hover:text-primary underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
