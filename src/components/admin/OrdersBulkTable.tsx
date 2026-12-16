"use client";
// CLIENT: Orders table with multi-select checkboxes and bulk status actions

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { OrderRow, OrderStatus } from "@/lib/supabase-server";

const STATUS_BADGE: Record<string, string> = {
  nouvelle_demande: "bg-[#FFFBEB] text-[#B45309] border-[#F59E0B]",
  lien_envoye: "bg-[#EFF6FF] text-[#1D4ED8] border-[#93C5FD]",
  paiement_recu: "bg-[#ECFDF5] text-[#047857] border-[#6EE7B7]",
  activee: "bg-[#ECFDF5] text-[#008060] border-[#008060]",
  annulee: "bg-[#FEF2F2] text-[#B91C1C] border-[#FCA5A5]",
};

export function OrdersBulkTable({ orders }: { orders: readonly OrderRow[] }) {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const allSelected =
    orders.length > 0 && selectedIds.length === orders.length;

  function toggleAll() {
    setSelectedIds(allSelected ? [] : orders.map((o) => o.id));
  }

  function toggleOne(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function applyBulkStatus(status: OrderStatus) {
    if (selectedIds.length === 0) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/orders/bulk", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderIds: selectedIds, status }),
      });
      if (res.ok) {
        setSelectedIds([]);
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      {selectedIds.length > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#008060] bg-[#ECFDF5] px-4 py-2.5 text-xs">
          <span className="font-bold text-[#0F172A]">
            {selectedIds.length} commande(s) sélectionnée(s)
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => void applyBulkStatus("lien_envoye")}
              className="rounded-lg border border-[#E3E3E3] bg-white px-3 py-1.5 font-semibold text-[#0F172A] hover:border-[#008060]"
            >
              Marquer Lien envoyé
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void applyBulkStatus("paiement_recu")}
              className="rounded-lg border border-[#E3E3E3] bg-white px-3 py-1.5 font-semibold text-[#0F172A] hover:border-[#008060]"
            >
              Marquer Paiement reçu
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void applyBulkStatus("annulee")}
              className="rounded-lg border border-[#FCA5A5] bg-white px-3 py-1.5 font-semibold text-[#B91C1C]"
            >
              Annuler la sélection
            </button>
          </div>
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-[#E3E3E3] bg-white">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E3E3E3] bg-[#F6F6F7] text-[#475569]">
              <th className="w-8 px-3 py-3">
                <input
                  type="checkbox"
                  aria-label="Tout sélectionner"
                  checked={allSelected}
                  onChange={toggleAll}
                />
              </th>
              <th className="px-3 py-3 font-semibold">#</th>
              <th className="px-3 py-3 font-semibold">Date</th>
              <th className="px-3 py-3 font-semibold">Client</th>
              <th className="px-3 py-3 font-semibold">Formule</th>
              <th className="px-3 py-3 font-semibold">Paiement</th>
              <th className="px-3 py-3 font-semibold">Total</th>
              <th className="px-3 py-3 font-semibold">Statut</th>
              <th className="px-3 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3E3E3]">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-[#475569]">
                  Aucune commande ne correspond à ce filtre.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="hover:bg-[#F6F6F7]">
                  <td className="px-3 py-3">
                    <input
                      type="checkbox"
                      aria-label={`Sélectionner commande ${order.order_number}`}
                      checked={selectedIds.includes(order.id)}
                      onChange={() => toggleOne(order.id)}
                    />
                  </td>
                  <td className="px-3 py-3 font-bold text-[#0F172A]">
                    #{order.order_number}
                  </td>
                  <td className="px-3 py-3 text-[#475569]">
                    {new Date(order.created_at).toLocaleDateString("fr-FR")}
                  </td>
                  <td className="px-3 py-3">
                    <span className="block font-semibold text-[#0F172A]">
                      {order.customer_name}
                    </span>
                    <span className="text-[#475569]">{order.customer_email}</span>
                  </td>
                  <td className="px-3 py-3">{order.plan_label}</td>
                  <td className="px-3 py-3 uppercase text-[#475569]">
                    {order.payment_method}
                  </td>
                  <td className="px-3 py-3 font-semibold">
                    {order.total_price_eur} €
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${
                        STATUS_BADGE[order.status] ?? "bg-[#F6F6F7] text-[#0F172A]"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="font-semibold text-[#008060] hover:underline"
                    >
                      Traiter →
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
