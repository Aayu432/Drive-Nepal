/** Shared helpers for the DriveNP Assistant widget. */

/** Stable-ish client id for a message bubble. */
export function createMessageId() {
  return `msg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

/** Local `HH:MM` label used under each bubble. */
export function formatMessageTime(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * Splits assistant text into renderable segments, turning `[label](/path)`
 * markup into links. Returns plain segments only — content is never injected as
 * HTML, so assistant output cannot execute markup.
 * @param {string} content
 * @returns {Array<{type:"text",value:string}|{type:"link",value:string,to:string}>}
 */
export function parseMessageContent(content = "") {
  const segments = [];
  const pattern = /\[([^\]]+)\]\((\/[^\s)]+)\)/g;
  let lastIndex = 0;

  for (const match of content.matchAll(pattern)) {
    if (match.index > lastIndex) {
      segments.push({ type: "text", value: content.slice(lastIndex, match.index) });
    }
    segments.push({ type: "link", value: match[1], to: match[2] });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    segments.push({ type: "text", value: content.slice(lastIndex) });
  }

  return segments;
}

/**
 * Normalises raw assistant text so `\n` separators render as line breaks rather
 * than one unbroken paragraph.
 */
export function splitParagraphs(content = "") {
  return content.split(/\n{2,}/).map((block) => block.trim()).filter(Boolean);
}
