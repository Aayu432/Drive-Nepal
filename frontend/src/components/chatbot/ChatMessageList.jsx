import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";

/**
 * Scrollable conversation transcript. Scrolls to the newest content whenever a
 * message arrives or the typing indicator appears, and exposes the list as an
 * ARIA live region so screen readers announce new assistant messages.
 * @param {object} props
 * @param {object[]} props.messages
 * @param {boolean} props.busy
 * @param {(message: object) => void} props.onRetry
 */
export default function ChatMessageList({ messages, busy, onRetry }) {
  const scrollRef = useRef(null);

  useEffect(() => {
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
    </div>
  );
}
