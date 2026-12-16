"use client";
// CLIENT: Modal to create a support ticket manually (phone/WhatsApp request) from /admin/tickets

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { z } from "zod";
import { ticketCategorySchema } from "@/lib/supabase-server";

const resSchema = z.object({ error: z.string().optional() });

export function CreateTicketModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("autre");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");
    const cat = ticketCategorySchema.safeParse(category);
    try {
      const res = await fetch("/api/admin/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
          category: cat.success ? cat.data : "autre",
          subject,
          message,
        }),
      });
      if (res.ok) {
        setOpen(false);
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
        router.refresh();
        return;
      }
      const json: unknown = await res.json();
      const parsed = resSchema.safeParse(json);
      setErrorMsg((parsed.success ? parsed.data.error : undefined) ?? "Erreur de création.");
    } catch {
      setErrorMsg("Erreur réseau.");
    } finally {
      setSaving(false);
    }
  }

  const input = "w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#008060] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#006E52]"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>Nouveau ticket</span>
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4">
          <form onSubmit={handleSubmit} className="w-full max-w-md space-y-3 rounded-xl border border-[#E3E3E3] bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">Créer un ticket</h2>
              <button type="button" onClick={() => setOpen(false)} className="rounded p-1 hover:bg-[#F6F6F7]"><X className="h-4 w-4" /></button>
            </div>
            <input className={input} required placeholder="Nom du client *" value={name} onChange={(e) => setName(e.target.value)} />
            <input className={input} required type="email" placeholder="E-mail *" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className={input} placeholder="Téléphone / WhatsApp" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <select className={`${input} bg-white`} value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="installation">Installation</option>
              <option value="depannage">Dépannage</option>
              <option value="commande_paiement">Commande &amp; Paiement</option>
              <option value="renouvellement">Prolongation</option>
              <option value="autre">Autre</option>
            </select>
            <input className={input} required placeholder="Objet *" value={subject} onChange={(e) => setSubject(e.target.value)} />
            <textarea className={input} required rows={3} placeholder="Message *" value={message} onChange={(e) => setMessage(e.target.value)} />
            {errorMsg ? <p className="rounded border border-[#FCA5A5] bg-[#FEF2F2] p-2 text-xs text-[#991B1B]">{errorMsg}</p> : null}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg border border-[#E3E3E3] px-4 py-2 text-xs font-semibold">Annuler</button>
              <button type="submit" disabled={saving} className="rounded-lg bg-[#008060] px-4 py-2 text-xs font-semibold text-white disabled:opacity-60">
                {saving ? "Création..." : "Créer"}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
