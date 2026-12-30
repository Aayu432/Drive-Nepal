import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import ChatbotTrigger from "./ChatbotTrigger";
import ChatbotPanel from "./ChatbotPanel";
import {
  CHATBOT_DEVELOPMENT_MODE,
  ChatbotRequestError,
  sendChatMessage,
} from "../../features/chatbot/api";
import { FALLBACK_REPLIES, SUGGESTED_QUESTIONS, WELCOME_MESSAGE } from "../../features/chatbot/data";
import { createMessageId } from "../../features/chatbot/utils";

const PANEL_ID = "drivenp-chatbot-panel";
const TITLE_ID = "drivenp-chatbot-title";

/** The opening assistant turn. Wording is fixed by the brief. */
function createWelcomeMessage() {
  return {
    id: createMessageId(),
    role: "assistant",
    content: WELCOME_MESSAGE,
    at: Date.now(),
    vehicles: [],
  };
}

/**
 * DriveNP AI chatbot widget.
 *
 * Owns the open/close state and the conversation, and coordinates the trigger,
 * panel, transcript, suggestions and composer. Mounted once by `PublicLayout`, so
 * the conversation survives client-side navigation across the public site.
 *
 * Requests are funnelled through `sendChatMessage`, which talks to the DriveNP
 * backend contract and — in development only — falls back to a labelled mock.
 */
export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(() => [createWelcomeMessage()]);
  const [suggestions, setSuggestions] = useState(SUGGESTED_QUESTIONS);
  const [busy, setBusy] = useState(false);
  const [online, setOnline] = useState(() =>
    typeof navigator === "undefined" ? true : navigator.onLine,
  );
  const [confirmingReset, setConfirmingReset] = useState(false);

  const { pathname } = useLocation();
  const conversationRef = useRef(null);
  const abortRef = useRef(null);
  const requestIdRef = useRef(0);
  const busyRef = useRef(false);
  const onlineRef = useRef(online);
  const contextRef = useRef(null);
  const inputRef = useRef(null);
  const triggerRef = useRef(null);
  const hasOpenedRef = useRef(false);

  useEffect(() => {
    onlineRef.current = online;
  }, [online]);

  // Page-aware context: only the *public* vehicle id of a detail page is shared,
  // never booking form input or account data.
  useEffect(() => {
    const match = pathname.match(/^\/vehicles\/([^/]+)$/);
    contextRef.current = match ? { vehicleId: match[1] } : null;
  }, [pathname]);

  // Live connectivity, so the panel can report the offline state truthfully.
  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  // Drop any in-flight request when the widget unmounts.
  useEffect(() => () => abortRef.current?.abort(), []);

  // Focus the composer on open; hand focus back to the trigger on close.
  useEffect(() => {
    if (open) {
      hasOpenedRef.current = true;
      inputRef.current?.focus();
    } else if (hasOpenedRef.current) {
      hasOpenedRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  // Escape closes the panel — a conventional, keyboard-only exit.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const runRequest = useCallback(async (text) => {
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    busyRef.current = true;
    setBusy(true);
    setSuggestions([]);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const data = await sendChatMessage({
        conversationId: conversationRef.current,
        message: text,
        context: contextRef.current ?? undefined,
        signal: controller.signal,
      });

      if (requestIdRef.current !== requestId) return;

      conversationRef.current = data.conversationId ?? conversationRef.current;
      setMessages((prev) => [
        ...prev,
        {
          id: createMessageId(),
          role: "assistant",
          content: data.message.content,
          vehicles: data.vehicles ?? [],
          at: Date.now(),
        },
      ]);
      setSuggestions(data.suggestions?.length ? data.suggestions : SUGGESTED_QUESTIONS);
    } catch (error) {
      if (requestIdRef.current !== requestId || error?.name === "AbortError") return;

      const kind = error instanceof ChatbotRequestError ? error.kind : "network";
      const content =
        kind === "offline"
          ? FALLBACK_REPLIES.offline
          : kind === "backend"
            ? FALLBACK_REPLIES.backendError
            : FALLBACK_REPLIES.networkError;

      setMessages((prev) => [
        ...prev,
        {
          id: createMessageId(),
          role: "assistant",
          content,
          at: Date.now(),
          error: true,
          retryText: text,
        },
      ]);
      setSuggestions(SUGGESTED_QUESTIONS);
    } finally {
      if (requestIdRef.current === requestId) {
        abortRef.current = null;
        busyRef.current = false;
        setBusy(false);
      }
    }
  }, []);

  const send = useCallback(
    async (rawText) => {
      const text = String(rawText ?? "").trim();
      if (!text || busyRef.current || !onlineRef.current) return;

      setConfirmingReset(false);
      setMessages((prev) => [
        ...prev,
        { id: createMessageId(), role: "user", content: text, at: Date.now() },
      ]);
      await runRequest(text);
    },
    [runRequest],
  );

  const retry = useCallback(
    async (message) => {
      if (busyRef.current || !onlineRef.current) return;
      setMessages((prev) => prev.filter((entry) => entry.id !== message.id));
      await runRequest(message.retryText);
    },
    [runRequest],
  );

  const resetConversation = useCallback(() => {
    abortRef.current?.abort();
    requestIdRef.current += 1;
    busyRef.current = false;
    setBusy(false);
    conversationRef.current = null;
    setMessages([createWelcomeMessage()]);
    setSuggestions(SUGGESTED_QUESTIONS);
    setConfirmingReset(false);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setConfirmingReset(false);
  }, []);

  const reset = {
    canReset: messages.length > 1,
    confirming: confirmingReset,
    onRequest: () => {
      if (messages.length > 1) setConfirmingReset(true);
      else resetConversation();
    },
    onConfirm: resetConversation,
    onCancel: () => setConfirmingReset(false),
  };

  return (
    <>
      <ChatbotTrigger
        triggerRef={triggerRef}
        open={open}
        onToggle={() => setOpen((value) => !value)}
        panelId={PANEL_ID}
      />
      <ChatbotPanel
        open={open}
        panelId={PANEL_ID}
        titleId={TITLE_ID}
        messages={messages}
        busy={busy}
        suggestions={suggestions}
        offline={!online}
        showDevelopmentNotice={CHATBOT_DEVELOPMENT_MODE}
        reset={reset}
        onSuggestion={send}
        onSend={send}
        onRetry={retry}
        onClose={close}
        inputRef={inputRef}
      />
    </>
  );
}
