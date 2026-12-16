"use client";
// CLIENT: Order fulfillment form for saving status, payment link, activation code, Xtream/M3U and sending emails

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Mail, MessageCircle, Save } from "lucide-react";
import { z } from "zod";
import { orderStatusSchema, type OrderRow, type OrderStatus } from "@/lib/supabase-server";
import {
  buildActivationWhatsAppMessage,
  buildCustomerWhatsAppUrl,
  buildOrderWhatsAppHelpMessage,
} from "@/lib/whatsapp";

const patchOrderResponseSchema = z.object({
  error: z.string().optional(),
  emailResult: z
    .object({ sent: z.boolean(), error: z.string().optional() })
    .nullable()
    .optional(),
});

export function OrderFulfillmentPanel({ order }: { order: OrderRow }) {
  const router = useRouter();
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [paymentRef, setPaymentRef] = useState(order.payment_ref ?? "");
  const [paymentUrl, setPaymentUrl] = useState(order.payment_url ?? "");
  const [activationCode, setActivationCode] = useState(order.activation_code ?? "");
  const [xtreamHost, setXtreamHost] = useState(order.xtream_host ?? "");
  const [xtreamUsername, setXtreamUsername] = useState(order.xtream_username ?? "");
  const [xtreamPassword, setXtreamPassword] = useState(order.xtream_password ?? "");
  const [m3uUrl, setM3uUrl] = useState(order.m3u_url ?? "");
  const [adminNotes, setAdminNotes] = useState(order.admin_notes ?? "");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function saveOrder(opts: { activateAndEmail?: boolean; sendPaymentLinkEmail?: boolean }) {
    setSaving(true);
    setFeedback("");
    setErrorMsg("");
    try {
      const res = await fetch(`/api/admin/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          payment_ref: paymentRef,
          payment_url: paymentUrl,
          activation_code: activationCode,
          xtream_host: xtreamHost,
          xtream_username: xtreamUsername,
          xtream_password: xtreamPassword,
          m3u_url: m3uUrl,
          admin_notes: adminNotes,
          activateAndEmail: Boolean(opts.activateAndEmail),
          sendPaymentLinkEmail: Boolean(opts.sendPaymentLinkEmail),
        }),
      });
      const json: unknown = await res.json();
      const parsed = patchOrderResponseSchema.parse(json);
      if (!res.ok) {
        setErrorMsg(parsed.error ?? "Erreur lors de la sauvegarde.");
      } else if (opts.sendPaymentLinkEmail) {
        setStatus("lien_envoye");
        setFeedback(
          parsed.emailResult?.sent
            ? "Lien de paiement envoyé par e-mail et statut passé en « Lien envoyé » ✓"
            : `Lien enregistré (e-mail non envoyé : ${parsed.emailResult?.error ?? "Resend"}).`
        );
        router.refresh();
      } else if (opts.activateAndEmail) {
        setStatus("activee");
        setFeedback(
          parsed.emailResult?.sent
            ? "Commande activée & e-mail envoyé ✓"
            : `Commande activée (e-mail non envoyé : ${parsed.emailResult?.error ?? "Resend"}).`
        );
        router.refresh();
      } else {
        setFeedback("Modifications enregistrées ✓");
        router.refresh();
      }
    } catch {
      setErrorMsg("Erreur réseau.");
    } finally {
      setSaving(false);
    }
  }

  const endFormatted = order.activation_end
    ? new Date(order.activation_end).toLocaleDateString("fr-FR")
    : "12 mois à compter de l'activation";

  const linkText = paymentUrl.trim() || "[COLLER LE LIEN ICI]";
  const waPaymentLinkHref = buildCustomerWhatsAppUrl(
    order.customer_phone,
    `Bonjour ${order.customer_name}, voici votre lien de paiement sécurisé pour la commande #${order.order_number} (${order.plan_label} — ${order.total_price_eur} €) : ${linkText}`
  );

  const waActivationHref = buildCustomerWhatsAppUrl(
    order.customer_phone,
    activationCode
      ? buildActivationWhatsAppMessage({
          orderNumber: order.order_number,
          planLabel: order.plan_label,
          activationCode,
          activationEndFormatted: endFormatted,
        })
      : buildOrderWhatsAppHelpMessage({
          orderNumber: order.order_number,
          planLabel: order.plan_label,
          totalPriceEur: order.total_price_eur,
        })
  );

  return (
    <div className="space-y-5 rounded-xl border border-[#E3E3E3] bg-white p-6">
      <h2 className="text-lg font-bold text-[#0F172A]">Traitement &amp; Activation</h2>

      <div className="space-y-2 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-4">
        <label htmlFor="payment-url" className="block text-xs font-bold text-[#0F172A]">
          Lien de paiement sécurisé (Stripe / PayPal)
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="payment-url"
            type="url"
            value={paymentUrl}
            onChange={(e) => setPaymentUrl(e.target.value)}
            placeholder="https://buy.stripe.com/... ou https://paypal.me/..."
            className="flex-1 rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs"
          />
          <button
            type="button"
            disabled={saving || !paymentUrl.trim()}
            onClick={() => void saveOrder({ sendPaymentLinkEmail: true })}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-50"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Envoyer lien par E-mail</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="order-status" className="block text-xs font-semibold text-[#0F172A]">
            Statut commande
          </label>
          <select
            id="order-status"
            value={status}
            onChange={(e) => {
              const parsed = orderStatusSchema.safeParse(e.target.value);
              if (parsed.success) setStatus(parsed.data);
            }}
            className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-sm"
          >
            <option value="nouvelle_demande">Nouvelle demande</option>
            <option value="lien_envoye">Lien envoyé</option>
            <option value="paiement_recu">Paiement reçu</option>
            <option value="activee">Activée</option>
            <option value="annulee">Annulée</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="payment-ref" className="block text-xs font-semibold text-[#0F172A]">
            Référence paiement (Stripe / PayPal)
          </label>
          <input
            id="payment-ref"
            type="text"
            value={paymentRef}
            onChange={(e) => setPaymentRef(e.target.value)}
            placeholder="Ex. PAYID-..."
            className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="activation-code" className="block text-xs font-semibold text-[#0F172A]">
          Code d&apos;activation (12 chiffres ou clé principale)
        </label>
        <input
          id="activation-code"
          type="text"
          value={activationCode}
          onChange={(e) => setActivationCode(e.target.value)}
          placeholder="Ex. 123456789012"
          className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 font-mono text-sm"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-4 sm:grid-cols-2">
        <p className="text-xs font-bold text-[#0F172A] sm:col-span-2">
          Accès Xtream / M3U (optionnel — Samsung, LG, iOS, PC)
        </p>
        <input
          type="text"
          value={xtreamHost}
          onChange={(e) => setXtreamHost(e.target.value)}
          placeholder="Hôte Xtream (http://...)"
          className="rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs"
        />
        <input
          type="text"
          value={xtreamUsername}
          onChange={(e) => setXtreamUsername(e.target.value)}
          placeholder="Utilisateur Xtream"
          className="rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs"
        />
        <input
          type="text"
          value={xtreamPassword}
          onChange={(e) => setXtreamPassword(e.target.value)}
          placeholder="Mot de passe Xtream"
          className="rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs"
        />
        <input
          type="text"
          value={m3uUrl}
          onChange={(e) => setM3uUrl(e.target.value)}
          placeholder="Lien M3U complet"
          className="rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="admin-notes" className="block text-xs font-semibold text-[#0F172A]">
          Notes internes admin
        </label>
        <textarea
          id="admin-notes"
          rows={3}
          value={adminNotes}
          onChange={(e) => setAdminNotes(e.target.value)}
          className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-sm"
        />
      </div>

      {feedback ? (
        <p className="rounded-lg border border-[#008060] bg-[#ECFDF5] px-3 py-2 text-xs font-semibold text-[#008060]">{feedback}</p>
      ) : null}
      {errorMsg ? (
        <p className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">{errorMsg}</p>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={saving}
          onClick={() => void saveOrder({ activateAndEmail: true })}
          className="inline-flex items-center gap-2 rounded-lg bg-[#008060] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#006E52] disabled:opacity-60"
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Activer &amp; Envoyer par E-mail</span>
        </button>

        <button
          type="button"
          disabled={saving}
          onClick={() => void saveOrder({})}
          className="inline-flex items-center gap-2 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#008060] disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>Enregistrer</span>
        </button>

        <a
          href={waPaymentLinkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#008060]"
        >
          <MessageCircle className="h-4 w-4 text-[#008060]" aria-hidden="true" />
          <span>WhatsApp Lien Paiement</span>
        </a>

        <a
          href={waActivationHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#008060] bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-semibold text-[#008060]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Livraison WhatsApp 1-clic</span>
        </a>
      </div>
    </div>
  );
}
