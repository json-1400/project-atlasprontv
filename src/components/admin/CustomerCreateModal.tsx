"use client";
// CLIENT: Non-coder modal to add a new customer record from /admin/customers

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { z } from "zod";
import { COUNTRY_DIAL_CODES } from "@/lib/whatsapp";

const createdCustomerResSchema = z.object({
  customer: z.object({ id: z.string() }).optional(),
  error: z.string().optional(),
});

export function CustomerCreateModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("FR");
  const [phone, setPhone] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");
    setSaving(true);
    try {
      const res = await fetch("/api/admin/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          countryCode,
          phone,
          adminNotes,
        }),
      });
      const json: unknown = await res.json();
      const parsed = createdCustomerResSchema.parse(json);
      if (!res.ok || !parsed.customer) {
        setErrorMsg(parsed.error ?? "Impossible de créer le client.");
        setSaving(false);
        return;
      }
      setOpen(false);
      router.push(`/admin/customers/${parsed.customer.id}`);
      router.refresh();
    } catch {
      setErrorMsg("Erreur réseau.");
      setSaving(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#008060] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#006E52]"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>Nouveau client</span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-3.5 rounded-xl border border-[#E3E3E3] bg-white p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">
                Ajouter un client
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded p-1 text-[#475569] hover:bg-[#F6F6F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#0F172A]">
                Nom complet *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#0F172A]">
                E-mail *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
              />
            </div>

            <div className="grid grid-cols-5 gap-2">
              <div className="col-span-2 space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">
                  Pays
                </label>
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-full rounded-lg border border-[#E3E3E3] bg-white px-2 py-2 text-xs"
                >
                  {COUNTRY_DIAL_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-3 space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">
                  Téléphone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="06 12 34 56 78"
                  className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#0F172A]">
                Note privée (VIP, matériel TV, préférences...)
              </label>
              <textarea
                rows={2}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
              />
            </div>

            {errorMsg ? (
              <p className="rounded border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-1.5 text-xs text-[#991B1B]">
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
                {saving ? "Enregistrement..." : "Créer le client"}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
