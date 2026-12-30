import { FILTER_GROUPS } from "./filters";

/**
 * Renders the discovery-page filter groups as accessible checkboxes. Used in the
 * desktop sidebar and the mobile filter drawer — `idPrefix` keeps the two
 * instances' input ids unique when both are mounted.
 *
 * @param {object} props
 * @param {Record<string, string[]>} props.selected Ids selected per filter group.
 * @param {(param: string, id: string) => void} props.onToggle
 * @param {string} [props.idPrefix]
 */
export default function VehicleFilterGroups({ selected, onToggle, idPrefix = "filter" }) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      {FILTER_GROUPS.map((group) => (
        <fieldset key={group.param} className="flex flex-col gap-gutter-sm">
          <legend className="text-label-lg text-on-surface">{group.title}</legend>
          <div className="flex flex-col gap-gutter-sm">
            {group.options.map((option) => {
              const id = `${idPrefix}-${group.param}-${option.id}`;
              const checked = selected[group.param]?.includes(option.id) ?? false;
              return (
                <label
                  key={option.id}
                  htmlFor={id}
                  className="inline-flex items-center gap-gutter-sm text-body-sm text-on-surface-variant cursor-pointer"
                >
                  <input
                    id={id}
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggle(group.param, option.id)}
                    className="w-4 h-4 shrink-0 rounded-sm border border-border accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
