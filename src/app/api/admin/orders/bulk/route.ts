import { NextResponse } from "next/server";
import { z } from "zod";
import { recalculateCustomerStats } from "@/lib/catalog-server";
import { logOrderEvent } from "@/lib/crm-server";
import { getSupabaseServerClient, isSupabaseConfigured, orderStatusSchema } from "@/lib/supabase-server";

const bulkPatchSchema = z.object({
  orderIds: z.array(z.string().uuid()).min(1).max(100),
  status: orderStatusSchema,
});

export async function PATCH(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }

  try {
    const body: unknown = await request.json();
    const parsed = bulkPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Sélection ou statut invalide." }, { status: 400 });
    }

    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("orders")
      .update({ status: parsed.data.status })
      .in("id", parsed.data.orderIds)
      .select("id, customer_id");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const rows = z
      .array(z.object({ id: z.string().uuid(), customer_id: z.string().uuid() }))
      .parse(data ?? []);

    const uniqueCustomerIds = Array.from(new Set(rows.map((r) => r.customer_id)));
    await Promise.allSettled([
      ...uniqueCustomerIds.map((cid) => recalculateCustomerStats(cid)),
      ...rows.map((r) =>
        logOrderEvent({
          orderId: r.id,
          eventType: "bulk_status",
          summary: `Statut mis à jour en masse → ${parsed.data.status}`,
        })
      ),
    ]);

    return NextResponse.json({ ok: true, updatedCount: rows.length });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur serveur." },
      { status: 500 }
    );
  }
}
