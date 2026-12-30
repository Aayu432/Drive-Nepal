import { cn } from "../../lib/cn";
import Icon from "../ui/Icon";
import Button from "../ui/Button";
import ChatbotHeader from "./ChatbotHeader";
import ChatMessageList from "./ChatMessageList";
import SuggestedQuestions from "./SuggestedQuestions";
import ChatInput from "./ChatInput";
import { DEVELOPMENT_NOTICE, FALLBACK_REPLIES } from "../../features/chatbot/data";

/**
 * The chat panel. Desktop: a 400px floating card pinned bottom-right. Mobile: a
 * near-full-screen sheet that respects safe-area insets and keeps the composer
 * above the keyboard.
 *
 * It stays mounted and animates between the open and closed states so both the
 * opening and the closing motion are transitional — no timers. When closed it is
 * `visibility: hidden`, which also removes its controls from the tab order.
 * @param {object} props
 */
export default function ChatbotPanel({
  open,
  panelId,
  titleId,
  messages,
  busy,
  suggestions,
  offline,
  showDevelopmentNotice,
  reset,
  onSuggestion,
  onSend,
  onRetry,
  onClose,
  inputRef,
}) {
  const composerDisabled = offline;

  return (
    <div
      id={panelId}
      role="dialog"
      aria-labelledby={titleId}
      className={cn(
        "fixed inset-0 z-50 flex flex-col overflow-hidden bg-surface",
        "sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[600px] sm:max-h-[calc(100vh-110px)] sm:w-[400px]",
        "sm:rounded-xl sm:border sm:border-border sm:shadow-overlay",
        "transition-[opacity,transform,visibility] duration-200 ease-state-change",
        open
          ? "visible translate-y-0 scale-100 opacity-100"
          : "pointer-events-none invisible translate-y-3 scale-95 opacity-0",
      )}
    >
      <ChatbotHeader
        titleId={titleId}
        canReset={reset.canReset}
        onReset={reset.onRequest}
        onClose={onClose}
      />

      {showDevelopmentNotice && (
        <p className="bg-warning-container px-gutter-md py-1.5 text-label-sm text-on-warning-container">
          {DEVELOPMENT_NOTICE}
        </p>
      )}

      {reset.confirming && (
        <div className="flex flex-col gap-gutter-sm border-b border-border bg-surface-container-low px-gutter-md py-gutter-md">
          <p className="text-body-sm text-on-surface">
            Start a new conversation? Your current messages will be cleared.
          </p>
          <div className="flex flex-wrap gap-gutter-sm">
            <Button size="sm" variant="danger" onClick={reset.onConfirm}>
              Start new conversation
            </Button>
            <Button size="sm" variant="ghost" onClick={reset.onCancel}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      <ChatMessageList messages={messages} busy={busy} onRetry={onRetry} />

      {!busy && (
        <SuggestedQuestions
          questions={suggestions}
          onSelect={onSuggestion}
          disabled={composerDisabled}
        />
      )}

      {offline && (
        <div role="status" aria-live="polite" className="border-t border-border px-gutter-md pt-gutter-md">
          <p className="flex items-start gap-1.5 text-body-sm text-danger">
            <Icon name="wifi_off" className="mt-0.5 text-body-lg" />
            {FALLBACK_REPLIES.offline}
          </p>
        </div>
      )}

      <ChatInput onSend={onSend} busy={busy} disabled={composerDisabled} inputRef={inputRef} />
    </div>
  );
}
