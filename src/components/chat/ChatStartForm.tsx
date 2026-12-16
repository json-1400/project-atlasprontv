"use client";
// CLIENT: Lead-capture form before first chat message so buyer contact is never lost

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

export function ChatStartForm({
  bannerMessage,
  submitting,
  errorMsg,
  onStart,
}: {
  bannerMessage: string;
  submitting: boolean;
  errorMsg: string;
  onStart: (payload: {
    visitorName: string;
    visitorEmail: string;
    visitorPhone: string;
    message: string;
    website: string;
  }) => void;
}) {
  const [visitorName, setVisitorName] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onStart({
      visitorName,
      visitorEmail,
      visitorPhone,
      message,
      website,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-4">
      <p className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-3 text-xs leading-relaxed text-[#1E293B]">
        {bannerMessage}
      </p>

      <div className="space-y-1">
        <label htmlFor="chat-name" className="block text-xs font-semibold text-[#0F172A]">
          Prénom / Nom *
        </label>
        <input
          id="chat-name"
          type="text"
          required
          minLength={2}
          value={visitorName}
          onChange={(e) => setVisitorName(e.target.value)}
          placeholder="Votre nom"
          className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="chat-email" className="block text-xs font-semibold text-[#0F172A]">
          E-mail (pour vous répondre si vous quittez la page) *
        </label>
        <input
          id="chat-email"
          type="email"
          required
          value={visitorEmail}
          onChange={(e) => setVisitorEmail(e.target.value)}
          placeholder="vous@exemple.fr"
          className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="chat-phone" className="block text-xs font-semibold text-[#0F172A]">
          WhatsApp / Téléphone (optionnel)
        </label>
        <input
          id="chat-phone"
          type="tel"
          value={visitorPhone}
          onChange={(e) => setVisitorPhone(e.target.value)}
          placeholder="+33 6 ..."
          className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="chat-first-msg" className="block text-xs font-semibold text-[#0F172A]">
          Votre question *
        </label>
        <textarea
          id="chat-first-msg"
          required
          minLength={2}
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ex. Compatible avec ma TV Samsung ?"
          className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="chat-website">Site</label>
        <input
          id="chat-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMsg ? (
        <p className="rounded border border-[#FCA5A5] bg-[#FEF2F2] px-2.5 py-1.5 text-xs text-[#991B1B]">
          {errorMsg}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#7410DA] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5E0DB3] disabled:opacity-60"
      >
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{submitting ? "Démarrage..." : "Démarrer la discussion"}</span>
      </button>
    </form>
  );
}
