import { useState } from "react";
import { cn } from "../../lib/cn";
import Icon from "./Icon";

/**
 * Single-open accordion. Panels animate open through a grid-row transition while
 * the chevron rotates — both honouring prefers-reduced-motion.
 * @param {object} props
 * @param {{id?: string, question: string, answer: string}[]} props.items
 * @param {number} [props.defaultOpen] Index of the initially expanded item (-1 for none).
 */
export default function Accordion({ items, defaultOpen = 0, className }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  return (
    <div
      className={cn("bg-surface border border-border rounded-md divide-y divide-border", className)}
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `accordion-trigger-${item.id ?? index}`;
        const panelId = `accordion-panel-${item.id ?? index}`;

        return (
          <div key={item.id ?? index} className="p-gutter-lg">
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="w-full flex items-center justify-between gap-gutter-md text-left rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="font-title text-title-md text-on-surface">{item.question}</span>
                <Icon
                  name="expand_more"
                  className={cn(
                    "text-body-lg text-on-surface-variant shrink-0",
                    "transition-transform duration-150 ease-state-change",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              className="grid transition-[grid-template-rows] duration-200 ease-surface-enter"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="pt-gutter-md text-body-md text-on-surface-variant">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
