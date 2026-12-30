import { cn } from "../../lib/cn";
import { useReveal } from "../../hooks/useReveal";

/**
 * Wraps content in a viewport-triggered entrance reveal.
 * @param {object} props
 * @param {import("react").ElementType} [props.as]
 * @param {number} [props.delay] Stagger delay in milliseconds once visible.
 */
export default function Reveal({ as: Tag = "div", delay = 0, className, children, ...rest }) {
  const [ref, visible] = useReveal();

  return (
    <Tag
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={cn("reveal", className)}
      style={visible && delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
