"use client";
// CLIENT: Customer profile editor and cascade-safe deletion dialog on /admin/customers/[id]

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle, Save, Trash2 } from "lucide-react";
import { z } from "zod";
import type { CustomerRow } from "@/lib/supabase-server";
import { CRM_CUSTOMER_TAGS } from "@/lib/crm-server";
import { buildCustomerWhatsAppUrl, COUNTRY_DIAL_CODES } from "@/lib/whatsapp";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";

const errResSchema = z.object({ error: z.string().optional() });

export function CustomerProfileEditor({
  customer,
  ordersCount,
}: {
  customer: CustomerRow;
  ordersCount: number;
}) {
  const router = useRouter();
  const [fullName, setFullName] = useState(customer.full_name);
  const [email, setEmail] = useState(customer.email);
  const [phoneE164, setPhoneE164] = useState(customer.phone_e164);
  const [countryCode, setCountryCode] = useState(customer.country_code);
  const [adminNotes, setAdminNotes] = useState(customer.admin_notes ?? "");
  const [tags, setTags] = useState<string[]>(customer.tags ?? []);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [cascadeOrders, setCascadeOrders] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setFeedback("");
    setErrorMsg("");
    try {
      const res = await fetch(`/api/admin/customers/${customer.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone_e164: phoneE164,
          country_code: countryCode,
          admin_notes: adminNotes,
          tags,
        }),
      });
      if (res.ok) {
        setFeedback("Profil client enregistré ✓");
        router.refresh();
      } else {
        const json: unknown = await res.json();
        const parsed = errResSchema.safeParse(json);
        setErrorMsg(
          (parsed.success ? parsed.data.error : undefined) ?? "Erreur sauvegarde."
        );
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    setErrorMsg("");
    try {
      const res = await fetch(
        `/api/admin/customers/${customer.id}?cascade=${cascadeOrders ? "1" : "0"}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        router.push("/admin/customers");
        router.refresh();
        return;
      }
      const json: unknown = await res.json();
      const parsed = errResSchema.safeParse(json);
      setErrorMsg(
        (parsed.success ? parsed.data.error : undefined) ?? "Suppression refusée."
      );
      setDeleteOpen(false);
    } finally {
      setDeleting(false);
    }
  }

  const waHref = buildCustomerWhatsAppUrl(
    phoneE164,
    `Bonjour ${fullName}, message de l'équipe ATLASPRONTV.`
  );

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleSave}
        className="space-y-3.5 rounded-xl border border-[#E3E3E3] bg-white p-5 text-xs"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0F172A]">Coordonnées &amp; Notes</h2>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-[#008060] bg-[#ECFDF5] px-2.5 py-1.5 font-semibold text-[#008060]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="space-y-1">
          <label className="font-semibold text-[#0F172A]">Nom complet</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2"
          />
        </div>

        <div className="space-y-1">
          <label className="font-semibold text-[#0F172A]">Adresse e-mail</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="space-y-1">
            <label className="font-semibold text-[#0F172A]">Pays</label>
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="w-full rounded-lg border border-[#E3E3E3] bg-white px-2 py-2"
            >
              {COUNTRY_DIAL_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>
          </div>
          <div className="col-span-2 space-y-1">
            <label className="font-semibold text-[#0F172A]">Téléphone E.164</label>
            <input
              type="tel"
              required
              value={phoneE164}
              onChange={(e) => setPhoneE164(e.target.value)}
              className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 font-mono"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="font-semibold text-[#0F172A]">Tags CRM</label>
          <div className="flex flex-wrap gap-1.5">
            {CRM_CUSTOMER_TAGS.map((tag) => {
              const active = tags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() =>
                    setTags((prev) =>
                      prev.includes(tag)
                        ? prev.filter((t) => t !== tag)
                        : [...prev, tag]
                    )
                  }
                  className={
                    active
                      ? "rounded-full border border-[#008060] bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-semibold text-[#008060]"
                      : "rounded-full border border-[#E3E3E3] bg-[#F6F6F7] px-2.5 py-1 text-[11px] font-medium text-[#475569]"
                  }
                >
                  {active ? `✓ ${tag}` : `+ ${tag}`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1">
          <label className="font-semibold text-[#0F172A]">
            Notes internes (équipements TV, préférences, VIP...)
          </label>
          <textarea
            rows={3}
            value={adminNotes}
            onChange={(e) => setAdminNotes(e.target.value)}
            placeholder="Ex. Client fidèle, possède une TV LG webOS avec IBO Player"
            className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2"
          />
        </div>

        {feedback ? (
          <p className="rounded bg-[#ECFDF5] p-2 font-semibold text-[#008060]">
            {feedback}
          </p>
        ) : null}
        {errorMsg ? (
          <p className="rounded bg-[#FEF2F2] p-2 text-[#991B1B]">{errorMsg}</p>
        ) : null}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#008060] px-4 py-2.5 font-semibold text-white hover:bg-[#006E52] disabled:opacity-60"
        >
          <Save className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{saving ? "Sauvegarde..." : "Enregistrer le client"}</span>
        </button>
      </form>

      <div className="rounded-xl border border-[#FCA5A5] bg-white p-4 text-xs">
        <p className="font-bold text-[#991B1B]">Supprimer ce client</p>
        <button
          type="button"
          onClick={() => setDeleteOpen(true)}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-1.5 font-semibold text-[#B91C1C]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Supprimer la fiche client</span>
        </button>
      </div>

      <ConfirmDeleteModal
        open={deleteOpen}
        title={`Supprimer ${customer.full_name} ?`}
        description={
          ordersCount > 0
            ? `Attention : ce client possède ${ordersCount} commande(s) enregistrée(s).`
            : "Cette fiche client ne contient aucune commande et sera supprimée définitivement."
        }
        extraContent={
          ordersCount > 0 ? (
            <label className="flex items-center gap-2 rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] p-2.5 text-xs font-semibold text-[#991B1B]">
              <input
                type="checkbox"
                checked={cascadeOrders}
                onChange={(e) => setCascadeOrders(e.target.checked)}
              />
              <span>
                Supprimer aussi ses {ordersCount} commande(s) associée(s)
              </span>
            </label>
          ) : undefined
        }
        loading={deleting}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
}
