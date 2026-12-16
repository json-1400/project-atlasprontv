import { NextResponse } from "next/server";
import { z } from "zod";
import {
  evaluateCouponFromDbOrFallback,
  listActiveProductsFromDbOrFallback,
} from "@/lib/catalog-server";
import { resolvePlanForSelection } from "@/lib/pricing";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limit";

const validateCouponSchema = z.object({
  planSlug: z.string().trim().min(1).max(60),
  devicesCount: z.number().int().min(1).max(10),
  couponCode: z.string().trim().min(1).max(32),
});

export async function POST(request: Request) {
  const ip = extractClientIp(request);
  const rl = checkRateLimit({
    key: `coupon:${ip}`,
    limit: 20,
    windowMs: 10 * 60 * 1000,
  });

  if (!rl.allowed) {
    return NextResponse.json(
      { valid: false, message: "Trop de tentatives. Réessayez dans quelques minutes." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    );
  }

  try {
    const body: unknown = await request.json();
    const parsed = validateCouponSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { valid: false, message: "Paramètres de code promo invalides." },
        { status: 400 }
      );
    }

    const catalog = await listActiveProductsFromDbOrFallback();
    const plan = resolvePlanForSelection(
      parsed.data.planSlug,
      parsed.data.devicesCount,
      catalog
    );
    const result = await evaluateCouponFromDbOrFallback(
      parsed.data.couponCode,
      plan.priceEur
    );
    return NextResponse.json(result, { status: result.valid ? 200 : 400 });
  } catch {
    return NextResponse.json(
      { valid: false, message: "Requête JSON invalide." },
      { status: 400 }
    );
  }
}
