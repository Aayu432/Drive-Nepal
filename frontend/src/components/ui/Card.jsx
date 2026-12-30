import { cn } from "../../lib/cn";

const VARIANTS = {
  /** Plain bordered surface container. */
  surface: "bg-surface border border-border rounded-md",
  /** Supporting information tile used across "why choose" style grids. */
  elevated: "bg-background border border-border rounded-md p-gutter-lg flex flex-col gap-gutter-sm h-full",
  /** Clickable tile that highlights its border on hover. */
  interactive:
    "group bg-background border border-border rounded-md overflow-hidden flex flex-col " +
    "transition-colors duration-150 ease-state-change hover:border-accent " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
};

/**
 * @param {object} props
 * @param {"surface"|"elevated"|"interactive"} [props.variant]
 * @param {import("react").ElementType} [props.as] Element/component to render.
 */
export default function Card({ variant = "surface", as: Tag = "div", className, children, ...rest }) {
  return (
    <Tag className={cn(VARIANTS[variant], className)} {...rest}>
      {children}
    </Tag>
  );
}
