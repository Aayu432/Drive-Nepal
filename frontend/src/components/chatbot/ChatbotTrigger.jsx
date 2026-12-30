import { cn } from "../../lib/cn";
import Icon from "../ui/Icon";
import { assistant } from "../../features/chatbot/data";

/**
 * Floating, always-visible entry point for the DriveNP Assistant. Stays in the
 * bottom-right corner of every public page and never navigates away — it only
 * toggles the chat panel.
 *
 * The launcher shows the assistant's illustrated portrait inside a teal ring, so
 * the entry point reads as "talk to the assistant" rather than a generic bubble.
 * The portrait is decorative; the accessible name states the action.
 * @param {object} props
 * @param {boolean} props.open
 * @param {() => void} props.onToggle
 * @param {string} props.panelId id of the panel this button controls.
 * @param {import("react").Ref<HTMLButtonElement>} [props.triggerRef]
 */
export default function ChatbotTrigger({ open, onToggle, panelId, triggerRef }) {
  return (
    <button
      ref={triggerRef}
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={panelId}
      aria-label={open ? "Close DriveNP Assistant" : "Open DriveNP Assistant"}
      className={cn(
        "group fixed z-50 inline-flex h-14 w-14 items-center justify-center overflow-hidden sm:h-16 sm:w-16",
        "rounded-full bg-primary-950 ring-2 ring-accent shadow-overlay cursor-pointer",
        "right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] md:right-6 md:bottom-6",
        "transition-[transform,box-shadow] duration-200 ease-state-change",
        "hover:scale-105 hover:ring-accent-500 focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
      )}
    >
      <img
        src={assistant.avatar}
        alt=""
        aria-hidden="true"
        className={cn(
          "absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 ease-state-change",
          // Zoomed past ~1.4x so the portrait's own backdrop fills the whole
          // circular mask — its flat corners never show inside the ring.
          open ? "scale-[1.55]" : "scale-[1.45] group-hover:scale-[1.52]",
        )}
      />

      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 flex items-center justify-center bg-accent transition-opacity duration-200 ease-state-change",
          open ? "opacity-100" : "opacity-0",
        )}
      >
        <Icon
          name="close"
          className={cn(
            "text-headline-md text-on-accent transition-transform duration-200 ease-state-change",
            open ? "rotate-0 scale-100" : "-rotate-45 scale-75",
          )}
        />
      </span>
    </button>
  );
}
