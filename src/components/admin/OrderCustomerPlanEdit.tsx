"use client";
// CLIENT: Deep edit panel for order customer details, plan, price, start/end dates and safe delete

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Save, Trash2 } from "lucide-react";
import type { OrderPaymentMethod, OrderRow } from "@/lib/supabase-server";
import { orderPaymentMethodSchema } from "@/lib/supabase-server";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";

function isoToDateInput(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

export function OrderCustomerPlanEdit({ order }: { order: OrderRow }) {
  const router = useRouter();
  const [customerName, setCustomerName] = useState(order.customer_name);
  const [customerEmail, setCustomerEmail] = useState(order.customer_email);
  const [customerPhone, setCustomerPhone] = useState(order.customer_phone);
  const [planLabel, setPlanLabel] = useState(order.plan_label);
  const [durationMonths, setDurationMonths] = useState(String(order.duration_months));
  const [devicesCount, setDevicesCount] = useState(String(order.devices_count));
  const [totalPrice, setTotalPrice] = useState(String(order.total_price_eur));
  const [paymentMethod, setPaymentMethod] = useState<OrderPaymentMethod>(
    order.payment_method
  );
  const [startDate, setStartDate] = useState(isoToDateInput(order.activation_start));
  const [endDate, setEndDate] = useState(isoToDateInput(order.activation_end));
  const [reminderSent, setReminderSent] = useState(order.reminder_sent);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleSaveDetails(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setNotice("");
    try {
      const res = await fetch(`/api/admin/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          plan_label: planLabel,
          duration_months: Number(durationMonths) || order.duration_months,
          devices_count: Number(devicesCount) || order.devices_count,
          total_price_eur: Number(totalPrice) || order.total_price_eur,
          payment_method: paymentMethod,
          activation_start: startDate ? `${startDate}T12:00:00.000Z` : null,
          activation_end: endDate ? `${endDate}T23:59:59.000Z` : null,
          reminder_sent: reminderSent,
        }),
      });
      if (res.ok) {
        setNotice("Détails client, montant et dates mis à jour ✓");
        router.refresh();
      } else {
        setNotice("Erreur lors de la mise à jour.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteOrder() {
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/orders/${order.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        router.push("/admin/orders");
        router.refresh();
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <aside className="space-y-4">
      <form
        onSubmit={handleSaveDetails}
        className="space-y-3 rounded-xl border border-[#E3E3E3] bg-white p-5 text-xs"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#0F172A]">
            Client, Montant &amp; Dates
          </h2>
          <Link
            href={`/admin/customers/${order.customer_id}`}
            className="font-semibold text-[#008060] hover:underline"
          >
            Fiche client 360° →
          </Link>
        </div>

        <div className="space-y-1">
          <label className="font-semibold text-[#0F172A]">Nom complet</label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-lg border border-[#E3E3E3] px-2.5 py-1.5"
          />
        </div>

        <div className="space-y-1">
          <label className="font-semibold text-[#0F172A]">E-mail</label>
          <input
            type="email"
            required
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="w-full rounded-lg border border-[#E3E3E3] px-2.5 py-1.5"
          />
        </div>

        <div className="space-y-1">
          <label className="font-semibold text-[#0F172A]">Téléphone / WhatsApp</label>
          <input
            type="tel"
            required
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="w-full rounded-lg border border-[#E3E3E3] px-2.5 py-1.5 font-mono"
          />
        </div>

        <div className="space-y-1 border-t border-[#E3E3E3] pt-2.5">
          <label className="font-semibold text-[#0F172A]">Libellé formule</label>
          <input
            type="text"
            required
            value={planLabel}
            onChange={(e) => setPlanLabel(e.target.value)}
            className="w-full rounded-lg border border-[#E3E3E3] px-2.5 py-1.5"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="space-y-1">
            <label className="font-semibold text-[#0F172A]">Mois</label>
            <input
              type="number"
              min="1"
              max="36"
              value={durationMonths}
              onChange={(e) => setDurationMonths(e.target.value)}
              className="w-full rounded-lg border border-[#E3E3E3] px-2 py-1.5"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-[#0F172A]">Écrans</label>
            <input
              type="number"
              min="1"
              max="10"
              value={devicesCount}
              onChange={(e) => setDevicesCount(e.target.value)}
              className="w-full rounded-lg border border-[#E3E3E3] px-2 py-1.5"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-[#0F172A]">Total (€)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={totalPrice}
              onChange={(e) => setTotalPrice(e.target.value)}
              className="w-full rounded-lg border border-[#E3E3E3] px-2 py-1.5 font-bold"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="font-semibold text-[#0F172A]">Moyen de paiement</label>
          <select
            value={paymentMethod}
            onChange={(e) => {
              const parsed = orderPaymentMethodSchema.safeParse(e.target.value);
              if (parsed.success) setPaymentMethod(parsed.data);
            }}
            className="w-full rounded-lg border border-[#E3E3E3] bg-white px-2.5 py-1.5"
          >
            <option value="card">Carte Bancaire</option>
            <option value="paypal">PayPal</option>
            <option value="transfer">Virement</option>
            <option value="cash_other">Autre / WhatsApp</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-[#E3E3E3] pt-2.5">
          <div className="space-y-1">
            <label className="font-semibold text-[#0F172A]">Début validité</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-lg border border-[#E3E3E3] px-2 py-1.5"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-[#0F172A]">Fin validité</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full rounded-lg border border-[#E3E3E3] px-2 py-1.5"
            />
          </div>
        </div>

        <label className="flex items-center gap-2 pt-1 text-xs text-[#1E293B]">
          <input
            type="checkbox"
            checked={reminderSent}
            onChange={(e) => setReminderSent(e.target.checked)}
          />
          <span>Relance renouvellement déjà envoyée</span>
        </label>

        {order.notes ? (
          <p className="rounded bg-[#F6F6F7] p-2 text-[#475569]">
            Note initiale : {order.notes}
          </p>
        ) : null}

        {notice ? (
          <p className="rounded bg-[#ECFDF5] p-2 font-semibold text-[#008060]">
            {notice}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-2 font-semibold text-white hover:bg-[#1E293B] disabled:opacity-60"
        >
          <Save className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{saving ? "Mise à jour..." : "Enregistrer ces détails"}</span>
        </button>
      </form>

      <div className="rounded-xl border border-[#FCA5A5] bg-white p-4">
        <p className="text-xs font-bold text-[#991B1B]">Zone sensible</p>
        <p className="mt-1 text-[11px] text-[#475569]">
          Supprimer cette commande recalcule automatiquement le chiffre d&apos;affaires
          du client.
        </p>
        <button
          type="button"
          onClick={() => setDeleteOpen(true)}
          className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEE2E2]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Supprimer la commande #{order.order_number}</span>
        </button>
      </div>

      <ConfirmDeleteModal
        open={deleteOpen}
        title={`Supprimer la commande #${order.order_number} ?`}
        description="Cette action est irréversible. Les statistiques LTV du client seront recalculées automatiquement."
        loading={deleting}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => void handleDeleteOrder()}
      />
    </aside>
  );
}
