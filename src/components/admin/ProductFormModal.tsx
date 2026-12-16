"use client";
// CLIENT: Create/edit product (formule) modal with plain-French fields; core SEO slugs stay locked

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { z } from "zod";
import type { ProductRow } from "@/lib/supabase-server";

const resSchema = z.object({ error: z.string().optional() });

export function ProductFormModal({
  product,
  onClose,
}: {
  product: ProductRow | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const isEdit = product !== null;
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [sku, setSku] = useState(product?.sku ?? "");
  const [name, setName] = useState(product?.name ?? "");
  const [shortTitle, setShortTitle] = useState(product?.short_title ?? "");
  const [badge, setBadge] = useState(product?.badge ?? "");
  const [duration, setDuration] = useState(String(product?.duration_months ?? 12));
  const [devices, setDevices] = useState(String(product?.devices_count ?? 1));
  const [price, setPrice] = useState(String(product?.price_eur ?? 40));
  const [compare, setCompare] = useState(String(product?.compare_at_eur ?? 60));
  const [active, setActive] = useState(product?.is_active ?? true);
  const [summary, setSummary] = useState(product?.summary ?? "");
  const [h1, setH1] = useState(product?.highlight_1 ?? "");
  const [h2, setH2] = useState(product?.highlight_2 ?? "");
  const [h3, setH3] = useState(product?.highlight_3 ?? "");
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");
    const devicesNum = Number(devices) || 1;
    const payload = {
      name,
      short_title: shortTitle,
      badge: badge.trim() ? badge.trim() : isEdit ? null : "",
      duration_months: Number(duration) || 12,
      devices_count: devicesNum,
      price_eur: Number(price) || 1,
      compare_at_eur: Number(compare) || Number(price) || 1,
      is_multi_screen: devicesNum > 1,
      is_active: active,
      summary,
      highlight_1: h1,
      highlight_2: h2,
      highlight_3: h3,
    };
    try {
      const res = await fetch(
        isEdit ? `/api/admin/products/${product.slug}` : "/api/admin/products",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(isEdit ? payload : { ...payload, slug, sku }),
        }
      );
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
      <form
        onSubmit={handleSubmit}
        className="max-h-[92vh] w-full max-w-2xl space-y-3 overflow-y-auto rounded-xl border border-[#E3E3E3] bg-white p-6 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0F172A]">
            {isEdit ? `Modifier la formule « ${product.short_title} »` : "Nouvelle formule"}
          </h2>
          <button type="button" onClick={onClose} className="rounded p-1 hover:bg-[#F6F6F7]">
            <X className="h-4 w-4" />
          </button>
        </div>

        {isEdit && product.is_core_seo ? (
          <p className="rounded-lg border border-[#008060] bg-[#ECFDF5] p-2.5 text-xs text-[#0F172A]">
            🔒 Formule principale protégée SEO : l&apos;adresse <code>/abonnements/{product.slug}</code>{" "}
            ne peut pas être supprimée ni modifiée, mais vous pouvez changer prix, textes ou la masquer.
          </p>
        ) : null}

        {!isEdit ? (
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className={label}>Adresse (slug) *</label>
              <input className={input} required value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="ex. 24-mois" />
            </div>
            <div className="space-y-1">
              <label className={label}>Référence SKU *</label>
              <input className={input} required value={sku} onChange={(e) => setSku(e.target.value)} placeholder="ATLAS-24M-1E" />
            </div>
          </div>
        ) : null}

        <div className="space-y-1">
          <label className={label}>Nom complet *</label>
          <input className={input} required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={label}>Titre court *</label>
            <input className={input} required value={shortTitle} onChange={(e) => setShortTitle(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className={label}>Badge (ex. Le plus choisi)</label>
            <input className={input} value={badge} onChange={(e) => setBadge(e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <div className="space-y-1">
            <label className={label}>Prix TTC (€)</label>
            <input className={input} type="number" min="1" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className={label}>Prix barré (€)</label>
            <input className={input} type="number" min="1" step="0.01" value={compare} onChange={(e) => setCompare(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className={label}>Durée (mois)</label>
            <input className={input} type="number" min="1" max="36" value={duration} onChange={(e) => setDuration(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className={label}>Écrans</label>
            <input className={input} type="number" min="1" max="10" value={devices} onChange={(e) => setDevices(e.target.value)} />
          </div>
        </div>
        <div className="space-y-1">
          <label className={label}>Description *</label>
          <textarea className={input} rows={2} required value={summary} onChange={(e) => setSummary(e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className={label}>3 points forts *</label>
          <input className={input} required value={h1} onChange={(e) => setH1(e.target.value)} />
          <input className={input} required value={h2} onChange={(e) => setH2(e.target.value)} />
          <input className={input} required value={h3} onChange={(e) => setH3(e.target.value)} />
        </div>
        <label className="flex items-center gap-2 text-xs text-[#0F172A]">
          <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
          <span>Formule visible et commandable sur le site</span>
        </label>

        {errorMsg ? (
          <p className="rounded border border-[#FCA5A5] bg-[#FEF2F2] p-2 text-xs text-[#991B1B]">{errorMsg}</p>
        ) : null}

        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className="rounded-lg border border-[#E3E3E3] px-4 py-2 text-xs font-semibold">
            Annuler
          </button>
          <button type="submit" disabled={saving} className="rounded-lg bg-[#008060] px-4 py-2 text-xs font-semibold text-white hover:bg-[#006E52] disabled:opacity-60">
            {saving ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </form>
    </div>
  );
}
