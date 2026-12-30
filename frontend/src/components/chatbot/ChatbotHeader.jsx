import Icon from "../ui/Icon";
import { assistant } from "../../features/chatbot/data";
import { siteConfig } from "../../app/config/site";

/**
 * Assistant identity bar: brand monogram, name, availability and the supporting
 * line. Availability is stated as assistant availability only — the widget does
 * not claim a human agent is online.
 * @param {object} props
 * @param {string} props.titleId
 * @param {boolean} props.canReset
 * @param {() => void} props.onReset
 * @param {() => void} props.onClose
 */
export default function ChatbotHeader({ titleId, canReset, onReset, onClose }) {
  return (
    <header className="flex items-start gap-gutter-sm bg-primary-950 px-gutter-md pt-[calc(1rem+env(safe-area-inset-top))] pb-gutter-md text-on-primary sm:pt-gutter-md">
      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/10 ring-1 ring-white/20">
        <img src={siteConfig.brand.logo} alt="" className="h-7 w-7 rounded" />
      </span>

      <div className="min-w-0 flex-1">
        <h2 id={titleId} className="truncate font-headline text-title-md text-on-primary">
          {assistant.name}
        </h2>
        <p className="mt-0.5 flex items-center gap-1.5 text-label-sm text-primary-container">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
          {assistant.status} · {assistant.availability}
        </p>
        <p className="mt-1 text-label-sm text-primary-container/75">{assistant.supporting}</p>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        {canReset && (
          <button
            type="button"
            onClick={onReset}
            aria-label="Start a new conversation"
            className="inline-flex h-9 w-9 items-center justify-center rounded text-on-primary transition-colors duration-150 ease-state-change hover:bg-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-container"
          >
            <Icon name="restart_alt" className="text-body-lg" />
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close DriveNP Assistant"
          className="inline-flex h-9 w-9 items-center justify-center rounded text-on-primary transition-colors duration-150 ease-state-change hover:bg-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-container"
        >
          <Icon name="close" className="text-body-lg" />
        </button>
      </div>
    </header>
  );
}
