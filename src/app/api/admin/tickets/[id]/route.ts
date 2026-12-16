import { NextResponse } from "next/server";
import { z } from "zod";
import { sendTicketReplyToCustomerEmail } from "@/lib/email";
import {
  getSupabaseServerClient,
  isSupabaseConfigured,
  ticketCategorySchema,
  ticketRowSchema,
  ticketStatusSchema,
} from "@/lib/supabase-server";

const patchTicketSchema = z.object({
  status: ticketStatusSchema.optional(),
  category: ticketCategorySchema.optional(),
  subject: z.string().trim().min(2).max(150).optional(),
  admin_notes: z.string().trim().max(2000).optional(),
  reply: z.string().trim().min(2).max(3000).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const { id } = await context.params;
    const body: unknown = await request.json();
    const parsed = patchTicketSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Données du ticket invalides." }, { status: 400 });
    }

    const d = parsed.data;
    const supabase = getSupabaseServerClient();
    const existing = await supabase.from("tickets").select("*").eq("id", id).maybeSingle();
    if (!existing.data) {
      return NextResponse.json({ error: "Ticket introuvable." }, { status: 404 });
    }
    const ticket = ticketRowSchema.parse(existing.data);

    const payload: Record<string, unknown> = {};
    if (d.status !== undefined) payload.status = d.status;
    if (d.category !== undefined) payload.category = d.category;
    if (d.subject !== undefined) payload.subject = d.subject;
    if (d.admin_notes !== undefined) payload.admin_notes = d.admin_notes || null;

    let emailResult: { sent: boolean; error?: string } | null = null;
    if (d.reply) {
      emailResult = await sendTicketReplyToCustomerEmail(ticket.customer_email, {
        ticketNumber: ticket.ticket_number,
        customerName: ticket.customer_name,
        subject: ticket.subject,
        originalMessage: ticket.message,
        adminReply: d.reply,
      });
      payload.last_reply_message = d.reply;
      payload.last_replied_at = new Date().toISOString();
      if (d.status === undefined && ticket.status === "ouvert") {
        payload.status = "en_cours";
      }
    }

    if (Object.keys(payload).length > 0) {
      let res = await supabase.from("tickets").update(payload).eq("id", id);
      if (res.error && d.reply) {
        const { last_reply_message: _a, last_replied_at: _b, ...fallback } = payload;
        void _a;
        void _b;
        res = await supabase.from("tickets").update(fallback).eq("id", id);
      }
      if (res.error) {
        return NextResponse.json({ error: res.error.message }, { status: 500 });
      }
    }

    return NextResponse.json({ ok: true, emailResult });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur serveur." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }
  try {
    const { id } = await context.params;
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from("tickets").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur suppression." },
      { status: 500 }
    );
  }
}
