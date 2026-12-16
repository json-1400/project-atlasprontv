import { NextResponse } from "next/server";
import { z } from "zod";
import {
  listActiveProductsFromDbOrFallback,
  recalculateCustomerStats,
} from "@/lib/catalog-server";
import { sendActivationEmail } from "@/lib/email";
import {
  getSupabaseServerClient,
  isSupabaseConfigured,
  orderPaymentMethodSchema,
  orderRowSchema,
  orderStatusSchema,
} from "@/lib/supabase-server";
import { normalizePhoneToE164 } from "@/lib/whatsapp";

const adminCreateOrderSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  customerEmail: z.string().trim().email().max(150),
  countryCode: z.string().trim().min(2).max(10).default("FR"),
  customerPhone: z.string().trim().min(5).max(30),
  planSlug: z.string().trim().min(1).max(60),
  customPriceEur: z.coerce.number().positive().optional(),
  paymentMethod: orderPaymentMethodSchema.default("card"),
  status: orderStatusSchema.default("nouvelle_demande"),
  activationCode: z.string().trim().max(120).optional().default(""),
  paymentRef: z.string().trim().max(120).optional().default(""),
  adminNotes: z.string().trim().max(2000).optional().default(""),
  sendEmailOnActivate: z.boolean().optional().default(false),
});

function addMonthsIso(start: Date, months: number): string {
  const end = new Date(start.getTime());
  end.setMonth(end.getMonth() + months);
  return end.toISOString();
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const body: unknown = await request.json();
    const parsed = adminCreateOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Veuillez vérifier les champs de la commande." },
        { status: 400 }
      );
    }

    const email = parsed.data.customerEmail.toLowerCase();
    const phoneE164 = parsed.data.customerPhone.startsWith("+")
      ? parsed.data.customerPhone
      : normalizePhoneToE164(parsed.data.countryCode, parsed.data.customerPhone);

    const catalog = await listActiveProductsFromDbOrFallback();
    const plan =
      catalog.find((p) => p.slug === parsed.data.planSlug) ?? catalog[0];
    if (!plan) {
      return NextResponse.json({ error: "Aucune formule disponible." }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const existingCust = await supabase
      .from("customers")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    let customerId: string;
    if (existingCust.data && typeof existingCust.data.id === "string") {
      customerId = existingCust.data.id;
      await supabase
        .from("customers")
        .update({
          full_name: parsed.data.customerName,
          phone_e164: phoneE164,
          last_order_at: new Date().toISOString(),
        })
        .eq("id", customerId);
    } else {
      const createdCust = await supabase
        .from("customers")
        .insert({
          email,
          full_name: parsed.data.customerName,
          phone_e164: phoneE164,
          country_code: parsed.data.countryCode,
          orders_count: 1,
          total_spent_eur: 0,
          last_order_at: new Date().toISOString(),
        })
        .select("id")
        .single();

      if (createdCust.error || !createdCust.data) {
        return NextResponse.json(
          { error: createdCust.error?.message ?? "Erreur création client." },
          { status: 500 }
        );
      }
      customerId = z.object({ id: z.string().uuid() }).parse(createdCust.data).id;
    }

    const finalPrice = parsed.data.customPriceEur ?? plan.priceEur;
    const isActivated = parsed.data.status === "activee";
    const now = new Date();
    const activationStart = isActivated ? now.toISOString() : null;
    const activationEnd = isActivated
      ? addMonthsIso(now, plan.durationMonths)
      : null;

    const insertOrder = await supabase
      .from("orders")
      .insert({
        customer_id: customerId,
        customer_name: parsed.data.customerName,
        customer_email: email,
        customer_phone: phoneE164,
        plan_slug: plan.slug,
        plan_label: plan.shortTitle,
        duration_months: plan.durationMonths,
        devices_count: plan.devicesCount,
        base_price_eur: plan.priceEur,
        discount_eur: Math.max(0, plan.priceEur - finalPrice),
        total_price_eur: finalPrice,
        payment_method: parsed.data.paymentMethod,
        status: parsed.data.status,
        payment_ref: parsed.data.paymentRef || null,
        activation_code: parsed.data.activationCode || null,
        activation_start: activationStart,
        activation_end: activationEnd,
        admin_notes: parsed.data.adminNotes || "Créée manuellement depuis Polaris Admin",
      })
      .select("*")
      .single();

    if (insertOrder.error || !insertOrder.data) {
      return NextResponse.json(
        { error: insertOrder.error?.message ?? "Erreur création commande." },
        { status: 500 }
      );
    }

    const createdOrder = orderRowSchema.parse(insertOrder.data);
    await recalculateCustomerStats(customerId);

    if (
      isActivated &&
      parsed.data.sendEmailOnActivate &&
      createdOrder.activation_code
    ) {
      const endFormatted = createdOrder.activation_end
        ? new Date(createdOrder.activation_end).toLocaleDateString("fr-FR")
        : "";
      await sendActivationEmail(createdOrder.customer_email, {
        orderNumber: createdOrder.order_number,
        customerName: createdOrder.customer_name,
        planLabel: createdOrder.plan_label,
        devicesCount: createdOrder.devices_count,
        activationCode: createdOrder.activation_code,
        activationEndFormatted: endFormatted,
        xtreamHost: null,
        xtreamUsername: null,
        xtreamPassword: null,
        m3uUrl: null,
      });
    }

    return NextResponse.json({ order: createdOrder });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur serveur." },
      { status: 500 }
    );
  }
}
