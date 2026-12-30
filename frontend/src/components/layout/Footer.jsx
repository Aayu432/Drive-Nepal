import { Link } from "react-router-dom";
import { siteConfig } from "../../app/config/site";

function FooterList({ title, links }) {
  return (
    <div className="flex flex-col gap-gutter-sm lg:col-span-2">
      <h3 className="text-label-lg text-on-primary">{title}</h3>
      <ul className="flex flex-col gap-gutter-xs text-body-sm text-primary-container">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="hover:text-on-primary transition-colors duration-150">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { brand, footer } = siteConfig;

  return (
    <footer className="bg-primary-950 text-on-primary border-t border-primary-900">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section-sm grid grid-cols-2 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm col-span-2 lg:col-span-4">
          <Link
            to="/"
            className="group inline-flex items-center gap-gutter-sm rounded-sm w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-container"
          >
            <img
              src={brand.logo}
              alt=""
              className="h-8 w-8 rounded-md ring-1 ring-white/20 transition-transform duration-300 ease-hero-reveal group-hover:-rotate-6 group-hover:scale-110"
            />
            <span className="font-headline text-headline-md text-on-primary transition-colors duration-300 ease-hero-reveal group-hover:text-accent">
              {brand.name}
            </span>
          </Link>
          <p className="text-body-sm text-primary-container max-w-xs">{brand.description}</p>
        </div>

        <FooterList title="Navigation" links={footer.navigation} />

        <div className="flex flex-col gap-gutter-sm lg:col-span-3">
          <h3 className="text-label-lg text-on-primary">Policies</h3>
          <ul className="flex flex-col gap-gutter-xs text-body-sm text-primary-container">
            {footer.policies.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-on-primary transition-colors duration-150">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm col-span-2 lg:col-span-3">
          <h3 className="text-label-lg text-on-primary">Support</h3>
          <p className="text-body-sm text-primary-container">
            Questions about a booking? Reach our team through the{" "}
            <Link to="/contact" className="underline hover:text-on-primary">
              Contact page
            </Link>{" "}
            or browse the{" "}
            <Link to="/faq" className="underline hover:text-on-primary">
              FAQ
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="border-t border-primary-900">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-xs text-body-sm text-primary-container">
          <span>© 2026 DriveNP. All rights reserved.</span>
          <span>Nepal</span>
        </div>
      </div>
    </footer>
  );
}
