"use client";
// CLIENT: Admin ticket card — email reply via Resend, internal notes, status, category edit and delete

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send, Trash2 } from "lucide-react";
import { z } from "zod";
import {
  ticketCategorySchema,
  type TicketCategory,
  type TicketRow,
} from "@/lib/supabase-server";
import { buildCustomerWhatsAppUrl } from "@/lib/whatsapp";
import { CannedRepliesPicker } from "./CannedRepliesPicker";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { TicketStatusSelect } from "./TicketStatusSelect";

const resSchema = z.object({
  error: z.string().optional(),
  emailResult: z.object({ sent: z.boolean(), error: z.string().optional() }).nullable().optional(),
});

export function AdminTicketCard({ ticket }: { ticket: TicketRow }) {
  const router = useRouter();
  const [category, setCategory] = useState<TicketCategory>(ticket.category);
  const [notes, setNotes] = useState(ticket.admin_notes ?? "");
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  async function patch(payload: Record<string, unknown>) {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/tickets/${ticket.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json: unknown = await res.json();
      const parsed = resSchema.safeParse(json);
      if (!res.ok) {
        setNotice({ ok: false, text: (parsed.success ? parsed.data.error : undefined) ?? "Erreur." });
        return false;
      }
      if (payload.reply) {
        const sent = parsed.success ? parsed.data.emailResult?.sent : false;
        setNotice(
          sent
            ? { ok: true, text: `E-mail envoyé à ${ticket.customer_email} ✓` }
            : { ok: false, text: "Réponse enregistrée, mais e-mail non envoyé (vérifiez RESEND_API_KEY)." }
        );
        setReply("");
      } else {
        setNotice({ ok: true, text: "Modifications enregistrées ✓" });
      }
      router.refresh();
      return true;
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    try {
      await fetch(`/api/admin/tickets/${ticket.id}`, { method: "DELETE" });
      setDeleteOpen(false);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  const waHref = ticket.customer_phone
    ? buildCustomerWhatsAppUrl(
        ticket.customer_phone,
        `Bonjour ${ticket.customer_name}, suite à votre ticket #${ticket.ticket_number} (${ticket.subject}) : `
      )
    : null;

  return (
    <article className="rounded-xl border border-[#E3E3E3] bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="rounded bg-[#F6F6F7] px-2 py-0.5 text-[11px] font-semibold text-[#0F172A]">
            #{ticket.ticket_number}
            {ticket.order_number ? ` · Cmd #${ticket.order_number}` : ""}
          </span>
          <h2 className="mt-2 text-base font-bold text-[#0F172A]">{ticket.subject}</h2>
          <p className="text-xs text-[#475569]">
            {ticket.customer_name} ({ticket.customer_email}) ·{" "}
            {new Date(ticket.created_at).toLocaleString("fr-FR")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            aria-label="Catégorie"
            value={category}
            onChange={(e) => {
              const p = ticketCategorySchema.safeParse(e.target.value);
              if (p.success) {
                setCategory(p.data);
                void patch({ category: p.data });
              }
            }}
            className="rounded-lg border border-[#E3E3E3] bg-white px-2 py-1.5 text-xs"
          >
            <option value="installation">Installation</option>
            <option value="depannage">Dépannage</option>
            <option value="commande_paiement">Commande &amp; Paiement</option>
            <option value="renouvellement">Prolongation</option>
            <option value="autre">Autre</option>
          </select>
          <TicketStatusSelect ticketId={ticket.id} initialStatus={ticket.status} />
        </div>
      </div>

      <p className="mt-3 whitespace-pre-line rounded-lg bg-[#F6F6F7] p-3 text-xs leading-relaxed text-[#1E293B]">
        {ticket.message}
      </p>

      {ticket.last_reply_message ? (
        <p className="mt-2 whitespace-pre-line rounded-lg border border-[#008060] bg-[#ECFDF5] p-3 text-xs text-[#0F172A]">
          <strong>Dernière réponse envoyée
            {ticket.last_replied_at ? ` (${new Date(ticket.last_replied_at).toLocaleString("fr-FR")})` : ""} :</strong>
          <br />
          {ticket.last_reply_message}
        </p>
      ) : null}

      <div className="mt-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="block text-xs font-semibold text-[#0F172A]">
            Répondre par e-mail au client
          </label>
          <CannedRepliesPicker
            onInsert={(txt) => setReply((prev) => (prev ? `${prev}\n${txt}` : txt))}
          />
        </div>
        <textarea
          rows={3}
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="Votre réponse sera envoyée par e-mail via Resend..."
          className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
        />
        <button
          type="button"
          disabled={busy || reply.trim().length < 2}
          onClick={() => void patch({ reply })}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#008060] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#006E52] disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Envoyer la réponse</span>
        </button>
      </div>

      <div className="mt-3 space-y-1">
        <label className="block text-xs font-semibold text-[#0F172A]">Notes internes (privées)</label>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          onBlur={() => {
            if (notes !== (ticket.admin_notes ?? "")) void patch({ admin_notes: notes });
          }}
          className="w-full rounded-lg border border-[#E3E3E3] px-3 py-2 text-xs"
        />
      </div>

      {notice ? (
        <p className={notice.ok ? "mt-2 text-xs font-semibold text-[#008060]" : "mt-2 text-xs font-semibold text-[#B45309]"}>
          {notice.text}
        </p>
      ) : null}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E3E3] pt-3 text-xs font-semibold">
        <div className="flex gap-4">
          {waHref ? (
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="text-[#008060] hover:underline">
              WhatsApp →
            </a>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setDeleteOpen(true)}
          className="inline-flex items-center gap-1 text-[#B91C1C] hover:underline"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Supprimer
        </button>
      </div>

      <ConfirmDeleteModal
        open={deleteOpen}
        title={`Supprimer le ticket #${ticket.ticket_number} ?`}
        description="Utile pour nettoyer les tickets de test ou de spam. Action irréversible."
        loading={busy}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => void handleDelete()}
      />
    </article>
  );
}
