import { NextResponse } from "next/server";
import { z } from "zod";
import { recalculateCustomerStats } from "@/lib/catalog-server";
import { logOrderEvent } from "@/lib/crm-server";
import { sendActivationEmail, sendPaymentLinkEmail } from "@/lib/email";
import {
  getSupabaseServerClient,
  orderPaymentMethodSchema,
  orderRowSchema,
  orderStatusSchema,
} from "@/lib/supabase-server";

const updateOrderSchema = z.object({
  status: orderStatusSchema.optional(),
  payment_ref: z.string().trim().max(120).optional(),
  payment_url: z.string().trim().max(500).optional(),
  activation_code: z.string().trim().max(120).optional(),
  xtream_host: z.string().trim().max(255).optional(),
  xtream_username: z.string().trim().max(120).optional(),
  xtream_password: z.string().trim().max(120).optional(),
  m3u_url: z.string().trim().max(500).optional(),
  admin_notes: z.string().trim().max(2000).optional(),
  activateAndEmail: z.boolean().optional().default(false),
  sendPaymentLinkEmail: z.boolean().optional().default(false),
  customer_name: z.string().trim().min(2).max(100).optional(),
  customer_email: z.string().trim().email().max(150).optional(),
  customer_phone: z.string().trim().min(5).max(30).optional(),
  plan_slug: z.string().trim().min(1).max(60).optional(),
  plan_label: z.string().trim().min(1).max(120).optional(),
  duration_months: z.coerce.number().int().min(1).max(36).optional(),
  devices_count: z.coerce.number().int().min(1).max(10).optional(),
  total_price_eur: z.coerce.number().nonnegative().optional(),
  payment_method: orderPaymentMethodSchema.optional(),
  activation_start: z.string().nullable().optional(),
  activation_end: z.string().nullable().optional(),
  reminder_sent: z.boolean().optional(),
});

function addMonthsIso(start: Date, months: number): string {
  const end = new Date(start.getTime());
  end.setMonth(end.getMonth() + months);
  return end.toISOString();
}

function parseOptionalDateIso(val: string | null | undefined): string | null | undefined {
  if (val === undefined) return undefined;
  if (val === null || val.trim() === "") return null;
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body: unknown = await request.json();
    const parsed = updateOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Données de mise à jour invalides." }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const existingRes = await supabase.from("orders").select("*").eq("id", id).maybeSingle();
    if (!existingRes.data) {
      return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
    }

    const current = orderRowSchema.parse(existingRes.data);
    const d = parsed.data;
    const shouldActivate = d.activateAndEmail;
    const shouldSendPayLink = d.sendPaymentLinkEmail;
    const nextCode = d.activation_code !== undefined ? d.activation_code : (current.activation_code ?? "");
    const nextPayUrl = d.payment_url !== undefined ? d.payment_url : (current.payment_url ?? "");

    if (shouldActivate && !nextCode) {
      return NextResponse.json({ error: "Saisissez le code d'activation avant d'activer." }, { status: 400 });
    }
    if (shouldSendPayLink && !nextPayUrl.startsWith("http")) {
      return NextResponse.json({ error: "Saisissez un lien de paiement valide (https://...)." }, { status: 400 });
    }

    const now = new Date();
    const nextDuration = d.duration_months ?? current.duration_months;
    const nextStatus = shouldActivate
      ? "activee"
      : shouldSendPayLink
        ? "lien_envoye"
        : (d.status ?? current.status);

    const parsedStart = parseOptionalDateIso(d.activation_start);
    const parsedEnd = parseOptionalDateIso(d.activation_end);
    const activationStart =
      parsedStart !== undefined
        ? parsedStart
        : shouldActivate && !current.activation_start
          ? now.toISOString()
          : current.activation_start;
    const activationEnd =
      parsedEnd !== undefined
        ? parsedEnd
        : shouldActivate && !current.activation_end
          ? addMonthsIso(now, nextDuration)
          : current.activation_end;

    const payload: Record<string, unknown> = {
      status: nextStatus,
      activation_start: activationStart,
      activation_end: activationEnd,
    };
    if (d.payment_ref !== undefined) payload.payment_ref = d.payment_ref || null;
    if (d.payment_url !== undefined) payload.payment_url = d.payment_url || null;
    if (d.activation_code !== undefined) payload.activation_code = d.activation_code || null;
    if (d.xtream_host !== undefined) payload.xtream_host = d.xtream_host || null;
    if (d.xtream_username !== undefined) payload.xtream_username = d.xtream_username || null;
    if (d.xtream_password !== undefined) payload.xtream_password = d.xtream_password || null;
    if (d.m3u_url !== undefined) payload.m3u_url = d.m3u_url || null;
    if (d.admin_notes !== undefined) payload.admin_notes = d.admin_notes || null;
    if (d.customer_name !== undefined) payload.customer_name = d.customer_name;
    if (d.customer_email !== undefined) payload.customer_email = d.customer_email.toLowerCase();
    if (d.customer_phone !== undefined) payload.customer_phone = d.customer_phone;
    if (d.plan_slug !== undefined) payload.plan_slug = d.plan_slug;
    if (d.plan_label !== undefined) payload.plan_label = d.plan_label;
    if (d.duration_months !== undefined) payload.duration_months = d.duration_months;
    if (d.devices_count !== undefined) payload.devices_count = d.devices_count;
    if (d.total_price_eur !== undefined) payload.total_price_eur = d.total_price_eur;
    if (d.payment_method !== undefined) payload.payment_method = d.payment_method;
    if (d.reminder_sent !== undefined) {
      payload.reminder_sent = d.reminder_sent;
      payload.reminder_sent_at = d.reminder_sent ? now.toISOString() : null;
    }

    let updateRes = await supabase.from("orders").update(payload).eq("id", id).select("*").single();
    if (updateRes.error && "payment_url" in payload) {
      const { payment_url: _u, ...fallback } = payload;
      void _u;
      updateRes = await supabase.from("orders").update(fallback).eq("id", id).select("*").single();
    }
    if (updateRes.error || !updateRes.data) {
      return NextResponse.json({ error: updateRes.error?.message ?? "Erreur sauvegarde." }, { status: 500 });
    }

    const updatedOrder = orderRowSchema.parse(updateRes.data);
    await recalculateCustomerStats(updatedOrder.customer_id);

    let emailResult: { sent: boolean; error?: string } | null = null;
    if (shouldSendPayLink && nextPayUrl) {
      emailResult = await sendPaymentLinkEmail(updatedOrder.customer_email, {
        orderNumber: updatedOrder.order_number,
        customerName: updatedOrder.customer_name,
        planLabel: updatedOrder.plan_label,
        totalPriceEur: updatedOrder.total_price_eur,
        paymentUrl: nextPayUrl,
      });
      await logOrderEvent({
        orderId: updatedOrder.id,
        eventType: "payment_link_sent",
        summary: `Lien de paiement envoyé par e-mail (${emailResult.sent ? "Resend OK" : "échec Resend"})`,
      });
    } else if (shouldActivate && updatedOrder.activation_code) {
      const endFormatted = updatedOrder.activation_end
        ? new Date(updatedOrder.activation_end).toLocaleDateString("fr-FR")
        : "";
      emailResult = await sendActivationEmail(updatedOrder.customer_email, {
        orderNumber: updatedOrder.order_number,
        customerName: updatedOrder.customer_name,
        planLabel: updatedOrder.plan_label,
        devicesCount: updatedOrder.devices_count,
        activationCode: updatedOrder.activation_code,
        activationEndFormatted: endFormatted,
        xtreamHost: updatedOrder.xtream_host,
        xtreamUsername: updatedOrder.xtream_username,
        xtreamPassword: updatedOrder.xtream_password,
        m3uUrl: updatedOrder.m3u_url,
      });
      await logOrderEvent({
        orderId: updatedOrder.id,
        eventType: "activated_email_sent",
        summary: `Commande activée (code ${updatedOrder.activation_code}) — E-mail ${emailResult.sent ? "envoyé" : "non envoyé"}`,
      });
    } else if (nextStatus !== current.status) {
      await logOrderEvent({
        orderId: updatedOrder.id,
        eventType: "status_changed",
        summary: `Statut changé : ${current.status} → ${nextStatus}`,
      });
    }

    return NextResponse.json({ order: updatedOrder, emailResult });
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
  try {
    const { id } = await context.params;
    const supabase = getSupabaseServerClient();
    const existingRes = await supabase.from("orders").select("customer_id").eq("id", id).maybeSingle();
    if (!existingRes.data) {
      return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
    }
    const customerId = z.object({ customer_id: z.string().uuid() }).parse(existingRes.data).customer_id;
    const delRes = await supabase.from("orders").delete().eq("id", id);
    if (delRes.error) {
      return NextResponse.json({ error: delRes.error.message }, { status: 500 });
    }
    await recalculateCustomerStats(customerId);
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur suppression." },
      { status: 500 }
    );
  }
}
