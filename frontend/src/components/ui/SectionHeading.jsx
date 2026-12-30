import { cn } from "../../lib/cn";

/**
 * Shared section heading: an h2 with an optional supporting paragraph.
 * @param {object} props
 * @param {"left"|"center"} [props.align]
 */
export default function SectionHeading({ title, description, align = "left", titleId, className }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-gutter-xs",
        align === "center" ? "items-center text-center mx-auto max-w-2xl" : "items-start",
        className,
      )}
    >
      <h2
        id={titleId}
        className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface text-balance"
      >
        {title}
      </h2>
      {description && (
        <p className="text-body-lg text-on-surface-variant text-pretty">{description}</p>
      )}
    </div>
  );
}
