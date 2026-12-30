import Icon from "../ui/Icon";

/**
 * Conversation starters. Each chip submits its question as a real message — none
 * of them are inert.
 * @param {object} props
 * @param {string[]} props.questions
 * @param {(question: string) => void} props.onSelect
 * @param {boolean} [props.disabled]
 */
export default function SuggestedQuestions({ questions, onSelect, disabled = false }) {
  if (!questions || questions.length === 0) return null;

  return (
    <div className="flex flex-col gap-gutter-sm border-t border-border px-gutter-md pt-gutter-md">
      <p className="text-label-sm uppercase tracking-wide text-on-surface-variant">Suggested questions</p>
      <ul className="flex flex-col gap-gutter-xs">
        {questions.map((question) => (
          <li key={question}>
            <button
              type="button"
              onClick={() => onSelect(question)}
              disabled={disabled}
              className="group flex w-full items-center justify-between gap-gutter-sm rounded-md border border-border bg-surface px-gutter-md py-2.5 text-left text-label-lg text-on-surface transition-colors duration-150 ease-state-change hover:border-accent hover:bg-accent-container/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>{question}</span>
              <Icon
                name="arrow_forward"
                className="shrink-0 text-body-lg text-on-surface-variant transition-colors duration-150 group-hover:text-accent"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
