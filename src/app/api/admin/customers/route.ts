import { NextResponse } from "next/server";
import { z } from "zod";
import {
  customerRowSchema,
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase-server";
import { normalizePhoneToE164 } from "@/lib/whatsapp";

const createCustomerSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  countryCode: z.string().trim().min(2).max(10).default("FR"),
  phone: z.string().trim().min(5).max(30),
  adminNotes: z.string().trim().max(2000).optional().default(""),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const body: unknown = await request.json();
    const parsed = createCustomerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Veuillez vérifier le nom, l'e-mail et le téléphone." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const phoneE164 = parsed.data.phone.startsWith("+")
      ? parsed.data.phone
      : normalizePhoneToE164(parsed.data.countryCode, parsed.data.phone);

    const supabase = getSupabaseServerClient();
    const existing = await supabase
      .from("customers")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (existing.data) {
      return NextResponse.json(
        { error: "Un client avec cet e-mail existe déjà." },
        { status: 409 }
      );
    }

    const baseInsert = {
      email,
      full_name: parsed.data.fullName,
      phone_e164: phoneE164,
      country_code: parsed.data.countryCode,
      orders_count: 0,
      total_spent_eur: 0,
    };

    let insertRes = await supabase
      .from("customers")
      .insert({
        ...baseInsert,
        admin_notes: parsed.data.adminNotes || null,
      })
      .select("*")
      .single();

    if (insertRes.error) {
      insertRes = await supabase
        .from("customers")
        .insert(baseInsert)
        .select("*")
        .single();
    }

    if (insertRes.error || !insertRes.data) {
      return NextResponse.json(
        { error: insertRes.error?.message ?? "Erreur création client." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      customer: customerRowSchema.parse(insertRes.data),
    });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur serveur." },
      { status: 500 }
    );
  }
}
