"use client";
// CLIENT: Toggles reminder_sent or sends 1-click Resend renewal reminder email on /admin/renewals

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail } from "lucide-react";
import { z } from "zod";

const resSchema = z.object({
  emailResult: z
    .object({ sent: z.boolean(), error: z.string().optional() })
    .nullable()
    .optional(),
});

export function RenewalReminderButton({
  orderId,
  initialSent,
}: {
  orderId: string;
  initialSent: boolean;
}) {
  const router = useRouter();
  const [sent, setSent] = useState(initialSent);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState("");

  async function toggle() {
    setLoading(true);
    setNote("");
    const next = !sent;
    try {
      const res = await fetch(`/api/admin/renewals/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reminder_sent: next }),
      });
      if (res.ok) {
        setSent(next);
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  }

  async function sendEmailReminder() {
    setLoading(true);
    setNote("");
    try {
      const res = await fetch(`/api/admin/renewals/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sendEmail: true }),
      });
      const json: unknown = await res.json();
      const parsed = resSchema.safeParse(json);
      if (res.ok) {
        setSent(true);
        setNote(
          parsed.success && parsed.data.emailResult?.sent
            ? "E-mail envoyé ✓"
            : "Marqué relancé (Resend off)"
        );
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        disabled={loading}
        onClick={() => void sendEmailReminder()}
        className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#1E293B] disabled:opacity-60"
      >
        <Mail className="h-3 w-3" aria-hidden="true" />
        <span>E-mail J-14</span>
      </button>

      <button
        type="button"
        disabled={loading}
        onClick={() => void toggle()}
        className={
          sent
            ? "rounded-lg border border-[#008060] bg-[#ECFDF5] px-2.5 py-1.5 text-[11px] font-semibold text-[#008060]"
            : "rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-2.5 py-1.5 text-[11px] font-semibold text-[#0F172A] hover:border-[#008060]"
        }
      >
        {sent ? "Relancé ✓" : "Marquer relancé"}
      </button>

      {note ? <span className="text-[10px] text-[#008060]">{note}</span> : null}
    </div>
  );
}
