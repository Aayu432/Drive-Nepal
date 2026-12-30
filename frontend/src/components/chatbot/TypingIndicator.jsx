/**
 * Three-dot typing indicator shown while a reply is in flight. The animation is
 * a CSS keyframe (see `index.css`) so `prefers-reduced-motion` users get a
 * static indicator instead.
 */
export default function TypingIndicator() {
  return (
    <div
      role="status"
      aria-label="DriveNP Assistant is typing"
      className="inline-flex items-center gap-1 rounded-lg rounded-bl-sm border border-border bg-surface-container px-3.5 py-3"
    >
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          aria-hidden="true"
          style={{ animationDelay: `${index * 160}ms` }}
          className="chatbot-dot h-1.5 w-1.5 rounded-full bg-on-surface-variant"
        />
      ))}
    </div>
  );
}
