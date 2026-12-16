"use client";
// CLIENT: Support ticket submission form with signed math anti-bot verification fetched on mount

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { z } from "zod";

const challengeSchema = z.object({
  question: z.string(),
  token: z.string(),
});

const ticketResponseSchema = z.object({
  redirectUrl: z.string().optional(),
  error: z.string().optional(),
});

export function TicketForm() {
  const router = useRouter();
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [category, setCategory] = useState("installation");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [captchaQuestion, setCaptchaQuestion] = useState("Chargement...");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/tickets/challenge", { cache: "no-store" })
      .then((res) => res.json())
      .then((json: unknown) => {
        if (!active) return;
        const parsed = challengeSchema.safeParse(json);
        if (parsed.success) {
          setCaptchaQuestion(parsed.data.question);
          setCaptchaToken(parsed.data.token);
        }
      })
      .catch(() => {
        if (active) setCaptchaQuestion("Actualisez la page pour charger le calcul.");
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          orderNumber,
          category,
          subject,
          message,
          captchaToken,
          captchaAnswer,
          website,
        }),
      });
      const json: unknown = await res.json();
      const parsed = ticketResponseSchema.parse(json);
      if (!res.ok || !parsed.redirectUrl) {
        setErrorMsg(parsed.error ?? "Impossible d'envoyer le ticket.");
        setSubmitting(false);
        return;
      }
      router.push(parsed.redirectUrl);
    } catch {
      setErrorMsg("Erreur réseau. Merci de réessayer.");
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="ticket-name" className="block text-sm font-semibold text-[#0F172A]">
            Nom complet
          </label>
          <input
            id="ticket-name"
            type="text"
            required
            minLength={2}
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ticket-email" className="block text-sm font-semibold text-[#0F172A]">
            E-mail
          </label>
          <input
            id="ticket-email"
            type="email"
            required
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <label htmlFor="ticket-phone" className="block text-sm font-semibold text-[#0F172A]">
            WhatsApp / Tél. (optionnel)
          </label>
          <input
            id="ticket-phone"
            type="tel"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder="+33 6 ..."
            className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ticket-order" className="block text-sm font-semibold text-[#0F172A]">
            N° commande (optionnel)
          </label>
          <input
            id="ticket-order"
            type="text"
            inputMode="numeric"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="Ex. 10001"
            className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ticket-cat" className="block text-sm font-semibold text-[#0F172A]">
            Catégorie
          </label>
          <select
            id="ticket-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
          >
            <option value="installation">Installation TV / Box</option>
            <option value="depannage">Dépannage &amp; Erreur</option>
            <option value="commande_paiement">Commande &amp; Paiement</option>
            <option value="renouvellement">Prolongation</option>
            <option value="autre">Autre demande</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="ticket-subject" className="block text-sm font-semibold text-[#0F172A]">
          Objet de votre demande
        </label>
        <input
          id="ticket-subject"
          type="text"
          required
          minLength={4}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Ex. Configuration Samsung TV ou lien de paiement"
          className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="ticket-message" className="block text-sm font-semibold text-[#0F172A]">
          Message détaillé (précisez votre appareil et votre message d&apos;erreur éventuel)
        </label>
        <textarea
          id="ticket-message"
          required
          minLength={10}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
        />
      </div>

      <div className="space-y-1.5 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-4">
        <label htmlFor="ticket-captcha" className="block text-sm font-semibold text-[#0F172A]">
          Vérification anti-robot : {captchaQuestion}
        </label>
        <input
          id="ticket-captcha"
          type="text"
          inputMode="numeric"
          required
          value={captchaAnswer}
          onChange={(e) => setCaptchaAnswer(e.target.value)}
          placeholder="Votre réponse chiffrée"
          className="w-40 rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="ticket-website">Site web</label>
        <input
          id="ticket-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMsg ? (
        <p className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2.5 text-sm text-[#991B1B]">
          {errorMsg}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting || !captchaToken}
        className="inline-flex items-center gap-2 rounded-lg bg-[#7410DA] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5E0DB3] disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{submitting ? "Envoi en cours..." : "Envoyer mon ticket support"}</span>
      </button>
    </form>
  );
}
