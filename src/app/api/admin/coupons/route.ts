import { NextResponse } from "next/server";
import { z } from "zod";
import {
  couponRowSchema,
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase-server";

const createCouponSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9_-]{2,32}$/),
  discount_type: z.enum(["percent", "fixed"]),
  discount_value: z.coerce.number().positive().max(1000),
  min_order_eur: z.coerce.number().nonnegative().default(0),
  max_uses: z.coerce.number().int().positive().nullable().optional(),
  expires_at: z.string().nullable().optional(),
  active: z.boolean().default(true),
  description: z.string().trim().max(240).optional().default(""),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const body: unknown = await request.json();
    const parsed = createCouponSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Champs du code promo invalides (lettres/chiffres sans espace)." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    if (d.discount_type === "percent" && d.discount_value > 95) {
      return NextResponse.json(
        { error: "Une remise en pourcentage ne peut pas dépasser 95 %." },
        { status: 400 }
      );
    }

    const expiresIso =
      d.expires_at && d.expires_at.trim()
        ? new Date(d.expires_at).toISOString()
        : null;

    const supabase = getSupabaseServerClient();
    const res = await supabase
      .from("coupons")
      .insert({
        code: d.code,
        discount_type: d.discount_type,
        discount_value: d.discount_value,
        min_order_eur: d.min_order_eur,
        max_uses: d.max_uses ?? null,
        expires_at: expiresIso,
        active: d.active,
        description: d.description,
      })
      .select("*")
      .single();

    if (res.error || !res.data) {
      return NextResponse.json(
        { error: res.error?.message ?? "Impossible de créer ce code promo." },
        { status: 500 }
      );
    }

    return NextResponse.json({ coupon: couponRowSchema.parse(res.data) });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur serveur." },
      { status: 500 }
    );
  }
}
