import { z } from "zod";
import { evaluateCouponServer, type CouponEvaluation } from "./coupons";
import { PLANS, type PlanDefinition } from "./pricing";
import {
  couponRowSchema,
  getSupabaseServerClient,
  isSupabaseConfigured,
  productRowSchema,
  type CouponRow,
  type ProductRow,
} from "./supabase-server";

export function productRowToPlanDefinition(row: ProductRow): PlanDefinition {
  const compare = Math.max(row.compare_at_eur, row.price_eur);
  const discountPercent =
    compare > row.price_eur
      ? Math.round(((compare - row.price_eur) / compare) * 100)
      : 0;
  const monthly = (row.price_eur / Math.max(1, row.duration_months))
    .toFixed(2)
    .replace(".", ",");

  return {
    slug: row.slug,
    sku: row.sku,
    name: row.name,
    shortTitle: row.short_title,
    badge: row.badge,
    durationMonths: row.duration_months,
    devicesCount: row.devices_count,
    priceEur: row.price_eur,
    compareAtEur: compare,
    discountPercent,
    monthlyEquivalentEur: `${monthly} €/mois`,
    imagePath: row.image_path,
    imageAlt: row.image_alt,
    isMultiScreen: row.is_multi_screen,
    summary: row.summary,
    highlights: [row.highlight_1, row.highlight_2, row.highlight_3],
  };
}

export async function listActiveProductsFromDbOrFallback(): Promise<
  readonly PlanDefinition[]
> {
  if (!isSupabaseConfigured()) return PLANS;
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return PLANS;
    const rows = z.array(productRowSchema).safeParse(data);
    if (!rows.success || rows.data.length === 0) return PLANS;
    return rows.data.map(productRowToPlanDefinition);
  } catch {
    return PLANS;
  }
}

export async function getProductBySlugFromDbOrFallback(
  slug: string
): Promise<PlanDefinition | null> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseServerClient();
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();
      if (!error && data) {
        const parsed = productRowSchema.safeParse(data);
        if (parsed.success) return productRowToPlanDefinition(parsed.data);
      }
    } catch {
      // Fall back to static catalog
    }
  }
  return PLANS.find((p) => p.slug === slug) ?? null;
}

export async function listAllProductsForAdmin(): Promise<{
  tableReady: boolean;
  products: ProductRow[];
}> {
  if (!isSupabaseConfigured()) return { tableReady: false, products: [] };
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) return { tableReady: false, products: [] };
    return {
      tableReady: true,
      products: z.array(productRowSchema).parse(data ?? []),
    };
  } catch {
    return { tableReady: false, products: [] };
  }
}

export async function listAllCouponsForAdmin(): Promise<{
  tableReady: boolean;
  coupons: CouponRow[];
}> {
  if (!isSupabaseConfigured()) return { tableReady: false, coupons: [] };
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("coupons")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return { tableReady: false, coupons: [] };
    return {
      tableReady: true,
      coupons: z.array(couponRowSchema).parse(data ?? []),
    };
  } catch {
    return { tableReady: false, coupons: [] };
  }
}

export async function evaluateCouponFromDbOrFallback(
  rawCode: string | undefined | null,
  basePriceEur: number
): Promise<CouponEvaluation> {
  const cleaned = (rawCode ?? "").trim().toUpperCase();
  if (!cleaned) {
    return {
      valid: true,
      normalizedCode: null,
      discountEur: 0,
      finalPriceEur: basePriceEur,
      message: "",
    };
  }

  if (!isSupabaseConfigured()) {
    return evaluateCouponServer(cleaned, basePriceEur);
  }

  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("coupons")
      .select("*")
      .eq("code", cleaned)
      .maybeSingle();

    if (error) {
      return evaluateCouponServer(cleaned, basePriceEur);
    }

    if (!data) {
      return {
        valid: false,
        normalizedCode: null,
        discountEur: 0,
        finalPriceEur: basePriceEur,
        message: "Code promotionnel invalide ou inexistant.",
      };
    }

    const coupon = couponRowSchema.parse(data);
    if (!coupon.active) {
      return {
        valid: false,
        normalizedCode: null,
        discountEur: 0,
        finalPriceEur: basePriceEur,
        message: "Ce code promotionnel est désactivé.",
      };
    }
    if (coupon.expires_at && new Date(coupon.expires_at).getTime() < Date.now()) {
      return {
        valid: false,
        normalizedCode: null,
        discountEur: 0,
        finalPriceEur: basePriceEur,
        message: "Ce code promotionnel a expiré.",
      };
    }
    if (coupon.max_uses !== null && coupon.used_count >= coupon.max_uses) {
      return {
        valid: false,
        normalizedCode: null,
        discountEur: 0,
        finalPriceEur: basePriceEur,
        message: "Ce code promotionnel a atteint sa limite d'utilisations.",
      };
    }
    if (basePriceEur < coupon.min_order_eur) {
      return {
        valid: false,
        normalizedCode: null,
        discountEur: 0,
        finalPriceEur: basePriceEur,
        message: `Ce code s'applique dès ${coupon.min_order_eur} € de commande.`,
      };
    }

    const rawDiscount =
      coupon.discount_type === "fixed"
        ? coupon.discount_value
        : Math.round(basePriceEur * (coupon.discount_value / 100) * 100) / 100;
    const discountEur = Math.min(rawDiscount, Math.max(0, basePriceEur - 1));
    const finalPriceEur = Math.max(
      1,
      Math.round((basePriceEur - discountEur) * 100) / 100
    );

    return {
      valid: true,
      normalizedCode: coupon.code,
      discountEur,
      finalPriceEur,
      message: `Code ${coupon.code} appliqué (-${discountEur} €).`,
    };
  } catch {
    return evaluateCouponServer(cleaned, basePriceEur);
  }
}

export async function incrementCouponUsageIfPresent(
  code: string | null
): Promise<void> {
  if (!code || !isSupabaseConfigured()) return;
  try {
    const supabase = getSupabaseServerClient();
    const { data } = await supabase
      .from("coupons")
      .select("id, used_count")
      .eq("code", code.toUpperCase())
      .maybeSingle();
    if (data && typeof data.id === "string") {
      const current = Number(data.used_count ?? 0);
      await supabase
        .from("coupons")
        .update({ used_count: current + 1 })
        .eq("id", data.id);
    }
  } catch {
    // Non-blocking
  }
}

export async function recalculateCustomerStats(customerId: string): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    const supabase = getSupabaseServerClient();
    const { data } = await supabase
      .from("orders")
      .select("total_price_eur, status, created_at")
      .eq("customer_id", customerId)
      .order("created_at", { ascending: false });

    const rows = z
      .array(
        z.object({
          total_price_eur: z.coerce.number(),
          status: z.string(),
          created_at: z.string(),
        })
      )
      .parse(data ?? []);

    const nonCancelled = rows.filter((r) => r.status !== "annulee");
    const activatedSpent = rows
      .filter((r) => r.status === "activee")
      .reduce((acc, r) => acc + r.total_price_eur, 0);
    const lastOrderAt = rows[0]?.created_at ?? null;

    await supabase
      .from("customers")
      .update({
        orders_count: nonCancelled.length,
        total_spent_eur: activatedSpent,
        last_order_at: lastOrderAt,
      })
      .eq("id", customerId);
  } catch {
    // Non-blocking
  }
}
