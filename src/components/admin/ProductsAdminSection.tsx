"use client";
// CLIENT: Products table with edit, show/hide toggle, create and delete (core SEO plans protected)

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Pencil, Plus, Trash2 } from "lucide-react";
import type { ProductRow } from "@/lib/supabase-server";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { ProductFormModal } from "./ProductFormModal";

export function ProductsAdminSection({
  products,
  stats,
}: {
  products: ProductRow[];
  stats: Record<string, { count: number; revenue: number }>;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<ProductRow | null>(null);
  const [creating, setCreating] = useState(false);
  const [toDelete, setToDelete] = useState<ProductRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function toggleActive(p: ProductRow) {
    await fetch(`/api/admin/products/${p.slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !p.is_active }),
    });
    router.refresh();
  }

  async function confirmDelete() {
    if (!toDelete) return;
    setDeleting(true);
    setErrorMsg("");
    try {
      const res = await fetch(`/api/admin/products/${toDelete.slug}`, { method: "DELETE" });
      if (!res.ok) setErrorMsg("Suppression refusée (formule protégée ou introuvable).");
      setToDelete(null);
      router.refresh();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <section className="rounded-xl border border-[#E3E3E3] bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[#0F172A]">Formules &amp; Tarifs</h2>
        <button
          type="button"
          onClick={() => setCreating(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#008060] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#006E52]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Nouvelle formule</span>
        </button>
      </div>
      {errorMsg ? <p className="mt-2 text-xs text-[#991B1B]">{errorMsg}</p> : null}

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E3E3E3] bg-[#F6F6F7] text-[#475569]">
              <th className="px-3 py-2.5">Formule</th>
              <th className="px-3 py-2.5">Prix</th>
              <th className="px-3 py-2.5">Demandes</th>
              <th className="px-3 py-2.5">CA activé</th>
              <th className="px-3 py-2.5">Visible</th>
              <th className="px-3 py-2.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3E3E3]">
            {products.map((p) => {
              const s = stats[p.slug] ?? { count: 0, revenue: 0 };
              return (
                <tr key={p.slug}>
                  <td className="px-3 py-2.5">
                    <span className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
                      {p.is_core_seo ? <Lock className="h-3 w-3 text-[#008060]" aria-label="Protégée SEO" /> : null}
                      {p.short_title}
                    </span>
                    <span className="font-mono text-[10px] text-[#475569]">/{p.slug} · {p.sku}</span>
                  </td>
                  <td className="px-3 py-2.5 font-bold">
                    {p.price_eur} € <span className="font-normal text-[#94A3B8] line-through">{p.compare_at_eur} €</span>
                  </td>
                  <td className="px-3 py-2.5">{s.count}</td>
                  <td className="px-3 py-2.5 font-bold text-[#008060]">{s.revenue.toFixed(2)} €</td>
                  <td className="px-3 py-2.5">
                    <button
                      type="button"
                      onClick={() => void toggleActive(p)}
                      className={
                        p.is_active
                          ? "rounded bg-[#ECFDF5] px-2 py-0.5 font-semibold text-[#008060]"
                          : "rounded bg-[#FEF2F2] px-2 py-0.5 font-semibold text-[#B91C1C]"
                      }
                    >
                      {p.is_active ? "Visible" : "Masquée"}
                    </button>
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setEditing(p)} className="inline-flex items-center gap-1 font-semibold text-[#0F172A] hover:text-[#008060]">
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Modifier
                      </button>
                      {!p.is_core_seo ? (
                        <button type="button" onClick={() => setToDelete(p)} className="inline-flex items-center gap-1 font-semibold text-[#B91C1C]">
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Supprimer
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {creating ? <ProductFormModal product={null} onClose={() => setCreating(false)} /> : null}
      {editing ? <ProductFormModal product={editing} onClose={() => setEditing(null)} /> : null}
      <ConfirmDeleteModal
        open={toDelete !== null}
        title={`Supprimer la formule « ${toDelete?.short_title ?? ""} » ?`}
        description="Cette formule personnalisée disparaîtra du site. Les commandes existantes sont conservées."
        loading={deleting}
        onCancel={() => setToDelete(null)}
        onConfirm={() => void confirmDelete()}
      />
    </section>
  );
}
