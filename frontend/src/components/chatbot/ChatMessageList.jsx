import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import SuggestedQuestions from "./SuggestedQuestions";
import TypingIndicator from "./TypingIndicator";

/**
 * Scrollable conversation transcript. Scrolls to the newest content whenever a
 * message arrives or the typing indicator appears, and exposes the list as an
 * ARIA live region so screen readers announce new assistant messages.
 *
 * Suggested questions render inside this scroll area, after the live region, so
 * they follow the conversation instead of competing with it for panel height.
 * @param {object} props
 * @param {object[]} props.messages
 * @param {boolean} props.busy
 * @param {(message: object) => void} props.onRetry
 * @param {string[]} [props.suggestions]
 * @param {(question: string) => void} [props.onSuggestion]
 * @param {boolean} [props.suggestionsDisabled]
 */
export default function ChatMessageList({
  messages,
  busy,
  onRetry,
  suggestions,
  onSuggestion,
  suggestionsDisabled,
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    // Stay at the top for the welcome state so the greeting is the first thing
    // seen; follow the newest content once a real conversation has started.
    if (messages.length <= 1) return;
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, busy]);

  return (
    <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-gutter-md py-gutter-md">
      <ol
        role="log"
        aria-live="polite"
        aria-relevant="additions text"
        aria-label="Conversation with DriveNP Assistant"
        className="flex flex-col gap-gutter-md"
      >
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} onRetry={onRetry} />
        ))}
        {busy && (
          <li className="flex items-start pl-9">
            <TypingIndicator />
          </li>
        )}
      </ol>

      {!busy && (
        <SuggestedQuestions
          questions={suggestions}
          onSelect={onSuggestion}
          disabled={suggestionsDisabled}
        />
      )}
    </div>
  );
}
