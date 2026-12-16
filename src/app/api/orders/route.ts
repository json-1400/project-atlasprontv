import { NextResponse } from "next/server";
import { z } from "zod";
import {
  evaluateCouponFromDbOrFallback,
  incrementCouponUsageIfPresent,
  listActiveProductsFromDbOrFallback,
  recalculateCustomerStats,
} from "@/lib/catalog-server";
import { sendAdminNewOrderAlert, sendOrderConfirmationEmail } from "@/lib/email";
import { resolvePlanForSelection } from "@/lib/pricing";
import { checkRateLimit, extractClientIp, hashClientIp } from "@/lib/rate-limit";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase-server";
import { normalizePhoneToE164 } from "@/lib/whatsapp";

const createOrderSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  countryCode: z.string().trim().min(2).max(10).default("FR"),
  phoneLocal: z.string().trim().min(6).max(25),
  planSlug: z.string().trim().min(1).max(60),
  devicesCount: z.coerce.number().int().min(1).max(10),
  paymentMethod: z.enum(["card", "paypal"]),
  couponCode: z.string().trim().max(32).optional().default(""),
  website: z.string().optional().default(""),
});

const insertedOrderSchema = z.object({
  id: z.string().uuid(),
  order_number: z.coerce.number().int(),
});

async function upsertOrderCustomer(params: {
  email: string;
  fullName: string;
  phoneE164: string;
  countryCode: string;
}): Promise<string> {
  const supabase = getSupabaseServerClient();
  const existing = await supabase
    .from("customers")
    .select("id")
    .eq("email", params.email)
    .maybeSingle();

  if (existing.error) {
    throw new Error(`Erreur lecture client: ${existing.error.message}`);
  }

  if (existing.data) {
    const id = z.object({ id: z.string().uuid() }).parse(existing.data).id;
    await supabase
      .from("customers")
      .update({
        full_name: params.fullName,
        phone_e164: params.phoneE164,
        country_code: params.countryCode,
        last_order_at: new Date().toISOString(),
      })
      .eq("id", id);
    return id;
  }

  const inserted = await supabase
    .from("customers")
    .insert({
      email: params.email,
      full_name: params.fullName,
      phone_e164: params.phoneE164,
      country_code: params.countryCode,
      orders_count: 1,
      total_spent_eur: 0,
      last_order_at: new Date().toISOString(),
    })
    .select("id")
    .single();

  if (inserted.error || !inserted.data) {
    throw new Error(`Erreur création client: ${inserted.error?.message ?? "inconnue"}`);
  }
  return z.object({ id: z.string().uuid() }).parse(inserted.data).id;
}

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const rl = checkRateLimit({
    key: `orders:${ip}`,
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Trop de demandes depuis cette adresse. Patientez 10 minutes." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  try {
    const body: unknown = await request.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Veuillez vérifier vos coordonnées et réessayer." },
        { status: 400 }
      );
    }

    if (parsed.data.website.trim().length > 0) {
      return NextResponse.json({ error: "Requête rejetée." }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Service de commande temporairement indisponible (configuration base de données)." },
        { status: 503 }
      );
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const phoneE164 = normalizePhoneToE164(
      parsed.data.countryCode,
      parsed.data.phoneLocal
    );
    if (phoneE164.length < 8) {
      return NextResponse.json(
        { error: "Numéro de téléphone / WhatsApp invalide." },
        { status: 400 }
      );
    }

    const catalog = await listActiveProductsFromDbOrFallback();
    const plan = resolvePlanForSelection(
      parsed.data.planSlug,
      parsed.data.devicesCount,
      catalog
    );
    const couponEval = await evaluateCouponFromDbOrFallback(
      parsed.data.couponCode,
      plan.priceEur
    );
    if (parsed.data.couponCode && !couponEval.valid) {
      return NextResponse.json({ error: couponEval.message }, { status: 400 });
    }

    const customerId = await upsertOrderCustomer({
      email: normalizedEmail,
      fullName: parsed.data.fullName,
      phoneE164,
      countryCode: parsed.data.countryCode,
    });

    const promoNote = couponEval.normalizedCode
      ? `Code promo appliqué : ${couponEval.normalizedCode} (-${couponEval.discountEur} €)`
      : null;

    const supabase = getSupabaseServerClient();
    const insertRes = await supabase
      .from("orders")
      .insert({
        customer_id: customerId,
        customer_name: parsed.data.fullName,
        customer_email: normalizedEmail,
        customer_phone: phoneE164,
        plan_slug: plan.slug,
        plan_label: plan.shortTitle,
        duration_months: plan.durationMonths,
        devices_count: plan.devicesCount,
        base_price_eur: plan.priceEur,
        discount_eur: couponEval.discountEur,
        total_price_eur: couponEval.finalPriceEur,
        coupon_code: couponEval.normalizedCode,
        payment_method: parsed.data.paymentMethod,
        status: "nouvelle_demande",
        notes: promoNote,
        source_ip_hash: hashClientIp(ip),
      })
      .select("id, order_number")
      .single();

    if (insertRes.error || !insertRes.data) {
      return NextResponse.json(
        { error: "Impossible d'enregistrer votre demande pour le moment." },
        { status: 500 }
      );
    }

    const orderCreated = insertedOrderSchema.parse(insertRes.data);
    await Promise.allSettled([
      incrementCouponUsageIfPresent(couponEval.normalizedCode),
      recalculateCustomerStats(customerId),
    ]);

    const paymentMethodLabel =
      parsed.data.paymentMethod === "paypal" ? "PayPal" : "Carte Bancaire";

    await Promise.allSettled([
      sendOrderConfirmationEmail(normalizedEmail, {
        orderNumber: orderCreated.order_number,
        customerName: parsed.data.fullName,
        planLabel: plan.shortTitle,
        devicesCount: plan.devicesCount,
        paymentMethodLabel,
        totalPriceEur: couponEval.finalPriceEur,
      }),
      sendAdminNewOrderAlert({
        orderId: orderCreated.id,
        orderNumber: orderCreated.order_number,
        customerName: parsed.data.fullName,
        customerEmail: normalizedEmail,
        customerPhone: phoneE164,
        planLabel: plan.shortTitle,
        paymentMethodLabel,
        totalPriceEur: couponEval.finalPriceEur,
        couponCode: couponEval.normalizedCode,
      }),
    ]);

    const search = new URLSearchParams({
      orderId: String(orderCreated.order_number),
      plan: plan.slug,
      devices: String(plan.devicesCount),
    });
    if (couponEval.normalizedCode) {
      search.set("coupon", couponEval.normalizedCode);
    }

    return NextResponse.json({
      orderId: orderCreated.order_number,
      redirectUrl: `/confirmation?${search.toString()}`,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur lors de la commande.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
