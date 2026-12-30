import { cn } from "../../lib/cn";

/**
 * Labelled form control supporting text/date/time inputs and a multiline
 * variant. Errors are rendered inline and wired to the field via
 * `aria-describedby`.
 * @param {object} props
 * @param {string} [props.error] Validation message shown below the field.
 * @param {boolean} [props.multiline] Renders a textarea instead of an input.
 * @param {number} [props.rows] Row count for the multiline variant.
 */
export default function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  min,
  rows = 5,
  multiline = false,
  name,
  error,
  className,
  inputClassName,
  ...rest
}) {
  const errorId = error ? `${id}-error` : undefined;

  const controlClasses = cn(
    "w-full rounded-sm border bg-surface px-3 py-2.5 text-body-md text-on-surface",
    multiline ? "resize-y" : "tabular-nums",
    "placeholder:text-on-surface-variant focus:outline-none focus:ring-2",
    "transition-colors duration-150 ease-state-change",
    error
      ? "border-danger focus:border-danger focus:ring-danger/20"
      : "border-border focus:border-accent focus:ring-accent/20",
    inputClassName,
  );

  const sharedProps = {
    id,
    name: name ?? id,
    value,
    onChange,
    placeholder,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": errorId,
  };

  return (
    <div className={cn("flex flex-col gap-gutter-xs w-full", className)}>
      <label htmlFor={id} className="text-label-md text-on-surface">
        {label}
        {required && <span className="text-danger ml-0.5">*</span>}
      </label>
      {multiline ? (
        <textarea rows={rows} className={controlClasses} {...sharedProps} {...rest} />
      ) : (
        <input type={type} min={min} className={controlClasses} {...sharedProps} {...rest} />
      )}
      {error && (
        <p id={errorId} className="text-body-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
