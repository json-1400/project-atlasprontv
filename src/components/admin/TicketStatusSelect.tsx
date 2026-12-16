"use client";
// CLIENT: Live ticket status selector calling PATCH /api/admin/tickets/[id]

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ticketStatusSchema, type TicketStatus } from "@/lib/supabase-server";

export function TicketStatusSelect({
  ticketId,
  initialStatus,
}: {
  ticketId: string;
  initialStatus: TicketStatus;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<TicketStatus>(initialStatus);
  const [saving, setSaving] = useState(false);

  async function handleChange(next: TicketStatus) {
    setStatus(next);
    setSaving(true);
    try {
      await fetch(`/api/admin/tickets/${ticketId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <select
      aria-label="Statut du ticket"
      value={status}
      disabled={saving}
      onChange={(e) => {
        const parsed = ticketStatusSchema.safeParse(e.target.value);
        if (parsed.success) void handleChange(parsed.data);
      }}
      className="rounded-lg border border-[#E3E3E3] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]"
    >
      <option value="ouvert">Ouvert</option>
      <option value="en_cours">En cours</option>
      <option value="resolu">Résolu</option>
      <option value="ferme">Fermé</option>
    </select>
  );
}
