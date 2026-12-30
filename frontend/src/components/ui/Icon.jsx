import { cn } from "../../lib/cn";

/**
 * Renders a Material Symbols icon glyph.
 * Size and colour are controlled by passing explicit utility classes
 * (kept literal at call sites so Tailwind can statically detect them).
 */
export default function Icon({ name, className, ...rest }) {
  return (
    <span className={cn("material-symbols-outlined", className)} aria-hidden="true" {...rest}>
      {name}
    </span>
  );
}
