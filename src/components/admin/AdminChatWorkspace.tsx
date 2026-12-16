"use client";
// CLIENT: 2-column Shopify Polaris live chat inbox with Online/Offline toggle, visitor presence and email reply feedback

import { useCallback, useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
import { z } from "zod";
import { AdminChatSessionList } from "./AdminChatSessionList";
import {
  AdminChatThread,
  type AdminChatMessageItem,
  type AdminChatSessionItem,
  type AdminReplyChannel,
} from "./AdminChatThread";

const sessionSchema = z.object({
  id: z.string(),
  visitor_name: z.string(),
  visitor_email: z.string(),
  visitor_phone: z.string().nullable(),
  page_path: z.string(),
  status: z.enum(["open", "closed"]),
  unread_admin_count: z.number(),
  last_message_preview: z.string().nullable(),
  last_message_at: z.string(),
  visitor_last_seen_at: z.string().nullable().optional(),
});

const messageSchema = z.object({
  id: z.string(),
  sender_role: z.enum(["visitor", "admin"]),
  body: z.string(),
  created_at: z.string(),
});

const listResponseSchema = z.object({
  configured: z.boolean().default(true),
  isOnline: z.boolean().default(true),
  sessions: z.array(sessionSchema).default([]),
  error: z.string().optional(),
});

const detailResponseSchema = z.object({
  session: sessionSchema.optional(),
  messages: z.array(messageSchema).optional(),
});

const replyResponseSchema = z.object({
  message: messageSchema.optional(),
  emailResult: z
    .object({
      sent: z.boolean(),
      error: z.string().optional(),
    })
    .nullable()
    .optional(),
});

export function AdminChatWorkspace({
  initialSessionId,
}: {
  initialSessionId?: string;
}) {
  const [tab, setTab] = useState<"open" | "closed">("open");
  const [isOnline, setIsOnline] = useState(true);
  const [togglingOnline, setTogglingOnline] = useState(false);
  const [sessions, setSessions] = useState<AdminChatSessionItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialSessionId ?? null
  );
  const [activeSession, setActiveSession] =
    useState<AdminChatSessionItem | null>(null);
  const [messages, setMessages] = useState<AdminChatMessageItem[]>([]);
  const [sending, setSending] = useState(false);
  const [schemaWarning, setSchemaWarning] = useState("");
  const [deliveryNotice, setDeliveryNotice] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const fetchSessions = useCallback(async () => {
    if (typeof document !== "undefined" && document.hidden) return;
    try {
      const res = await fetch(`/api/admin/chat/sessions?status=${tab}`, {
        cache: "no-store",
      });
      const json: unknown = await res.json();
      const parsed = listResponseSchema.safeParse(json);
      if (!parsed.success) return;
      setIsOnline(parsed.data.isOnline);
      setSessions(parsed.data.sessions);
      setSchemaWarning(parsed.data.error ?? "");
      if (!selectedId && parsed.data.sessions[0]) {
        setSelectedId(parsed.data.sessions[0].id);
      }
    } catch {
      // Retry on next cycle
    }
  }, [tab, selectedId]);

  const fetchThread = useCallback(async (id: string) => {
    if (typeof document !== "undefined" && document.hidden) return;
    try {
      const res = await fetch(`/api/admin/chat/sessions/${id}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const json: unknown = await res.json();
      const parsed = detailResponseSchema.safeParse(json);
      if (parsed.success && parsed.data.session && parsed.data.messages) {
        setActiveSession(parsed.data.session);
        setMessages(parsed.data.messages);
      }
    } catch {
      // Retry on next cycle
    }
  }, []);

  useEffect(() => {
    void fetchSessions();
    const timer = window.setInterval(() => {
      void fetchSessions();
    }, 5000);
    return () => window.clearInterval(timer);
  }, [fetchSessions]);

  useEffect(() => {
    setDeliveryNotice(null);
    if (!selectedId) {
      setActiveSession(null);
      setMessages([]);
      return;
    }
    void fetchThread(selectedId);
    const timer = window.setInterval(() => {
      void fetchThread(selectedId);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [selectedId, fetchThread]);

  async function handleToggleOnline() {
    const next = !isOnline;
    setTogglingOnline(true);
    try {
      const res = await fetch("/api/admin/chat/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_online: next }),
      });
      if (res.ok) setIsOnline(next);
    } finally {
      setTogglingOnline(false);
    }
  }

  async function handleSendReply(
    body: string,
    channel: AdminReplyChannel
  ): Promise<boolean> {
    if (!selectedId) return false;
    setSending(true);
    setDeliveryNotice(null);
    try {
      const res = await fetch(`/api/admin/chat/sessions/${selectedId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: body, channel }),
      });
      const json: unknown = await res.json();
      const parsed = replyResponseSchema.safeParse(json);
      if (!res.ok || !parsed.success || !parsed.data.message) return false;
      const created = parsed.data.message;
      setMessages((prev) => [...prev, created]);

      if (channel === "email") {
        const sent = parsed.data.emailResult?.sent ?? false;
        setDeliveryNotice(
          sent
            ? {
                ok: true,
                text: `E-mail envoyé à ${activeSession?.visitor_email ?? "client"} via Resend ✓`,
              }
            : {
                ok: false,
                text: `Message enregistré dans le chat, mais e-mail non envoyé (${parsed.data.emailResult?.error ?? "vérifiez RESEND_API_KEY"}).`,
              }
        );
      }
      void fetchSessions();
      return true;
    } catch {
      return false;
    } finally {
      setSending(false);
    }
  }

  async function handleToggleSessionStatus(nextStatus: "open" | "closed") {
    if (!selectedId) return;
    await fetch(`/api/admin/chat/sessions/${selectedId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    setSelectedId(null);
    void fetchSessions();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
            Chat en direct
          </h1>
          <p className="text-xs text-[#475569]">
            Répondez en direct sur le chat ou par e-mail (Resend) lorsque le
            visiteur est hors ligne.
          </p>
        </div>

        <button
          type="button"
          disabled={togglingOnline}
          onClick={() => void handleToggleOnline()}
          className={
            isOnline
              ? "inline-flex items-center gap-2 rounded-lg border border-[#008060] bg-[#ECFDF5] px-3.5 py-2 text-xs font-bold text-[#008060]"
              : "inline-flex items-center gap-2 rounded-lg border border-[#F59E0B] bg-[#FFFBEB] px-3.5 py-2 text-xs font-bold text-[#B45309]"
          }
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isOnline ? "bg-[#008060]" : "bg-[#F59E0B]"
            }`}
          />
          <span>
            {isOnline
              ? "Statut : En ligne (cliquer pour passer Hors ligne)"
              : "Statut : Hors ligne (cliquer pour passer En ligne)"}
          </span>
        </button>
      </div>

      {schemaWarning ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-4 text-xs text-[#78350F]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Tables chat non détectées ({schemaWarning}). Exécutez{" "}
            <code>supabase/chat-schema.sql</code> dans le SQL Editor Supabase.
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <AdminChatSessionList
          tab={tab}
          sessions={sessions}
          selectedId={selectedId}
          onTabChange={(next) => {
            setTab(next);
            setSelectedId(null);
          }}
          onSelectSession={setSelectedId}
        />

        <div className="lg:col-span-8">
          {activeSession ? (
            <AdminChatThread
              session={activeSession}
              messages={messages}
              sending={sending}
              deliveryNotice={deliveryNotice}
              onSendReply={handleSendReply}
              onToggleStatus={handleToggleSessionStatus}
            />
          ) : (
            <div className="flex h-[600px] items-center justify-center rounded-xl border border-[#E3E3E3] bg-white p-6 text-xs text-[#475569]">
              Sélectionnez une conversation à gauche pour lire et répondre en direct.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
