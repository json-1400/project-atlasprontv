import { NextResponse } from "next/server";
import { z } from "zod";
import { sendRenewalReminderEmail } from "@/lib/email";
import { getSupabaseServerClient, orderRowSchema } from "@/lib/supabase-server";

const renewalPatchSchema = z.object({
  reminder_sent: z.boolean().optional(),
  sendEmail: z.boolean().optional().default(false),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body: unknown = await request.json();
    const parsed = renewalPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Payload invalide." }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const existing = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (!existing.data) {
      return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
    }
    const order = orderRowSchema.parse(existing.data);

    let emailResult: { sent: boolean; error?: string } | null = null;
    if (parsed.data.sendEmail) {
      const endFormatted = order.activation_end
        ? new Date(order.activation_end).toLocaleDateString("fr-FR")
        : "prochainement";
      emailResult = await sendRenewalReminderEmail(order.customer_email, {
        orderNumber: order.order_number,
        customerName: order.customer_name,
        planLabel: order.plan_label,
        activationEndFormatted: endFormatted,
      });
    }

    const nextSent = parsed.data.sendEmail ? true : Boolean(parsed.data.reminder_sent);
    const { error } = await supabase
      .from("orders")
      .update({
        reminder_sent: nextSent,
        reminder_sent_at: nextSent ? new Date().toISOString() : null,
      })
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true, reminder_sent: nextSent, emailResult });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
