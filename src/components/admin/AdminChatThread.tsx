"use client";
// CLIENT: Right-pane Polaris admin chat thread with Chat vs Resend Email channel selector and presence badge

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { CannedRepliesPicker } from "./CannedRepliesPicker";

export type AdminReplyChannel = "chat" | "email";

export interface AdminChatSessionItem {
  id: string;
  visitor_name: string;
  visitor_email: string;
  visitor_phone: string | null;
  page_path: string;
  status: "open" | "closed";
  unread_admin_count: number;
  last_message_preview: string | null;
  last_message_at: string;
  visitor_last_seen_at?: string | null;
}

export interface AdminChatMessageItem {
  id: string;
  sender_role: "visitor" | "admin";
  body: string;
  created_at: string;
}

export function isVisitorRecentlyActive(
  session: Pick<AdminChatSessionItem, "visitor_last_seen_at" | "last_message_at">
): boolean {
  const iso = session.visitor_last_seen_at ?? session.last_message_at;
  const ts = new Date(iso).getTime();
  if (!Number.isFinite(ts)) return false;
  return Date.now() - ts <= 20_000;
}

export function AdminChatThread({
  session,
  messages,
  sending,
  deliveryNotice,
  onSendReply,
  onToggleStatus,
}: {
  session: AdminChatSessionItem;
  messages: readonly AdminChatMessageItem[];
  sending: boolean;
  deliveryNotice: { ok: boolean; text: string } | null;
  onSendReply: (body: string, channel: AdminReplyChannel) => Promise<boolean>;
  onToggleStatus: (nextStatus: "open" | "closed") => Promise<void>;
}) {
  const visitorOnline = isVisitorRecentlyActive(session);
  const [replyText, setReplyText] = useState("");
  const [channel, setChannel] = useState<AdminReplyChannel>(
    visitorOnline ? "chat" : "email"
  );
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setChannel(isVisitorRecentlyActive(session) ? "chat" : "email");
  }, [session.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, session.id]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;
    const ok = await onSendReply(trimmed, channel);
    if (ok) setReplyText("");
  }

  const cleanDigits = (session.visitor_phone ?? "").replace(/\D/g, "");
  const waHref =
    cleanDigits.length >= 7
      ? `https://wa.me/${cleanDigits}?text=${encodeURIComponent(
          `Bonjour ${session.visitor_name}, suite à votre message sur le chat ATLASPRONTV : `
        )}`
      : null;

  return (
    <div className="flex h-[600px] flex-col rounded-xl border border-[#E3E3E3] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E3E3] px-4 py-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold text-[#0F172A]">
              {session.visitor_name}{" "}
              <span className="font-normal text-[#475569]">
                ({session.visitor_email})
              </span>
            </p>
            <span
              className={
                visitorOnline
                  ? "inline-flex items-center gap-1 rounded-full border border-[#008060] bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-bold text-[#008060]"
                  : "inline-flex items-center gap-1 rounded-full border border-[#F59E0B] bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-bold text-[#B45309]"
              }
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  visitorOnline ? "bg-[#008060]" : "bg-[#F59E0B]"
                }`}
              />
              {visitorOnline ? "Visiteur en ligne" : "Visiteur hors ligne"}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-[#475569]">
            Page : <code className="text-[#0F172A]">{session.page_path}</code>
            {session.visitor_phone ? ` · Tél : ${session.visitor_phone}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#008060] bg-[#ECFDF5] px-2.5 py-1.5 text-[#008060]"
            >
              WhatsApp
            </a>
          ) : null}
          <button
            type="button"
            onClick={() =>
              void onToggleStatus(session.status === "open" ? "closed" : "open")
            }
            className="rounded-lg border border-[#E3E3E3] bg-white px-2.5 py-1.5 text-[#0F172A] hover:border-[#008060]"
          >
            {session.status === "open" ? "Clôturer" : "Rouvrir"}
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto bg-[#F6F6F7] p-4">
        {messages.map((msg) => {
          const isAdmin = msg.sender_role === "admin";
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isAdmin ? "items-end" : "items-start"}`}
            >
              <div
                className={
                  isAdmin
                    ? "max-w-[80%] rounded-xl bg-[#008060] px-3.5 py-2.5 text-xs text-white"
                    : "max-w-[80%] rounded-xl border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-xs text-[#0F172A]"
                }
              >
                <p className="whitespace-pre-wrap leading-relaxed">{msg.body}</p>
              </div>
              <span className="mt-1 text-[10px] text-[#64748B]">
                {isAdmin ? "Vous (Admin)" : session.visitor_name} ·{" "}
                {new Date(msg.created_at).toLocaleString("fr-FR")}
              </span>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {deliveryNotice ? (
        <p
          className={
            deliveryNotice.ok
              ? "border-t border-[#008060] bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-semibold text-[#008060]"
              : "border-t border-[#F59E0B] bg-[#FFFBEB] px-3.5 py-1.5 text-xs font-semibold text-[#B45309]"
          }
        >
          {deliveryNotice.text}
        </p>
      ) : null}

      <div className="border-t border-[#E3E3E3] bg-white p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setChannel("chat")}
              className={
                channel === "chat"
                  ? "inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-2.5 py-1 font-semibold text-white"
                  : "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium text-[#475569] hover:text-[#0F172A]"
              }
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chat uniquement</span>
            </button>
            <button
              type="button"
              onClick={() => setChannel("email")}
              className={
                channel === "email"
                  ? "inline-flex items-center gap-1.5 rounded-md bg-[#008060] px-2.5 py-1 font-semibold text-white"
                  : "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium text-[#475569] hover:text-[#0F172A]"
              }
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>E-mail (Resend) + Chat</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <CannedRepliesPicker
              onInsert={(txt) =>
                setReplyText((prev) => (prev ? `${prev}\n${txt}` : txt))
              }
            />
            <span className="text-[11px] text-[#475569]">
              {channel === "email"
                ? `Envoi direct vers ${session.visitor_email}`
                : "Réponse instantanée dans la fenêtre chat"}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder={
              channel === "email"
                ? "Écrire votre réponse par e-mail (+ enregistrée dans le chat)..."
                : "Répondre en direct sur le chat..."
            }
            maxLength={2000}
            className="flex-1 rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2 text-xs text-[#0F172A] focus:border-[#008060] focus:outline-none"
          />
          <button
            type="submit"
            disabled={sending || !replyText.trim()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#008060] px-4 py-2 text-xs font-semibold text-white hover:bg-[#006E52] disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{channel === "email" ? "Envoyer E-mail" : "Envoyer"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
