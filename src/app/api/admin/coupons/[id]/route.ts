import { NextResponse } from "next/server";
import { z } from "zod";
import {
  couponRowSchema,
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase-server";

const updateCouponSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9_-]{2,32}$/)
    .optional(),
  discount_type: z.enum(["percent", "fixed"]).optional(),
  discount_value: z.coerce.number().positive().max(1000).optional(),
  min_order_eur: z.coerce.number().nonnegative().optional(),
  max_uses: z.coerce.number().int().positive().nullable().optional(),
  expires_at: z.string().nullable().optional(),
  active: z.boolean().optional(),
  description: z.string().trim().max(240).optional(),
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
    const parsed = updateCouponSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Données code promo invalides." }, { status: 400 });
    }

    const d = parsed.data;
    const payload: Record<string, unknown> = {};
    if (d.code !== undefined) payload.code = d.code;
    if (d.discount_type !== undefined) payload.discount_type = d.discount_type;
    if (d.discount_value !== undefined) payload.discount_value = d.discount_value;
    if (d.min_order_eur !== undefined) payload.min_order_eur = d.min_order_eur;
    if (d.max_uses !== undefined) payload.max_uses = d.max_uses;
    if (d.expires_at !== undefined) {
      payload.expires_at =
        d.expires_at && d.expires_at.trim()
          ? new Date(d.expires_at).toISOString()
          : null;
    }
    if (d.active !== undefined) payload.active = d.active;
    if (d.description !== undefined) payload.description = d.description;

    const supabase = getSupabaseServerClient();
    const res = await supabase
      .from("coupons")
      .update(payload)
      .eq("id", id)
      .select("*")
      .single();

    if (res.error || !res.data) {
      return NextResponse.json(
        { error: res.error?.message ?? "Erreur mise à jour code promo." },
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
    const { error } = await supabase.from("coupons").delete().eq("id", id);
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
