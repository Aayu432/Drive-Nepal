import { cn } from "../../lib/cn";

const TONES = {
  success: "bg-success-container text-on-success-container",
  warning: "bg-warning-container text-on-warning-container",
  danger: "bg-danger-container text-on-danger-container",
  accent: "bg-accent-container text-on-accent-container",
  neutral: "bg-surface-container text-on-surface",
};

const DOTS = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  accent: "bg-accent",
  neutral: "bg-outline",
};

/**
 * Status badge. Always renders a text label — colour is never the only signal.
 * @param {object} props
 * @param {"success"|"warning"|"danger"|"accent"|"neutral"} [props.tone]
 * @param {boolean} [props.dot] Shows a leading status dot.
 */
export default function Badge({ tone = "neutral", dot = false, className, children, ...rest }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-gutter-xs px-2.5 py-1 rounded-sm text-label-sm",
        TONES[tone],
        className,
      )}
      {...rest}
    >
      {dot && <span className={cn("w-1.5 h-1.5 rounded-full", DOTS[tone])} aria-hidden="true" />}
      {children}
    </span>
  );
}
