import Icon from "../ui/Icon";

/**
 * Conversation starters rendered as a wrapping row of compact chips.
 *
 * They sit inside the transcript's scroll area rather than in the panel's fixed
 * column, so they can never take height away from the conversation itself.
 * Each chip submits its question as a real message — none of them are inert.
 * @param {object} props
 * @param {string[]} props.questions
 * @param {(question: string) => void} props.onSelect
 * @param {boolean} [props.disabled]
 */
export default function SuggestedQuestions({ questions, onSelect, disabled = false }) {
  if (!questions || questions.length === 0) return null;

  return (
    <div className="mt-gutter-md flex flex-col gap-gutter-sm pl-9">
      <p className="text-label-sm uppercase tracking-wide text-on-surface-variant">Suggested questions</p>
      <ul className="flex flex-wrap gap-gutter-xs">
        {questions.map((question) => (
          <li key={question} className="min-w-0">
            <button
              type="button"
              onClick={() => onSelect(question)}
              disabled={disabled}
              className="group inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-surface px-gutter-md py-1.5 text-left text-label-md text-on-surface transition-colors duration-150 ease-state-change hover:border-accent hover:bg-accent-container/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="min-w-0 break-words">{question}</span>
              <Icon
                name="arrow_forward"
                className="shrink-0 text-body-md text-on-surface-variant transition-colors duration-150 group-hover:text-accent"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
