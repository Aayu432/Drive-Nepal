import { Link } from "react-router-dom";
import { cn } from "../../lib/cn";
import Icon from "./Icon";

const BASE =
  "inline-flex items-center justify-center gap-gutter-sm font-label rounded cursor-pointer select-none " +
  "transition-colors duration-150 ease-state-change " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

const VARIANTS = {
  primary: "bg-primary text-on-primary hover:bg-primary-950 focus-visible:ring-accent",
  accent: "bg-accent text-on-accent hover:bg-primary-700 focus-visible:ring-accent-container",
  /** Reserved for the eSewa hand-off, which is branded green rather than teal. */
  success: "bg-success text-on-success hover:bg-on-success-container focus-visible:ring-success",
  secondary:
    "bg-surface text-on-surface border border-border hover:bg-surface-container-low focus-visible:ring-accent",
  /** Outlined button for use on dark surfaces (e.g. the mobile header). */
  outline:
    "bg-transparent text-on-primary border border-primary-700 hover:bg-primary-900 focus-visible:ring-accent-container",
  ghost: "bg-transparent text-on-surface hover:bg-surface-container-low focus-visible:ring-accent",
  danger: "bg-danger text-on-danger hover:bg-on-danger-container focus-visible:ring-danger",
};

const SIZES = {
  sm: "px-gutter-md py-2",
  md: "px-gutter-lg py-2.5",
  lg: "px-gutter-lg py-3",
  xl: "px-gutter-xl py-3.5",
};

/**
 * DriveNP button. Renders a router link when `to` (or `href`) is provided, so
 * navigation stays client-side and never reloads the document; otherwise a
 * native button.
 * @param {object} props
 * @param {"primary"|"accent"|"secondary"|"outline"|"ghost"|"danger"} [props.variant]
 * @param {"sm"|"md"|"lg"|"xl"} [props.size]
 * @param {string} [props.icon] Material Symbol name rendered alongside the label.
 * @param {"left"|"right"} [props.iconPosition]
 * @param {string} [props.to] Target route — renders a react-router `Link`.
 * @param {string} [props.href] Alias for `to` — renders a react-router `Link`.
 */
export default function Button({
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "left",
  to,
  href,
  type = "button",
  className,
  children,
  ...rest
}) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);

  const content = (
    <>
      {icon && iconPosition === "left" && <Icon name={icon} className="text-body-lg" />}
      <span className="text-label-lg">{children}</span>
      {icon && iconPosition === "right" && <Icon name={icon} className="text-body-lg" />}
    </>
  );

  if (to || href) {
    return (
      <Link to={to ?? href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
