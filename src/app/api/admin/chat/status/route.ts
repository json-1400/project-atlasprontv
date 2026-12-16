import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase-server";

const statusPatchSchema = z.object({
  is_online: z.boolean(),
});

export async function PATCH(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const body: unknown = await request.json();
    const parsed = statusPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Paramètre invalide." }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from("chat_settings").upsert(
      {
        id: 1,
        is_online: parsed.data.is_online,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, isOnline: parsed.data.is_online });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
