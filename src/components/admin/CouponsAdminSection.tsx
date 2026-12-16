"use client";
// CLIENT: Promo codes manager — create, edit, pause/activate and delete with usage counter

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { z } from "zod";
import type { CouponRow } from "@/lib/supabase-server";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";

const resSchema = z.object({ error: z.string().optional() });

function CouponForm({ coupon, onClose }: { coupon: CouponRow | null; onClose: () => void }) {
  const router = useRouter();
  const [code, setCode] = useState(coupon?.code ?? "");
  const [type, setType] = useState<"percent" | "fixed">(coupon?.discount_type ?? "percent");
  const [value, setValue] = useState(String(coupon?.discount_value ?? 10));
  const [minOrder, setMinOrder] = useState(String(coupon?.min_order_eur ?? 0));
  const [maxUses, setMaxUses] = useState(coupon?.max_uses ? String(coupon.max_uses) : "");
  const [expires, setExpires] = useState(coupon?.expires_at ? coupon.expires_at.slice(0, 10) : "");
  const [description, setDescription] = useState(coupon?.description ?? "");
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");
    const payload = {
      code,
      discount_type: type,
      discount_value: Number(value),
      min_order_eur: Number(minOrder) || 0,
      max_uses: maxUses.trim() ? Number(maxUses) : null,
      expires_at: expires ? `${expires}T23:59:59.000Z` : null,
      description,
    };
    try {
      const res = await fetch(coupon ? `/api/admin/coupons/${coupon.id}` : "/api/admin/coupons", {
        method: coupon ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        onClose();
        router.refresh();
        return;
      }
      const json: unknown = await res.json();
      const parsed = resSchema.safeParse(json);
      setErrorMsg((parsed.success ? parsed.data.error : undefined) ?? "Erreur d'enregistrement.");
    } catch {
      setErrorMsg("Erreur réseau.");
    } finally {
      setSaving(false);
    }
  }

  const input = "w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs";
  const label = "block text-xs font-semibold text-[#0F172A]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-3 rounded-xl border border-[#E3E3E3] bg-white p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0F172A]">{coupon ? "Modifier le code promo" : "Nouveau code promo"}</h2>
          <button type="button" onClick={onClose} className="rounded p-1 hover:bg-[#F6F6F7]"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-1">
          <label className={label}>Code (lettres/chiffres, sans espace) *</label>
          <input className={`${input} font-mono uppercase`} required value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="ETE25" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={label}>Type de remise</label>
            <select className={`${input} bg-white`} value={type} onChange={(e) => setType(e.target.value === "fixed" ? "fixed" : "percent")}>
              <option value="percent">Pourcentage (%)</option>
              <option value="fixed">Montant fixe (€)</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className={label}>Valeur *</label>
            <input className={input} type="number" step="0.01" min="0.01" required value={value} onChange={(e) => setValue(e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={label}>Commande minimum (€)</label>
            <input className={input} type="number" min="0" step="0.01" value={minOrder} onChange={(e) => setMinOrder(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className={label}>Limite d&apos;utilisations</label>
            <input className={input} type="number" min="1" value={maxUses} onChange={(e) => setMaxUses(e.target.value)} placeholder="Illimité" />
          </div>
        </div>
        <div className="space-y-1">
          <label className={label}>Date d&apos;expiration (optionnel)</label>
          <input className={input} type="date" value={expires} onChange={(e) => setExpires(e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className={label}>Note interne</label>
          <input className={input} value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        {errorMsg ? <p className="rounded border border-[#FCA5A5] bg-[#FEF2F2] p-2 text-xs text-[#991B1B]">{errorMsg}</p> : null}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-lg border border-[#E3E3E3] px-4 py-2 text-xs font-semibold">Annuler</button>
          <button type="submit" disabled={saving} className="rounded-lg bg-[#008060] px-4 py-2 text-xs font-semibold text-white disabled:opacity-60">
            {saving ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </form>
    </div>
  );
}

export function CouponsAdminSection({ coupons }: { coupons: CouponRow[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<CouponRow | null>(null);
  const [creating, setCreating] = useState(false);
  const [toDelete, setToDelete] = useState<CouponRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function toggle(c: CouponRow) {
    await fetch(`/api/admin/coupons/${c.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !c.active }),
    });
    router.refresh();
  }

  async function confirmDelete() {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/coupons/${toDelete.id}`, { method: "DELETE" });
      setToDelete(null);
      router.refresh();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <section className="rounded-xl border border-[#E3E3E3] bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[#0F172A]">Codes promo</h2>
        <button type="button" onClick={() => setCreating(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-[#008060] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#006E52]">
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Nouveau code</span>
        </button>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E3E3E3] bg-[#F6F6F7] text-[#475569]">
              <th className="px-3 py-2.5">Code</th>
              <th className="px-3 py-2.5">Remise</th>
              <th className="px-3 py-2.5">Min.</th>
              <th className="px-3 py-2.5">Utilisations</th>
              <th className="px-3 py-2.5">Expire</th>
              <th className="px-3 py-2.5">État</th>
              <th className="px-3 py-2.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3E3E3]">
            {coupons.length === 0 ? (
              <tr><td colSpan={7} className="px-3 py-6 text-center text-[#475569]">Aucun code promo.</td></tr>
            ) : (
              coupons.map((c) => (
                <tr key={c.id}>
                  <td className="px-3 py-2.5 font-mono font-bold text-[#008060]">{c.code}</td>
                  <td className="px-3 py-2.5">{c.discount_type === "percent" ? `${c.discount_value} %` : `${c.discount_value} €`}</td>
                  <td className="px-3 py-2.5">{c.min_order_eur} €</td>
                  <td className="px-3 py-2.5">{c.used_count}{c.max_uses ? ` / ${c.max_uses}` : " / ∞"}</td>
                  <td className="px-3 py-2.5">{c.expires_at ? new Date(c.expires_at).toLocaleDateString("fr-FR") : "—"}</td>
                  <td className="px-3 py-2.5">
                    <button type="button" onClick={() => void toggle(c)} className={c.active ? "rounded bg-[#ECFDF5] px-2 py-0.5 font-semibold text-[#008060]" : "rounded bg-[#FFFBEB] px-2 py-0.5 font-semibold text-[#B45309]"}>
                      {c.active ? "Actif" : "En pause"}
                    </button>
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setEditing(c)} className="inline-flex items-center gap-1 font-semibold hover:text-[#008060]"><Pencil className="h-3.5 w-3.5" />Modifier</button>
                      <button type="button" onClick={() => setToDelete(c)} className="inline-flex items-center gap-1 font-semibold text-[#B91C1C]"><Trash2 className="h-3.5 w-3.5" />Supprimer</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {creating ? <CouponForm coupon={null} onClose={() => setCreating(false)} /> : null}
      {editing ? <CouponForm coupon={editing} onClose={() => setEditing(null)} /> : null}
      <ConfirmDeleteModal
        open={toDelete !== null}
        title={`Supprimer le code ${toDelete?.code ?? ""} ?`}
        description="Ce code ne sera plus utilisable. Pour le désactiver temporairement, utilisez plutôt « En pause »."
        loading={deleting}
        onCancel={() => setToDelete(null)}
        onConfirm={() => void confirmDelete()}
      />
    </section>
  );
}
