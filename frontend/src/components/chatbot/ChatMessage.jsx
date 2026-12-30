import { Link } from "react-router-dom";
import { cn } from "../../lib/cn";
import Icon from "../ui/Icon";
import { assistant } from "../../features/chatbot/data";
import { formatMessageTime, parseMessageContent, splitParagraphs } from "../../features/chatbot/utils";
import VehicleRecommendationCard from "./VehicleRecommendationCard";

/** Renders assistant text with internal links, without injecting HTML. */
function AssistantText({ content }) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      {splitParagraphs(content).map((block, blockIndex) => (
        <p key={blockIndex} className="whitespace-pre-line text-body-md text-on-surface">
          {parseMessageContent(block).map((segment, segmentIndex) =>
            segment.type === "link" ? (
              <Link
                key={segmentIndex}
                to={segment.to}
                className="font-label text-accent underline decoration-accent/40 underline-offset-2 hover:text-primary-700"
              >
                {segment.value}
              </Link>
            ) : (
              <span key={segmentIndex}>{segment.value}</span>
            ),
          )}
        </p>
      ))}
    </div>
  );
}

/**
 * A single conversation bubble.
 * @param {object} props
 * @param {object} props.message
 * @param {(message: object) => void} [props.onRetry]
 */
export default function ChatMessage({ message, onRetry }) {
  const isUser = message.role === "user";
  const isError = Boolean(message.error);

  return (
    <li className={cn("chatbot-message flex w-full flex-col gap-1", isUser ? "items-end" : "items-start")}>
      <div className={cn("flex max-w-[88%] items-end gap-gutter-sm", isUser && "flex-row-reverse")}>
        {!isUser && (
          <span
            aria-hidden="true"
            className={cn(
              "mb-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full",
              isError ? "bg-danger-container" : "bg-primary-950 ring-1 ring-border",
            )}
          >
            {isError ? (
              <Icon name="error" className="text-[13px] text-danger" />
            ) : (
              <img
                src={assistant.avatar}
                alt=""
                className="h-full w-full scale-[1.45] object-cover object-center"
              />
            )}
          </span>
        )}

        <div
          className={cn(
            "min-w-0 break-words rounded-lg px-gutter-md py-2.5",
            isUser
              ? "rounded-br-sm bg-primary-950 text-on-primary"
              : isError
                ? "rounded-bl-sm border border-danger/30 bg-danger-container text-on-danger-container"
                : "rounded-bl-sm border border-border bg-surface-container",
          )}
        >
          {isUser ? (
            <p className="whitespace-pre-line text-body-md">{message.content}</p>
          ) : (
            <AssistantText content={message.content} />
          )}

          {isError && onRetry && (
            <button
              type="button"
              onClick={() => onRetry(message)}
              className="mt-gutter-sm inline-flex items-center gap-1 rounded-sm text-label-md text-danger underline underline-offset-2 transition-colors duration-150 ease-state-change hover:text-on-danger-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
            >
              <Icon name="refresh" className="text-body-lg" />
              Retry
            </button>
          )}
        </div>
      </div>

      {!isUser && message.vehicles?.length > 0 && (
        <ul className="mt-gutter-xs flex w-full flex-col gap-gutter-sm pl-9">
          {message.vehicles.map((vehicle) => (
            <VehicleRecommendationCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </ul>
      )}

      <time
        dateTime={new Date(message.at).toISOString()}
        className="px-1 text-label-sm text-on-surface-variant"
      >
        {formatMessageTime(message.at)}
      </time>
    </li>
  );
}
