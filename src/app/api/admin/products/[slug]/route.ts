import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getSupabaseServerClient,
  isSupabaseConfigured,
  productRowSchema,
} from "@/lib/supabase-server";

const updateProductSchema = z.object({
  name: z.string().trim().min(3).max(140).optional(),
  short_title: z.string().trim().min(2).max(80).optional(),
  badge: z.string().trim().max(40).nullable().optional(),
  duration_months: z.coerce.number().int().min(1).max(36).optional(),
  devices_count: z.coerce.number().int().min(1).max(10).optional(),
  price_eur: z.coerce.number().min(1).max(2000).optional(),
  compare_at_eur: z.coerce.number().min(1).max(3000).optional(),
  is_multi_screen: z.boolean().optional(),
  is_active: z.boolean().optional(),
  summary: z.string().trim().min(5).max(500).optional(),
  highlight_1: z.string().trim().min(3).max(160).optional(),
  highlight_2: z.string().trim().min(3).max(160).optional(),
  highlight_3: z.string().trim().min(3).max(160).optional(),
});

function revalidateStorefrontProductPaths(slug: string) {
  revalidatePath("/");
  revalidatePath("/abonnements");
  revalidatePath("/abonnements/multi-ecrans");
  revalidatePath("/abonnements/prolongation");
  revalidatePath(`/abonnements/${slug}`);
  revalidatePath(`/commande/${slug}`);
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const { slug } = await context.params;
    const body: unknown = await request.json();
    const parsed = updateProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Champs de modification invalides." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const payload: Record<string, unknown> = {};
    if (d.name !== undefined) payload.name = d.name;
    if (d.short_title !== undefined) payload.short_title = d.short_title;
    if (d.badge !== undefined) payload.badge = d.badge ? d.badge : null;
    if (d.duration_months !== undefined) payload.duration_months = d.duration_months;
    if (d.devices_count !== undefined) payload.devices_count = d.devices_count;
    if (d.price_eur !== undefined) payload.price_eur = d.price_eur;
    if (d.compare_at_eur !== undefined) payload.compare_at_eur = d.compare_at_eur;
    if (d.is_multi_screen !== undefined) payload.is_multi_screen = d.is_multi_screen;
    if (d.is_active !== undefined) payload.is_active = d.is_active;
    if (d.summary !== undefined) payload.summary = d.summary;
    if (d.highlight_1 !== undefined) payload.highlight_1 = d.highlight_1;
    if (d.highlight_2 !== undefined) payload.highlight_2 = d.highlight_2;
    if (d.highlight_3 !== undefined) payload.highlight_3 = d.highlight_3;

    const supabase = getSupabaseServerClient();
    const res = await supabase
      .from("products")
      .update(payload)
      .eq("slug", slug)
      .select("*")
      .single();

    if (res.error || !res.data) {
      return NextResponse.json(
        { error: res.error?.message ?? "Erreur mise à jour formule." },
        { status: 500 }
      );
    }

    revalidateStorefrontProductPaths(slug);
    return NextResponse.json({ product: productRowSchema.parse(res.data) });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur serveur." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const { slug } = await context.params;
    const supabase = getSupabaseServerClient();
    const existing = await supabase
      .from("products")
      .select("is_core_seo")
      .eq("slug", slug)
      .maybeSingle();

    if (!existing.data) {
      return NextResponse.json({ error: "Formule introuvable." }, { status: 404 });
    }

    if (existing.data.is_core_seo === true) {
      return NextResponse.json(
        {
          error:
            "Cette formule principale est protégée pour le référencement Google. Vous pouvez modifier son prix ou la désactiver.",
        },
        { status: 403 }
      );
    }

    const delRes = await supabase.from("products").delete().eq("slug", slug);
    if (delRes.error) {
      return NextResponse.json({ error: delRes.error.message }, { status: 500 });
    }

    revalidateStorefrontProductPaths(slug);
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur suppression." },
      { status: 500 }
    );
  }
}
