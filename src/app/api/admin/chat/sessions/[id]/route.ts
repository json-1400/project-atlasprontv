import { NextResponse } from "next/server";
import { z } from "zod";
import {
  chatMessageRowSchema,
  chatSessionRowSchema,
  chatSessionStatusSchema,
} from "@/lib/chat-server";
import { sendChatReplyToCustomerEmail } from "@/lib/email";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

const adminReplySchema = z.object({
  message: z.string().trim().min(1).max(2000),
  channel: z.enum(["chat", "email"]).optional().default("chat"),
});

const patchStatusSchema = z.object({
  status: chatSessionStatusSchema,
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const { id } = await context.params;
    const supabase = getSupabaseServerClient();
    const [sessionRes, messagesRes] = await Promise.all([
      supabase.from("chat_sessions").select("*").eq("id", id).maybeSingle(),
      supabase
        .from("chat_messages")
        .select("*")
        .eq("session_id", id)
        .order("created_at", { ascending: true })
        .limit(300),
    ]);

    if (!sessionRes.data) {
      return NextResponse.json({ error: "Session introuvable." }, { status: 404 });
    }

    const session = chatSessionRowSchema.parse(sessionRes.data);
    if (session.unread_admin_count > 0) {
      await supabase
        .from("chat_sessions")
        .update({ unread_admin_count: 0 })
        .eq("id", id);
    }

    const messages = z.array(chatMessageRowSchema).parse(messagesRes.data ?? []);
    return NextResponse.json(
      { session: { ...session, unread_admin_count: 0 }, messages },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json({ error: "Erreur lecture session." }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const { id } = await context.params;
    const body: unknown = await request.json();
    const parsed = adminReplySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Message vide ou trop long." }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const sessionRes = await supabase
      .from("chat_sessions")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (!sessionRes.data) {
      return NextResponse.json({ error: "Session introuvable." }, { status: 404 });
    }
    const session = chatSessionRowSchema.parse(sessionRes.data);

    const savedBody =
      parsed.data.channel === "email"
        ? `[Envoyé par e-mail] ${parsed.data.message}`
        : parsed.data.message;

    const insertRes = await supabase
      .from("chat_messages")
      .insert({
        session_id: id,
        sender_role: "admin",
        body: savedBody,
      })
      .select("*")
      .single();

    if (insertRes.error || !insertRes.data) {
      return NextResponse.json(
        { error: "Impossible d'enregistrer la réponse." },
        { status: 500 }
      );
    }

    const created = chatMessageRowSchema.parse(insertRes.data);
    await supabase
      .from("chat_sessions")
      .update({
        unread_admin_count: 0,
        unread_visitor_count: session.unread_visitor_count + 1,
        last_message_preview: savedBody.slice(0, 140),
        last_message_at: new Date().toISOString(),
      })
      .eq("id", id);

    let emailResult: { sent: boolean; error?: string } | null = null;
    if (parsed.data.channel === "email") {
      const lastVisitorRes = await supabase
        .from("chat_messages")
        .select("body")
        .eq("session_id", id)
        .eq("sender_role", "visitor")
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      const lastQuestion =
        lastVisitorRes.data && typeof lastVisitorRes.data.body === "string"
          ? lastVisitorRes.data.body
          : null;

      emailResult = await sendChatReplyToCustomerEmail(session.visitor_email, {
        visitorName: session.visitor_name,
        lastVisitorQuestion: lastQuestion,
        adminReply: parsed.data.message,
      });
    }

    return NextResponse.json({ message: created, emailResult });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}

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
    const parsed = patchStatusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Statut invalide." }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const { error } = await supabase
      .from("chat_sessions")
      .update({ status: parsed.data.status, unread_admin_count: 0 })
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
