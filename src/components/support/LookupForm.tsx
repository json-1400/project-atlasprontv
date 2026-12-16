"use client";
// CLIENT: Self-service order status lookup form with 3-step visual timeline

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Search, XCircle } from "lucide-react";
import { z } from "zod";

const lookupResultSchema = z.object({
  order: z
    .object({
      order_number: z.number(),
      plan_label: z.string(),
      devices_count: z.number(),
      total_price_eur: z.number(),
      status: z.enum([
        "nouvelle_demande",
        "lien_envoye",
        "paiement_recu",
        "activee",
        "annulee",
      ]),
      created_at: z.string(),
      activation_end: z.string().nullable(),
    })
    .optional(),
  error: z.string().optional(),
});

type SafeOrderResult = NonNullable<z.infer<typeof lookupResultSchema>["order"]>;

const STATUS_LABELS: Record<SafeOrderResult["status"], string> = {
  nouvelle_demande: "Demande enregistrée (lien en préparation)",
  lien_envoye: "Lien de paiement envoyé (en attente de règlement)",
  paiement_recu: "Paiement reçu (activation en cours)",
  activee: "Abonnement activé et livré",
  annulee: "Demande annulée",
};

export function LookupForm() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [order, setOrder] = useState<SafeOrderResult | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");
    setOrder(null);
    setLoading(true);
    try {
      const res = await fetch("/api/orders/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber, email }),
      });
      const json: unknown = await res.json();
      const parsed = lookupResultSchema.parse(json);
      if (!res.ok || !parsed.order) {
        setErrorMsg(parsed.error ?? "Commande introuvable.");
      } else {
        setOrder(parsed.order);
      }
    } catch {
      setErrorMsg("Erreur de communication. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  const stepIndex =
    order?.status === "activee"
      ? 3
      : order?.status === "paiement_recu" || order?.status === "lien_envoye"
        ? 2
        : 1;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-[#E3E3E3] bg-white p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="lookup-number" className="block text-sm font-semibold text-[#0F172A]">
              Numéro de commande
            </label>
            <input
              id="lookup-number"
              type="text"
              inputMode="numeric"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="Ex. 10001"
              className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="lookup-email" className="block text-sm font-semibold text-[#0F172A]">
              E-mail utilisé lors de la commande
            </label>
            <input
              id="lookup-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.fr"
              className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
            />
          </div>
        </div>

        {errorMsg ? (
          <p className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2.5 text-sm text-[#991B1B]">
            {errorMsg}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-[#7410DA] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5E0DB3] disabled:opacity-60"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>{loading ? "Recherche..." : "Consulter mon suivi"}</span>
        </button>
      </form>

      {order ? (
        <section className="rounded-xl border border-[#E3E3E3] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Commande #{order.order_number} — {order.plan_label}
            </h2>
            <span className="rounded-md bg-[#F6F6F7] px-3 py-1 text-xs font-semibold text-[#0F172A]">
              {order.total_price_eur.toFixed(2)} € TTC
            </span>
          </div>

          <p className="mt-2 text-sm font-medium text-[#7410DA]">
            Statut actuel : {STATUS_LABELS[order.status]}
          </p>

          {order.status === "annulee" ? (
            <div className="mt-4 flex items-center gap-2 text-sm text-[#B91C1C]">
              <XCircle className="h-5 w-5" aria-hidden="true" />
              <span>Cette demande a été annulée.</span>
            </div>
          ) : (
            <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { step: 1, title: "Demande enregistrée" },
                { step: 2, title: "Lien / Paiement" },
                { step: 3, title: "Identifiants livrés" },
              ].map((item) => {
                const done = stepIndex >= item.step;
                return (
                  <li
                    key={item.step}
                    className={
                      done
                        ? "flex items-center gap-2 rounded-lg border border-[#15803D] bg-[#DCFCE7] p-3 text-xs font-semibold text-[#15803D]"
                        : "flex items-center gap-2 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-3 text-xs font-medium text-[#475569]"
                    }
                  >
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{item.title}</span>
                  </li>
                );
              })}
            </ol>
          )}

          {order.activation_end ? (
            <p className="mt-4 text-xs text-[#475569]">
              Échéance de validité :{" "}
              <strong className="text-[#0F172A]">
                {new Date(order.activation_end).toLocaleDateString("fr-FR")}
              </strong>
            </p>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
