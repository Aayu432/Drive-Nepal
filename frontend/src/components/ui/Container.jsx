import { cn } from "../../lib/cn";

/**
 * Centered content container matching the fixed-max-width 12-column grid.
 * @param {object} props
 * @param {"default"|"narrow"} [props.width]
 */
export default function Container({ width = "default", className, children }) {
  return (
    <div
      className={cn(
        "mx-auto px-gutter-md md:px-gutter-xl",
        width === "narrow" ? "max-w-4xl" : "max-w-7xl",
        className,
      )}
    >
      {children}
    </div>
  );
}
