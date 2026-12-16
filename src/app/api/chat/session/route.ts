import { NextResponse } from "next/server";
import { z } from "zod";
import {
  CHAT_COOKIE_MAX_AGE,
  CHAT_COOKIE_NAME,
  chatMessageRowSchema,
  chatSessionRowSchema,
  generateVisitorChatToken,
} from "@/lib/chat-server";
import { sendAdminNewChatAlert } from "@/lib/email";
import { checkRateLimit, extractClientIp, hashClientIp } from "@/lib/rate-limit";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase-server";

const startChatSchema = z.object({
  visitorName: z.string().trim().min(2).max(80),
  visitorEmail: z.string().trim().email().max(150),
  visitorPhone: z.string().trim().max(30).optional().default(""),
  pagePath: z.string().trim().max(200).optional().default("/"),
  message: z.string().trim().min(2).max(2000),
  website: z.string().optional().default(""),
});

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const rl = checkRateLimit({
    key: `chat-start:${ip}`,
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Trop de conversations lancées. Patientez quelques minutes." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Le chat en direct est temporairement indisponible." },
      { status: 503 }
    );
  }

  try {
    const body: unknown = await request.json();
    const parsed = startChatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Veuillez renseigner votre nom, votre e-mail et votre message." },
        { status: 400 }
      );
    }

    if (parsed.data.website.trim().length > 0) {
      return NextResponse.json({ error: "Requête rejetée." }, { status: 400 });
    }

    const { rawToken, tokenHash } = generateVisitorChatToken();
    const normalizedEmail = parsed.data.visitorEmail.toLowerCase();
    const preview = parsed.data.message.slice(0, 140);
    const safePath = parsed.data.pagePath.startsWith("/")
      ? parsed.data.pagePath
      : "/";

    const supabase = getSupabaseServerClient();
    const sessionInsert = await supabase
      .from("chat_sessions")
      .insert({
        visitor_token_hash: tokenHash,
        visitor_name: parsed.data.visitorName,
        visitor_email: normalizedEmail,
        visitor_phone: parsed.data.visitorPhone || null,
        page_path: safePath,
        status: "open",
        unread_admin_count: 1,
        unread_visitor_count: 0,
        last_message_preview: preview,
        last_message_at: new Date().toISOString(),
        source_ip_hash: hashClientIp(ip),
      })
      .select("*")
      .single();

    if (sessionInsert.error || !sessionInsert.data) {
      return NextResponse.json(
        { error: "Impossible de démarrer le chat (vérifiez la migration SQL chat)." },
        { status: 500 }
      );
    }

    const session = chatSessionRowSchema.parse(sessionInsert.data);
    const msgInsert = await supabase
      .from("chat_messages")
      .insert({
        session_id: session.id,
        sender_role: "visitor",
        body: parsed.data.message,
      })
      .select("*")
      .single();

    if (msgInsert.error || !msgInsert.data) {
      return NextResponse.json(
        { error: "Impossible d'enregistrer votre message." },
        { status: 500 }
      );
    }

    const firstMessage = chatMessageRowSchema.parse(msgInsert.data);

    await Promise.allSettled([
      sendAdminNewChatAlert({
        sessionId: session.id,
        visitorName: session.visitor_name,
        visitorEmail: session.visitor_email,
        visitorPhone: session.visitor_phone,
        pagePath: session.page_path,
        initialMessage: firstMessage.body,
      }),
    ]);

    const response = NextResponse.json({
      session: {
        id: session.id,
        visitorName: session.visitor_name,
        status: session.status,
      },
      messages: [firstMessage],
    });

    response.cookies.set(CHAT_COOKIE_NAME, rawToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: CHAT_COOKIE_MAX_AGE,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur lors du démarrage du chat." },
      { status: 500 }
    );
  }
}
