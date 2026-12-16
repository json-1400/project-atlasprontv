"use client";
// CLIENT: Active visitor chat message feed, reply composer and quick commerce links

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Send } from "lucide-react";

export interface VisitorChatMessage {
  id: string;
  sender_role: "visitor" | "admin";
  body: string;
  created_at: string;
}

export function ChatThreadView({
  messages,
  sending,
  errorMsg,
  onSendMessage,
}: {
  messages: readonly VisitorChatMessage[];
  sending: boolean;
  errorMsg: string;
  onSendMessage: (body: string) => Promise<boolean>;
}) {
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const ok = await onSendMessage(text);
    if (ok) {
      setDraft("");
    }
  }

  return (
    <div className="flex h-96 flex-col">
      <div className="flex-1 space-y-2.5 overflow-y-auto bg-[#F6F6F7] p-3.5">
        {messages.map((msg) => {
          const isVisitor = msg.sender_role === "visitor";
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isVisitor ? "items-end" : "items-start"}`}
            >
              <div
                className={
                  isVisitor
                    ? "max-w-[85%] rounded-xl bg-[#7410DA] px-3 py-2 text-xs text-white"
                    : "max-w-[85%] rounded-xl border border-[#E3E3E3] bg-white px-3 py-2 text-xs text-[#0F172A]"
                }
              >
                <p className="whitespace-pre-wrap leading-relaxed">{msg.body}</p>
              </div>
              <span className="mt-0.5 text-[10px] text-[#64748B]">
                {isVisitor ? "Vous" : "Support ATLASPRONTV"} ·{" "}
                {new Date(msg.created_at).toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {errorMsg ? (
        <p className="border-t border-[#FCA5A5] bg-[#FEF2F2] px-3 py-1.5 text-[11px] text-[#991B1B]">
          {errorMsg}
        </p>
      ) : null}

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#E3E3E3] bg-white p-2.5"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Écrire un message..."
          maxLength={2000}
          className="flex-1 rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
        />
        <button
          type="submit"
          disabled={sending || !draft.trim()}
          aria-label="Envoyer le message"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7410DA] text-white hover:bg-[#5E0DB3] disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>

      <div className="flex items-center justify-between border-t border-[#E3E3E3] bg-[#F6F6F7] px-3 py-2 text-[11px]">
        <Link href="/commande/12-mois" className="font-semibold text-[#7410DA] hover:underline">
          Commander 12 Mois (40 €) →
        </Link>
        <Link href="/abonnements/prolongation" className="font-medium text-[#475569] hover:text-[#0F172A]">
          Prolongation
        </Link>
      </div>
    </div>
  );
}
