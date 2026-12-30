import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Container from "../components/ui/Container";
import Breadcrumb from "../components/ui/Breadcrumb";
import Icon from "../components/ui/Icon";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import VehicleCard from "../features/vehicles/VehicleCard";
import VehicleSearchForm from "../features/vehicles/VehicleSearchForm";
import VehicleFilterGroups from "../features/vehicles/VehicleFilterGroups";
import {
  FleetEmptyState,
  FleetErrorState,
  FleetSkeletonGrid,
  FleetStatePreview,
} from "../features/vehicles/FleetStateViews";
import { vehicles } from "../features/vehicles/data";
import {
  SORT_OPTIONS,
  filterVehicles,
  readFilters,
  sortVehicles,
  writeFilters,
} from "../features/vehicles/filters";
import { cn } from "../lib/cn";

const PAGE_SIZE = 6;

/**
 * Vehicle discovery page. Search, filters, sort and pagination are all held in
 * the URL query string, so a view can be shared or revisited and every change is
 * a client-side update rather than a document reload.
 *
 * Desktop: heading + search summary + filter sidebar + results + sort + count +
 * pagination. Mobile: search + filter button (drawer) + sort + list.
 */
export default function VehiclesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [fleetState, setFleetState] = useState("ready");

  const selected = useMemo(() => readFilters(searchParams), [searchParams]);
  const sortId = searchParams.get("sort") ?? "recommended";

  const pickupLocation = searchParams.get("location");
  const pickupDate = searchParams.get("pickup");
  const returnDate = searchParams.get("return");
  const invalidRange = Boolean(pickupDate && returnDate && returnDate < pickupDate);

  const results = useMemo(
    () => sortVehicles(filterVehicles(vehicles, selected), sortId),
    [selected, sortId],
  );

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const pageParam = Number(searchParams.get("page"));
  const currentPage = Number.isFinite(pageParam) && pageParam > 0 ? Math.min(pageParam, totalPages) : 1;
  const pageItems = results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const activeFilterCount = selected
    ? Object.values(selected).reduce((count, ids) => count + ids.length, 0)
    : 0;
  const hasActiveFilters = activeFilterCount > 0;

  // Escape closes the mobile drawer and the page scroll is locked while it is open.
  useEffect(() => {
    if (!drawerOpen) return;
    function onKeyDown(event) {
      if (event.key === "Escape") setDrawerOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  function commit(next) {
    next.delete("page");
    setSearchParams(next);
  }

  function toggleFilter(param, id) {
    const current = readFilters(searchParams);
    const list = current[param] ?? [];
    const nextList = list.includes(id) ? list.filter((value) => value !== id) : [...list, id];
    commit(writeFilters(searchParams, { ...current, [param]: nextList }));
  }

  function resetFilters() {
    commit(writeFilters(searchParams, {}));
  }

  function changeSort(id) {
    const next = new URLSearchParams(searchParams);
    if (id === "recommended") next.delete("sort");
    else next.set("sort", id);
    commit(next);
  }

  function goToPage(page) {
    const next = new URLSearchParams(searchParams);
    if (page <= 1) next.delete("page");
    else next.set("page", String(page));
    setSearchParams(next);
  }

  return (
    <section className="py-section-sm md:py-section-lg">
      <Container>
        <Breadcrumb
          className="mb-gutter-md"
          items={[{ label: "Home", to: "/" }, { label: "Vehicles" }]}
        />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-gutter-md">
          <header className="flex flex-col gap-gutter-sm max-w-3xl">
            <h1 className="font-headline text-headline-xl-mobile text-on-surface md:text-headline-xl">
              Available Vehicles
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              Search real-time DriveNP fleet availability and compare rental options for your dates.
            </p>
          </header>
          <FleetStatePreview
            state={fleetState}
            onChange={setFleetState}
            className="lg:pb-1 lg:justify-end"
          />
        </div>

        <div className="mt-gutter-lg bg-surface border border-border rounded-md p-gutter-md md:p-gutter-lg">
          <VehicleSearchForm
            idPrefix="fleet-search"
            submitLabel="Update Search"
            defaultValues={{
              location: pickupLocation,
              pickupDate,
              pickupTime: searchParams.get("pickupTime"),
              returnDate,
              returnTime: searchParams.get("returnTime"),
            }}
          />
        </div>

        {invalidRange && (
          <div
            role="status"
            className="mt-gutter-md flex items-start gap-gutter-sm bg-warning-container text-on-warning-container border border-warning/30 rounded-md px-gutter-lg py-gutter-md text-body-sm"
          >
            <Icon name="error" className="text-body-lg" />
            <span>
              Your return date is before the pickup date. Update the search above or adjust the dates
              to see accurate availability.
            </span>
          </div>
        )}

        <div className="mt-gutter-lg grid grid-cols-1 lg:grid-cols-[16rem_1fr] gap-gutter-lg xl:gap-gutter-xl items-start">
          <aside className="hidden lg:block lg:sticky lg:top-24 bg-surface border border-border rounded-md p-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-sm mb-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface">Filters</h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-label-md text-accent rounded-sm transition-colors duration-150 ease-state-change hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Reset all
              </button>
            </div>
            <VehicleFilterGroups
              idPrefix="sidebar"
              selected={selected}
              onToggle={toggleFilter}
            />
          </aside>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="lg:hidden inline-flex items-center gap-gutter-sm rounded-sm border border-border bg-surface px-4 py-2 text-label-md text-on-surface transition-colors duration-150 ease-state-change hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Icon name="tune" className="text-body-lg" />
                  Filters
                </button>
                <p role="status" className="text-body-md text-on-surface">
                  {results.length} {results.length === 1 ? "vehicle" : "vehicles"} available
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-gutter-xs rounded-sm border border-border bg-surface px-3 py-1.5 text-label-md text-on-surface-variant cursor-pointer transition-colors duration-150 ease-state-change hover:border-accent hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Icon name="close" className="text-body-md" />
                    Clear {activeFilterCount} {activeFilterCount === 1 ? "filter" : "filters"}
                  </button>
                )}
              </div>

              <label className="inline-flex items-center gap-gutter-sm text-body-sm text-on-surface-variant">
                Sort by
                <select
                  value={sortId}
                  onChange={(event) => changeSort(event.target.value)}
                  className="rounded-sm border border-border bg-surface px-3 py-2 text-label-md text-on-surface cursor-pointer transition-colors duration-150 ease-state-change focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {fleetState === "loading" && (
              <FleetSkeletonGrid count={4} className="mt-gutter-lg lg:grid-cols-2" />
            )}

            {fleetState === "error" && (
              <div className="mt-gutter-lg">
                <FleetErrorState onRetry={() => setFleetState("ready")} />
              </div>
            )}

            {fleetState === "empty" && (
              <div className="mt-gutter-lg">
                <FleetEmptyState>
                  <Button variant="secondary" onClick={() => setFleetState("ready")}>
                    Show Published Fleet
                  </Button>
                </FleetEmptyState>
              </div>
            )}

            {fleetState === "ready" && (
              <>
                {pageItems.length > 0 ? (
                  <div className="mt-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-stretch">
                    {pageItems.map((vehicle, index) => (
                      <Reveal key={vehicle.id} delay={index * 70} className="h-full">
                        <VehicleCard vehicle={vehicle} />
                      </Reveal>
                    ))}
                  </div>
                ) : (
                  <div className="mt-gutter-lg bg-surface border border-border rounded-md p-section-sm text-center flex flex-col items-center gap-gutter-md">
                    <Icon name="directions_car" className="text-headline-xl text-on-surface-variant" />
                    <h3 className="font-headline text-headline-md text-on-surface">
                      No vehicles match these filters
                    </h3>
                    <p className="text-body-md text-on-surface-variant max-w-md">
                      Try removing a filter or adjusting your dates to view the full DriveNP fleet.
                    </p>
                    {hasActiveFilters && (
                      <Button variant="secondary" onClick={resetFilters}>
                        Show All Vehicles
                      </Button>
                    )}
                  </div>
                )}

                <div className="mt-gutter-lg flex items-center justify-between gap-gutter-md text-body-sm text-on-surface-variant">
                  <span>
                    Showing page {currentPage} of {totalPages}
                  </span>
                  <div className="flex items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage <= 1}
                      className={cn(
                        "inline-flex items-center gap-gutter-xs rounded-sm border border-border px-3 py-1.5 text-label-md transition-colors duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        currentPage <= 1
                          ? "opacity-40 cursor-not-allowed"
                          : "cursor-pointer hover:border-accent hover:text-on-surface",
                      )}
                    >
                      <Icon name="chevron_left" className="text-body-md" />
                      Previous
                    </button>
                    <span
                      aria-current="page"
                      className="inline-flex items-center justify-center min-w-9 h-9 rounded-sm bg-primary text-on-primary text-label-md tabular-nums"
                    >
                      {currentPage}
                    </span>
                    <button
                      type="button"
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage >= totalPages}
                      className={cn(
                        "inline-flex items-center gap-gutter-xs rounded-sm border border-border px-3 py-1.5 text-label-md transition-colors duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        currentPage >= totalPages
                          ? "opacity-40 cursor-not-allowed"
                          : "cursor-pointer hover:border-accent hover:text-on-surface",
                      )}
                    >
                      Next
                      <Icon name="chevron_right" className="text-body-md" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </Container>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-primary-950/50 cursor-default"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter vehicles"
            className="absolute inset-y-0 left-0 w-[86%] max-w-sm bg-surface shadow-overlay flex flex-col"
          >
            <header className="flex items-center justify-between gap-gutter-sm p-gutter-md border-b border-border">
              <h2 className="font-headline text-headline-md text-on-surface">Filters</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
                className="inline-flex items-center justify-center w-10 h-10 rounded text-on-surface-variant hover:bg-surface-container-low cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Icon name="close" className="text-headline-md" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-gutter-md">
              <VehicleFilterGroups
                idPrefix="drawer"
                selected={selected}
                onToggle={toggleFilter}
              />
            </div>

            <footer className="flex items-center gap-gutter-md p-gutter-md border-t border-border">
              <button
                type="button"
                onClick={resetFilters}
                className="text-label-md text-accent hover:text-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-2 py-2"
              >
                Reset all
              </button>
              <Button onClick={() => setDrawerOpen(false)} className="flex-1">
                Show {results.length} {results.length === 1 ? "vehicle" : "vehicles"}
              </Button>
            </footer>
          </div>
        </div>
      )}
    </section>
  );
}
