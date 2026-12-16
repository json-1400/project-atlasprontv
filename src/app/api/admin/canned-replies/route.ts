import { NextResponse } from "next/server";
import { z } from "zod";
import { listCannedReplies } from "@/lib/crm-server";
import {
  cannedReplyRowSchema,
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

const createReplySchema = z.object({
  title: z.string().trim().min(2).max(80),
  body: z.string().trim().min(5).max(1500),
});

export async function GET() {
  const replies = await listCannedReplies();
  return NextResponse.json(
    { replies },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }
  try {
    const body: unknown = await request.json();
    const parsed = createReplySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Titre ou texte invalide." }, { status: 400 });
    }
    const supabase = getSupabaseServerClient();
    const res = await supabase
      .from("canned_replies")
      .insert({ title: parsed.data.title, body: parsed.data.body })
      .select("*")
      .single();

    if (res.error || !res.data) {
      return NextResponse.json(
        { error: res.error?.message ?? "Erreur création modèle." },
        { status: 500 }
      );
    }
    return NextResponse.json({ reply: cannedReplyRowSchema.parse(res.data) });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur serveur." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }
  const url = new URL(request.url);
  const id = url.searchParams.get("id") ?? "";
  if (!id) {
    return NextResponse.json({ error: "ID manquant." }, { status: 400 });
  }
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("canned_replies").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
