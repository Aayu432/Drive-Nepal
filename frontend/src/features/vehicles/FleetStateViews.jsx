import Icon from "../../components/ui/Icon";
import Button from "../../components/ui/Button";
import { cn } from "../../lib/cn";
import { fleetStates } from "./data";

/**
 * Shared "fleet API state" views. Used by both the homepage preview grid and the
 * vehicle discovery page so the loading / empty / error treatments stay identical.
 */

/** Toggle control that previews the fleet API states. */
export function FleetStatePreview({ state, onChange, className }) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-gutter-sm", className)}
      role="group"
      aria-label="Fleet API state preview"
    >
      {fleetStates.map((option) => {
        const active = option.id === state;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={cn(
              "px-3 py-1.5 rounded-sm text-label-sm cursor-pointer transition-colors duration-150 ease-state-change",
              active
                ? "bg-primary text-on-primary"
                : "bg-surface border border-border text-on-surface-variant hover:text-on-surface",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function VehicleSkeleton() {
  return (
    <div className="bg-surface border border-border rounded-md overflow-hidden p-gutter-lg flex flex-col gap-gutter-md">
      <div className="w-full aspect-[16/10] bg-surface-container rounded-sm" />
      <div className="h-5 w-2/3 bg-surface-container rounded-sm" />
      <div className="h-4 w-1/2 bg-surface-container rounded-sm" />
      <div className="h-10 w-full bg-surface-container rounded-sm mt-gutter-sm" />
    </div>
  );
}

/** Skeleton grid shown while availability is being fetched. */
export function FleetSkeletonGrid({ count = 3, className }) {
  return (
    <div
      className={cn("grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg", className)}
      aria-busy="true"
      aria-label="Loading vehicles"
    >
      {Array.from({ length: count }, (_, index) => (
        <VehicleSkeleton key={index} />
      ))}
    </div>
  );
}

export function FleetEmptyState({
  title = "No vehicles available for these dates",
  message = "Try adjusting your pickup or return dates to check availability across the DriveNP fleet.",
  children,
}) {
  return (
    <div className="bg-surface border border-border rounded-md p-section-sm text-center flex flex-col items-center gap-gutter-md">
      <Icon name="directions_car" className="text-headline-xl text-on-surface-variant" />
      <h3 className="font-headline text-headline-md text-on-surface">{title}</h3>
      <p className="text-body-md text-on-surface-variant max-w-md">{message}</p>
      {children}
    </div>
  );
}

export function FleetErrorState({ onRetry }) {
  return (
    <div
      role="alert"
      className="bg-danger-container border border-danger rounded-md p-gutter-lg md:p-gutter-xl flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg"
    >
      <div className="flex items-start gap-gutter-md">
        <Icon name="error" className="text-headline-md text-danger" />
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-title text-title-md text-on-danger-container">
            Unable to load published vehicles
          </h3>
          <p className="text-body-sm text-on-danger-container">
            We could not reach the DriveNP availability service. Please retry in a moment.
          </p>
        </div>
      </div>
      <Button variant="danger" onClick={onRetry} className="shrink-0">
        Retry
      </Button>
    </div>
  );
}
