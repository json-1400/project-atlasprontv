"use client";
// CLIENT: Lazy-loaded live chat drawer with Online/Offline status and visibility-aware 4s polling

import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { z } from "zod";
import { ChatStartForm } from "./ChatStartForm";
import { ChatThreadView, type VisitorChatMessage } from "./ChatThreadView";

const messageItemSchema = z.object({
  id: z.string(),
  sender_role: z.enum(["visitor", "admin"]),
  body: z.string(),
  created_at: z.string(),
});

const statusResponseSchema = z.object({
  isOnline: z.boolean().default(true),
  welcomeMessage: z.string().default("Bonjour ! Comment pouvons-nous vous aider ?"),
  offlineMessage: z
    .string()
    .default("Équipe hors ligne — laissez votre message et votre e-mail."),
  activeSession: z
    .object({
      id: z.string(),
      visitorName: z.string(),
      status: z.enum(["open", "closed"]),
    })
    .nullable()
    .default(null),
});

const sessionMessagesSchema = z.object({
  isOnline: z.boolean().optional(),
  session: z
    .object({
      id: z.string(),
      visitorName: z.string(),
      status: z.enum(["open", "closed"]),
    })
    .optional(),
  messages: z.array(messageItemSchema).optional(),
  error: z.string().optional(),
});

const postMsgResponseSchema = z.object({
  message: messageItemSchema.optional(),
  error: z.string().optional(),
});

export function ChatDrawer({ onClose }: { onClose: () => void }) {
  const [loadingInit, setLoadingInit] = useState(true);
  const [isOnline, setIsOnline] = useState(true);
  const [welcomeMessage, setWelcomeMessage] = useState(
    "Bonjour ! Posez votre question (compatibilité TV, commande ou prolongation)."
  );
  const [offlineMessage, setOfflineMessage] = useState(
    "Équipe momentanément hors ligne — laissez votre message, nous vous répondons par e-mail ou WhatsApp."
  );
  const [hasSession, setHasSession] = useState(false);
  const [messages, setMessages] = useState<VisitorChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const pollMessages = useCallback(async () => {
    if (typeof document !== "undefined" && document.hidden) return;
    try {
      const res = await fetch("/api/chat/messages", { cache: "no-store" });
      if (res.status === 401) {
        setHasSession(false);
        return;
      }
      const json: unknown = await res.json();
      const parsed = sessionMessagesSchema.safeParse(json);
      if (parsed.success && parsed.data.messages) {
        setMessages(parsed.data.messages);
        if (typeof parsed.data.isOnline === "boolean") {
          setIsOnline(parsed.data.isOnline);
        }
      }
    } catch {
      // Silent retry on next poll cycle
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const res = await fetch("/api/chat/status", { cache: "no-store" });
        const json: unknown = await res.json();
        if (!active) return;
        const parsed = statusResponseSchema.safeParse(json);
        if (parsed.success) {
          setIsOnline(parsed.data.isOnline);
          setWelcomeMessage(parsed.data.welcomeMessage);
          setOfflineMessage(parsed.data.offlineMessage);
          if (parsed.data.activeSession) {
            setHasSession(true);
            await pollMessages();
          }
        }
      } catch {
        // Keep defaults
      } finally {
        if (active) setLoadingInit(false);
      }
    }
    void init();
    return () => {
      active = false;
    };
  }, [pollMessages]);

  useEffect(() => {
    if (!hasSession) return;
    const timer = window.setInterval(() => {
      void pollMessages();
    }, 4000);
    return () => window.clearInterval(timer);
  }, [hasSession, pollMessages]);

  async function handleStartSession(payload: {
    visitorName: string;
    visitorEmail: string;
    visitorPhone: string;
    message: string;
    website: string;
  }) {
    setErrorMsg("");
    setBusy(true);
    try {
      const pagePath =
        typeof window !== "undefined" ? window.location.pathname : "/";
      const res = await fetch("/api/chat/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, pagePath }),
      });
      const json: unknown = await res.json();
      const parsed = sessionMessagesSchema.safeParse(json);
      if (!res.ok || !parsed.success || !parsed.data.messages) {
        setErrorMsg(
          (parsed.success ? parsed.data.error : undefined) ??
            "Impossible de démarrer le chat."
        );
        return;
      }
      setMessages(parsed.data.messages);
      setHasSession(true);
    } catch {
      setErrorMsg("Erreur réseau. Réessayez.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSendMessage(body: string): Promise<boolean> {
    setErrorMsg("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: body }),
      });
      const json: unknown = await res.json();
      const parsed = postMsgResponseSchema.safeParse(json);
      if (!res.ok || !parsed.success || !parsed.data.message) {
        setErrorMsg(
          (parsed.success ? parsed.data.error : undefined) ??
            "Envoi impossible."
        );
        return false;
      }
      const newMsg = parsed.data.message;
      setMessages((prev) => [...prev, newMsg]);
      return true;
    } catch {
      setErrorMsg("Erreur réseau.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-label="Discussion en direct ATLASPRONTV"
      className="fixed bottom-20 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-xl border border-[#E3E3E3] bg-white shadow-lg lg:bottom-6 lg:right-6"
    >
      <header className="flex items-center justify-between bg-[#0F172A] px-4 py-3 text-white">
        <div>
          <p className="text-sm font-bold">Support ATLASPRONTV</p>
          <p className="flex items-center gap-1.5 text-[11px] text-[#CBD5E1]">
            <span
              className={`inline-block h-2 w-2 rounded-full ${
                isOnline ? "bg-[#10B981]" : "bg-[#F59E0B]"
              }`}
              aria-hidden="true"
            />
            <span>
              {isOnline
                ? "En ligne — réponse rapide"
                : "Hors ligne — réponse e-mail / WhatsApp"}
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le chat"
          className="rounded p-1 text-[#CBD5E1] hover:bg-[#1E293B] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </header>

      {loadingInit ? (
        <div className="p-6 text-center text-xs text-[#475569]">
          Chargement du chat...
        </div>
      ) : hasSession ? (
        <ChatThreadView
          messages={messages}
          sending={busy}
          errorMsg={errorMsg}
          onSendMessage={handleSendMessage}
        />
      ) : (
        <ChatStartForm
          bannerMessage={isOnline ? welcomeMessage : offlineMessage}
          submitting={busy}
          errorMsg={errorMsg}
          onStart={handleStartSession}
        />
      )}
    </section>
  );
}
