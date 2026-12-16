import { NextResponse } from "next/server";
import { z } from "zod";
import {
  CHAT_COOKIE_NAME,
  chatMessageRowSchema,
  extractCookieValue,
  findSessionByVisitorToken,
  getChatSettingsServer,
} from "@/lib/chat-server";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limit";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

const postMessageSchema = z.object({
  message: z.string().trim().min(1).max(2000),
});

async function touchVisitorPresence(
  sessionId: string,
  resetUnreadVisitor: boolean
): Promise<void> {
  const supabase = getSupabaseServerClient();
  const nowIso = new Date().toISOString();
  const payload = resetUnreadVisitor
    ? { unread_visitor_count: 0, visitor_last_seen_at: nowIso }
    : { visitor_last_seen_at: nowIso };
  const res = await supabase.from("chat_sessions").update(payload).eq("id", sessionId);
  if (res.error && resetUnreadVisitor) {
    await supabase
      .from("chat_sessions")
      .update({ unread_visitor_count: 0 })
      .eq("id", sessionId);
  }
}

export async function GET(request: Request) {
  const rawToken = extractCookieValue(
    request.headers.get("cookie"),
    CHAT_COOKIE_NAME
  );
  const session = await findSessionByVisitorToken(rawToken);
  if (!session) {
    return NextResponse.json(
      { error: "Aucune session active." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const supabase = getSupabaseServerClient();
  const [messagesRes, settings] = await Promise.all([
    supabase
      .from("chat_messages")
      .select("*")
      .eq("session_id", session.id)
      .order("created_at", { ascending: true })
      .limit(200),
    getChatSettingsServer(),
    touchVisitorPresence(session.id, session.unread_visitor_count > 0),
  ]);

  const messages = z.array(chatMessageRowSchema).parse(messagesRes.data ?? []);
  return NextResponse.json(
    {
      isOnline: settings.is_online,
      session: {
        id: session.id,
        visitorName: session.visitor_name,
        status: session.status,
      },
      messages,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const rl = checkRateLimit({
    key: `chat-msg:${ip}`,
    limit: 20,
    windowMs: 5 * 60 * 1000,
  });

  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Envoi trop rapide. Patientez un instant." },
      { status: 429 }
    );
  }

  const rawToken = extractCookieValue(
    request.headers.get("cookie"),
    CHAT_COOKIE_NAME
  );
  const session = await findSessionByVisitorToken(rawToken);
  if (!session) {
    return NextResponse.json(
      { error: "Session expirée. Démarrez une nouvelle conversation." },
      { status: 401 }
    );
  }

  try {
    const body: unknown = await request.json();
    const parsed = postMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Message invalide." }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const insertRes = await supabase
      .from("chat_messages")
      .insert({
        session_id: session.id,
        sender_role: "visitor",
        body: parsed.data.message,
      })
      .select("*")
      .single();

    if (insertRes.error || !insertRes.data) {
      return NextResponse.json(
        { error: "Impossible d'envoyer le message." },
        { status: 500 }
      );
    }

    const created = chatMessageRowSchema.parse(insertRes.data);
    const nowIso = new Date().toISOString();
    const baseUpdate = {
      status: "open",
      unread_admin_count: session.unread_admin_count + 1,
      last_message_preview: parsed.data.message.slice(0, 140),
      last_message_at: nowIso,
    };

    const upd = await supabase
      .from("chat_sessions")
      .update({ ...baseUpdate, visitor_last_seen_at: nowIso })
      .eq("id", session.id);

    if (upd.error) {
      await supabase.from("chat_sessions").update(baseUpdate).eq("id", session.id);
    }

    return NextResponse.json({ message: created });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
