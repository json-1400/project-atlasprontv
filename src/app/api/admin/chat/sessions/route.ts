import { NextResponse } from "next/server";
import { z } from "zod";
import {
  chatSessionRowSchema,
  chatSessionStatusSchema,
  getChatSettingsServer,
} from "@/lib/chat-server";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const settings = await getChatSettingsServer();
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { configured: false, isOnline: settings.is_online, sessions: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const url = new URL(request.url);
    const statusParam = url.searchParams.get("status") ?? "open";
    const parsedStatus = chatSessionStatusSchema.safeParse(statusParam);
    const filterStatus = parsedStatus.success ? parsedStatus.data : "open";

    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("chat_sessions")
      .select("*")
      .eq("status", filterStatus)
      .order("last_message_at", { ascending: false })
      .limit(100);

    if (error) {
      return NextResponse.json(
        { configured: true, isOnline: settings.is_online, sessions: [], error: error.message },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    const sessions = z.array(chatSessionRowSchema).parse(data ?? []);
    return NextResponse.json(
      { configured: true, isOnline: settings.is_online, sessions },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { configured: true, isOnline: settings.is_online, sessions: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}
