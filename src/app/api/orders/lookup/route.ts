import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limit";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase-server";

const lookupSchema = z.object({
  orderNumber: z.coerce.number().int().positive(),
  email: z.string().trim().email().max(150),
});

const safeOrderLookupRow = z.object({
  order_number: z.coerce.number().int(),
  plan_label: z.string(),
  devices_count: z.coerce.number().int(),
  total_price_eur: z.coerce.number(),
  status: z.enum([
    "nouvelle_demande",
    "lien_envoye",
    "paiement_recu",
    "activee",
    "annulee",
  ]),
  created_at: z.string(),
  activation_end: z.string().nullable(),
});

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const rl = checkRateLimit({
    key: `lookup:${ip}`,
    limit: 12,
    windowMs: 10 * 60 * 1000,
  });

  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Trop de recherches effectuées. Patientez quelques minutes." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  try {
    const body: unknown = await request.json();
    const parsed = lookupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Numéro de commande ou adresse e-mail invalide." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Service de suivi indisponible pour le moment." },
        { status: 503 }
      );
    }

    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("orders")
      .select(
        "order_number, plan_label, devices_count, total_price_eur, status, created_at, activation_end"
      )
      .eq("order_number", parsed.data.orderNumber)
      .eq("customer_email", parsed.data.email.toLowerCase())
      .maybeSingle();

    if (error) {
      return NextResponse.json(
        { error: "Impossible de consulter la commande." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "Aucune commande trouvée avec ce numéro et cet e-mail." },
        { status: 404 }
      );
    }

    const order = safeOrderLookupRow.parse(data);
    return NextResponse.json({ order });
  } catch {
    return NextResponse.json(
      { error: "Requête invalide." },
      { status: 400 }
    );
  }
}
