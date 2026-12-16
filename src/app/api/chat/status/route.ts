import { NextResponse } from "next/server";
import {
  CHAT_COOKIE_NAME,
  extractCookieValue,
  findSessionByVisitorToken,
  getChatSettingsServer,
} from "@/lib/chat-server";
import { isSupabaseConfigured } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const settings = await getChatSettingsServer();
  const rawToken = extractCookieValue(
    request.headers.get("cookie"),
    CHAT_COOKIE_NAME
  );
  const session = await findSessionByVisitorToken(rawToken);

  return NextResponse.json(
    {
      configured: isSupabaseConfigured(),
      isOnline: settings.is_online,
      welcomeMessage: settings.welcome_message,
      offlineMessage: settings.offline_message,
      activeSession: session
        ? {
            id: session.id,
            visitorName: session.visitor_name,
            status: session.status,
            unreadVisitorCount: session.unread_visitor_count,
          }
        : null,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
