import { NextResponse } from "next/server";
import { z } from "zod";
import {
  customerRowSchema,
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase-server";

const updateCustomerSchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  phone_e164: z.string().trim().min(6).max(30),
  country_code: z.string().trim().min(2).max(10),
  admin_notes: z.string().trim().max(2000).optional().default(""),
  tags: z.array(z.string().trim().max(40)).optional(),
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
    const parsed = updateCustomerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Champs client invalides." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const supabase = getSupabaseServerClient();

    const basePayload = {
      full_name: parsed.data.full_name,
      email,
      phone_e164: parsed.data.phone_e164,
      country_code: parsed.data.country_code,
    };

    let res = await supabase
      .from("customers")
      .update({
        ...basePayload,
        admin_notes: parsed.data.admin_notes || null,
        ...(parsed.data.tags !== undefined ? { tags: parsed.data.tags } : {}),
      })
      .eq("id", id)
      .select("*")
      .single();

    if (res.error) {
      res = await supabase
        .from("customers")
        .update(basePayload)
        .eq("id", id)
        .select("*")
        .single();
    }

    if (res.error || !res.data) {
      return NextResponse.json(
        { error: res.error?.message ?? "Impossible de modifier le client." },
        { status: 500 }
      );
    }

    return NextResponse.json({ customer: customerRowSchema.parse(res.data) });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur serveur." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const { id } = await context.params;
    const url = new URL(request.url);
    const cascade = url.searchParams.get("cascade") === "1";

    const supabase = getSupabaseServerClient();
    const ordersCheck = await supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("customer_id", id);

    const linkedOrders = ordersCheck.count ?? 0;
    if (linkedOrders > 0 && !cascade) {
      return NextResponse.json(
        {
          error: `Ce client possède ${linkedOrders} commande(s). Cochez l'option de suppression groupée pour confirmer.`,
          linkedOrders,
        },
        { status: 409 }
      );
    }

    if (linkedOrders > 0 && cascade) {
      const delOrders = await supabase
        .from("orders")
        .delete()
        .eq("customer_id", id);
      if (delOrders.error) {
        return NextResponse.json(
          { error: delOrders.error.message },
          { status: 500 }
        );
      }
    }

    const delCust = await supabase.from("customers").delete().eq("id", id);
    if (delCust.error) {
      return NextResponse.json({ error: delCust.error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur suppression." },
      { status: 500 }
    );
  }
}
