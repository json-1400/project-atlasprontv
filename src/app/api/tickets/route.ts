import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyMathChallenge } from "@/lib/captcha";
import { sendTicketConfirmationEmail } from "@/lib/email";
import { checkRateLimit, extractClientIp, hashClientIp } from "@/lib/rate-limit";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase-server";

const ticketSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  customerEmail: z.string().trim().email().max(150),
  customerPhone: z.string().trim().max(30).optional().default(""),
  orderNumber: z.string().trim().max(20).optional().default(""),
  category: z.enum([
    "commande_paiement",
    "installation",
    "depannage",
    "renouvellement",
    "autre",
  ]),
  subject: z.string().trim().min(4).max(150),
  message: z.string().trim().min(10).max(3000),
  captchaToken: z.string().min(10),
  captchaAnswer: z.string().trim().min(1).max(10),
  website: z.string().optional().default(""),
});

const CATEGORY_LABELS: Record<z.infer<typeof ticketSchema>["category"], string> = {
  commande_paiement: "Commande & Paiement",
  installation: "Installation TV / Box",
  depannage: "Dépannage & Erreur",
  renouvellement: "Prolongation",
  autre: "Autre demande",
};

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const rl = checkRateLimit({
    key: `tickets:${ip}`,
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Trop de tickets envoyés. Réessayez dans quelques minutes." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  try {
    const body: unknown = await request.json();
    const parsed = ticketSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Veuillez compléter tous les champs obligatoires." },
        { status: 400 }
      );
    }

    if (parsed.data.website.trim().length > 0) {
      return NextResponse.json({ error: "Requête rejetée." }, { status: 400 });
    }

    if (!verifyMathChallenge(parsed.data.captchaToken, parsed.data.captchaAnswer)) {
      return NextResponse.json(
        { error: "Réponse au calcul anti-robot incorrecte ou expirée." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Service de tickets temporairement indisponible." },
        { status: 503 }
      );
    }

    const numericOrder =
      parsed.data.orderNumber && /^\d+$/.test(parsed.data.orderNumber)
        ? Number(parsed.data.orderNumber)
        : null;

    const normalizedEmail = parsed.data.customerEmail.toLowerCase();
    const supabase = getSupabaseServerClient();
    const insertRes = await supabase
      .from("tickets")
      .insert({
        customer_name: parsed.data.customerName,
        customer_email: normalizedEmail,
        customer_phone: parsed.data.customerPhone || null,
        order_number: numericOrder,
        category: parsed.data.category,
        subject: parsed.data.subject,
        message: parsed.data.message,
        status: "ouvert",
        source_ip_hash: hashClientIp(ip),
      })
      .select("ticket_number")
      .single();

    if (insertRes.error || !insertRes.data) {
      return NextResponse.json(
        { error: "Impossible d'enregistrer votre ticket pour le moment." },
        { status: 500 }
      );
    }

    const { ticket_number } = z
      .object({ ticket_number: z.coerce.number().int() })
      .parse(insertRes.data);

    await sendTicketConfirmationEmail(normalizedEmail, {
      ticketNumber: ticket_number,
      customerName: parsed.data.customerName,
      subject: parsed.data.subject,
      categoryLabel: CATEGORY_LABELS[parsed.data.category],
    });

    return NextResponse.json({
      ticketNumber: ticket_number,
      redirectUrl: `/support/merci?ticket=${ticket_number}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur lors de l'envoi du ticket." },
      { status: 500 }
    );
  }
}
