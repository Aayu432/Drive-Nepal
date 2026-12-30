import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import Icon from "../ui/Icon";

const MAX_LENGTH = 1000;
const MAX_HEIGHT = 120;

/**
 * Message composer. Enter sends, Shift + Enter inserts a newline, and the send
 * control is disabled while the field is empty or a reply is in flight. The
 * textarea grows with its content up to a fixed height.
 * @param {object} props
 * @param {(message: string) => void} props.onSend
 * @param {boolean} props.busy
 * @param {boolean} props.disabled
 * @param {import("react").RefObject<HTMLTextAreaElement>} props.inputRef
 */
export default function ChatInput({ onSend, busy, disabled, inputRef }) {
  const [value, setValue] = useState("");
  const localRef = useRef(null);
  const textareaRef = inputRef ?? localRef;

  useEffect(() => {
    const node = textareaRef.current;
    if (!node) return;
    node.style.height = "auto";
    node.style.height = `${Math.min(node.scrollHeight, MAX_HEIGHT)}px`;
  }, [value, textareaRef]);

  const canSend = value.trim().length > 0 && !busy && !disabled;

  function submit() {
    if (!canSend) return;
    onSend(value.trim());
    setValue("");
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  }

  return (
    <div className="border-t border-border bg-surface px-gutter-md pt-gutter-md pb-[calc(1rem+env(safe-area-inset-bottom))] sm:pb-gutter-md">
      <label htmlFor="chatbot-message" className="sr-only">
        Message the DriveNP Assistant
      </label>
      <div className="flex items-end gap-gutter-sm rounded-lg border border-border bg-background px-gutter-sm py-gutter-xs transition-colors duration-150 ease-state-change focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
        <textarea
          id="chatbot-message"
          ref={textareaRef}
          rows={1}
          value={value}
          maxLength={MAX_LENGTH}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder="Ask anything about DriveNP..."
          aria-describedby="chatbot-composer-hint"
          className="max-h-[120px] flex-1 resize-none bg-transparent py-2 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none disabled:opacity-60"
        />
        <button
          type="button"
          onClick={submit}
          disabled={!canSend}
          aria-label={busy ? "Sending message" : "Send message"}
          className="mb-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-on-accent transition-colors duration-150 ease-state-change hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:bg-surface-container disabled:text-on-surface-variant"
        >
          <Icon name={busy ? "progress_activity" : "send"} className={cn("text-body-lg", busy && "animate-spin")} />
        </button>
      </div>
      <p id="chatbot-composer-hint" className="mt-gutter-xs text-label-sm text-on-surface-variant">
        Enter to send · Shift + Enter for a new line
      </p>
    </div>
  );
}
