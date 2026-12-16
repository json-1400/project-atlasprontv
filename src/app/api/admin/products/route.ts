import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getSupabaseServerClient,
  isSupabaseConfigured,
  productRowSchema,
} from "@/lib/supabase-server";

const createProductSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]{2,50}$/),
  sku: z.string().trim().min(2).max(40),
  name: z.string().trim().min(3).max(140),
  short_title: z.string().trim().min(2).max(80),
  badge: z.string().trim().max(40).optional().default(""),
  duration_months: z.coerce.number().int().min(1).max(36),
  devices_count: z.coerce.number().int().min(1).max(10),
  price_eur: z.coerce.number().min(1).max(2000),
  compare_at_eur: z.coerce.number().min(1).max(3000),
  is_multi_screen: z.boolean().default(false),
  is_active: z.boolean().default(true),
  summary: z.string().trim().min(5).max(500),
  highlight_1: z.string().trim().min(3).max(160),
  highlight_2: z.string().trim().min(3).max(160),
  highlight_3: z.string().trim().min(3).max(160),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const body: unknown = await request.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Champs formule invalides (vérifiez l'URL slug en minuscules et tirets)." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const supabase = getSupabaseServerClient();
    const imagePath = d.is_multi_screen
      ? "/images/plans/2-ecrans.webp"
      : "/images/plans/12-mois.webp";

    const res = await supabase
      .from("products")
      .insert({
        slug: d.slug,
        sku: d.sku.toUpperCase(),
        name: d.name,
        short_title: d.short_title,
        badge: d.badge || null,
        duration_months: d.duration_months,
        devices_count: d.devices_count,
        price_eur: d.price_eur,
        compare_at_eur: Math.max(d.compare_at_eur, d.price_eur),
        image_path: imagePath,
        image_alt: d.name,
        is_multi_screen: d.is_multi_screen,
        is_active: d.is_active,
        is_core_seo: false,
        sort_order: 20,
        summary: d.summary,
        highlight_1: d.highlight_1,
        highlight_2: d.highlight_2,
        highlight_3: d.highlight_3,
      })
      .select("*")
      .single();

    if (res.error || !res.data) {
      return NextResponse.json(
        { error: res.error?.message ?? "Impossible de créer la formule." },
        { status: 500 }
      );
    }

    revalidatePath("/");
    revalidatePath("/abonnements");
    revalidatePath(`/abonnements/${d.slug}`);

    return NextResponse.json({ product: productRowSchema.parse(res.data) });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur serveur." },
      { status: 500 }
    );
  }
}
