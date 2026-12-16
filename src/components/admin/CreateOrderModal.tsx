"use client";
// CLIENT: Non-coder modal for creating a manual order (WhatsApp/phone sale) from /admin/orders

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { z } from "zod";
import type { PlanDefinition } from "@/lib/pricing";

const createdOrderResSchema = z.object({
  order: z.object({ id: z.string() }).optional(),
  error: z.string().optional(),
});

export function CreateOrderModal({
  plans,
}: {
  plans: readonly PlanDefinition[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("+33");
  const [planSlug, setPlanSlug] = useState(plans[0]?.slug ?? "12-mois");
  const [customPrice, setCustomPrice] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [status, setStatus] = useState("nouvelle_demande");
  const [activationCode, setActivationCode] = useState("");
  const [paymentRef, setPaymentRef] = useState("");
  const [sendEmailOnActivate, setSendEmailOnActivate] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");
    setSaving(true);
    try {
      const payload: Record<string, unknown> = {
        customerName,
        customerEmail,
        customerPhone,
        planSlug,
        paymentMethod,
        status,
        activationCode,
        paymentRef,
        sendEmailOnActivate,
      };
      if (customPrice.trim()) {
        payload.customPriceEur = Number(customPrice);
      }
      const res = await fetch("/api/admin/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json: unknown = await res.json();
      const parsed = createdOrderResSchema.parse(json);
      if (!res.ok || !parsed.order) {
        setErrorMsg(parsed.error ?? "Impossible de créer la commande.");
        setSaving(false);
        return;
      }
      setOpen(false);
      router.push(`/admin/orders/${parsed.order.id}`);
      router.refresh();
    } catch {
      setErrorMsg("Erreur réseau.");
      setSaving(false);
    }
  }

  const selectedPlan = plans.find((p) => p.slug === planSlug);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#008060] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#006E52]"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>Nouvelle commande</span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4">
          <form
            onSubmit={handleSubmit}
            className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-xl border border-[#E3E3E3] bg-white p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">
                Créer une commande manuelle (WhatsApp / Téléphone)
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded p-1 text-[#475569] hover:bg-[#F6F6F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">
                  Nom du client *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Jean Dupont"
                  className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">
                  E-mail du client *
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="client@exemple.fr"
                  className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">
                  Téléphone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+33612345678"
                  className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">
                  Formule *
                </label>
                <select
                  value={planSlug}
                  onChange={(e) => setPlanSlug(e.target.value)}
                  className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs"
                >
                  {plans.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.shortTitle} ({p.priceEur} €)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">
                  Prix facturé (€)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={customPrice}
                  onChange={(e) => setCustomPrice(e.target.value)}
                  placeholder={`Défaut : ${selectedPlan?.priceEur ?? 40} €`}
                  className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">
                  Paiement
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs"
                >
                  <option value="card">Carte Bancaire</option>
                  <option value="paypal">PayPal</option>
                  <option value="transfer">Virement</option>
                  <option value="cash_other">Autre / WhatsApp</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">
                  Statut initial
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs"
                >
                  <option value="nouvelle_demande">Nouvelle demande</option>
                  <option value="lien_envoye">Lien envoyé</option>
                  <option value="paiement_recu">Paiement reçu</option>
                  <option value="activee">Activée maintenant</option>
                </select>
              </div>
            </div>

            {status === "activee" ? (
              <div className="space-y-2 rounded-lg border border-[#008060] bg-[#ECFDF5] p-3">
                <label className="block text-xs font-semibold text-[#0F172A]">
                  Code PIN 12 chiffres à livrer
                </label>
                <input
                  type="text"
                  value={activationCode}
                  onChange={(e) => setActivationCode(e.target.value)}
                  placeholder="Ex. 123456789012"
                  className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3 py-1.5 font-mono text-xs"
                />
                <label className="flex items-center gap-2 text-xs text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={sendEmailOnActivate}
                    onChange={(e) => setSendEmailOnActivate(e.target.checked)}
                  />
                  <span>Envoyer immédiatement l&apos;e-mail d&apos;activation au client</span>
                </label>
              </div>
            ) : null}

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#0F172A]">
                Référence paiement (optionnel)
              </label>
              <input
                type="text"
                value={paymentRef}
                onChange={(e) => setPaymentRef(e.target.value)}
                placeholder="Ex. PayPal / Stripe ID"
                className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
              />
            </div>

            {errorMsg ? (
              <p className="rounded border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
                {errorMsg}
              </p>
            ) : null}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-[#E3E3E3] px-4 py-2 text-xs font-semibold"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-[#008060] px-4 py-2 text-xs font-semibold text-white hover:bg-[#006E52] disabled:opacity-60"
              >
                {saving ? "Création..." : "Créer la commande"}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
