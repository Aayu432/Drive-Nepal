import { cn } from "../../lib/cn";
import Icon from "../ui/Icon";

/**
 * Floating, always-visible entry point for the DriveNP Assistant. Stays in the
 * bottom-right corner of every public page and never navigates away — it only
 * toggles the chat panel.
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
        "fixed z-50 inline-flex h-[60px] w-[60px] items-center justify-center rounded-full",
        "bg-accent text-on-accent shadow-overlay cursor-pointer",
        "right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] md:right-6 md:bottom-6",
        "transition-[transform,background-color,box-shadow] duration-200 ease-state-change",
        "hover:scale-105 hover:bg-accent-500 focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
      )}
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <Icon
          name="chat_bubble"
          className={cn(
            "absolute text-headline-md transition-all duration-200 ease-state-change",
            open ? "rotate-45 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100",
          )}
        />
        <Icon
          name="close"
          className={cn(
            "absolute text-headline-md transition-all duration-200 ease-state-change",
            open ? "rotate-0 scale-100 opacity-100" : "-rotate-45 scale-75 opacity-0",
          )}
        />
      </span>
    </button>
  );
}
