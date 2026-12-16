import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getSupabaseServerClient,
  isSupabaseConfigured,
  ticketCategorySchema,
} from "@/lib/supabase-server";

const createTicketSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  customerEmail: z.string().trim().email().max(150),
  customerPhone: z.string().trim().max(30).optional().default(""),
  category: ticketCategorySchema.default("autre"),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(2).max(3000),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase non configuré." }, { status: 503 });
  }
  try {
    const body: unknown = await request.json();
    const parsed = createTicketSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Champs du ticket invalides." }, { status: 400 });
    }
    const d = parsed.data;
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from("tickets").insert({
      customer_name: d.customerName,
      customer_email: d.customerEmail.toLowerCase(),
      customer_phone: d.customerPhone || null,
      category: d.category,
      subject: d.subject,
      message: d.message,
      status: "ouvert",
    });
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Erreur serveur." },
      { status: 500 }
    );
  }
}
