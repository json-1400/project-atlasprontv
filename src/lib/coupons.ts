import { z } from "zod";
import { getServerEnv } from "./env";

const couponRuleSchema = z.object({
  code: z.string().trim().min(2).max(32),
  type: z.enum(["percent", "fixed"]),
  value: z.number().positive(),
  minOrderEur: z.number().nonnegative().default(0),
  active: z.boolean().default(true),
  description: z.string(),
});

export type CouponRule = z.infer<typeof couponRuleSchema>;

const DEFAULT_COUPONS: readonly CouponRule[] = [
  {
    code: "ATLAS5",
    type: "fixed",
    value: 5,
    minOrderEur: 35,
    active: true,
    description: "Remise fidélité 5 € dès 35 € de commande",
  },
  {
    code: "BIENVENUE10",
    type: "percent",
    value: 10,
    minOrderEur: 20,
    active: true,
    description: "Remise de 10 % sur les formules Atlas Pro",
  },
];

export interface CouponEvaluation {
  valid: boolean;
  normalizedCode: string | null;
  discountEur: number;
  finalPriceEur: number;
  message: string;
}

export function loadServerCoupons(): readonly CouponRule[] {
  const raw = getServerEnv().COUPONS_CONFIG_JSON.trim();
  if (!raw) {
    return DEFAULT_COUPONS;
  }
  try {
    const parsedJson: unknown = JSON.parse(raw);
    const parsed = z.array(couponRuleSchema).safeParse(parsedJson);
    if (parsed.success && parsed.data.length > 0) {
      return parsed.data;
    }
  } catch {
    return DEFAULT_COUPONS;
  }
  return DEFAULT_COUPONS;
}

export function evaluateCouponServer(
  rawCode: string | undefined | null,
  basePriceEur: number
): CouponEvaluation {
  const cleaned = (rawCode ?? "").trim().toUpperCase();
  if (!cleaned) {
    return {
      valid: true,
      normalizedCode: null,
      discountEur: 0,
      finalPriceEur: basePriceEur,
      message: "",
    };
  }

  const rule = loadServerCoupons().find(
    (item) => item.active && item.code.toUpperCase() === cleaned
  );

  if (!rule) {
    return {
      valid: false,
      normalizedCode: null,
      discountEur: 0,
      finalPriceEur: basePriceEur,
      message: "Code promotionnel invalide ou expiré.",
    };
  }

  if (basePriceEur < rule.minOrderEur) {
    return {
      valid: false,
      normalizedCode: null,
      discountEur: 0,
      finalPriceEur: basePriceEur,
      message: `Ce code s'applique à partir de ${rule.minOrderEur} € de commande.`,
    };
  }

  const rawDiscount =
    rule.type === "fixed"
      ? rule.value
      : Math.round(basePriceEur * (rule.value / 100) * 100) / 100;
  const discountEur = Math.min(rawDiscount, Math.max(0, basePriceEur - 1));
  const finalPriceEur = Math.max(1, Math.round((basePriceEur - discountEur) * 100) / 100);

  return {
    valid: true,
    normalizedCode: rule.code.toUpperCase(),
    discountEur,
    finalPriceEur,
    message: `Code ${rule.code.toUpperCase()} appliqué (-${discountEur} €).`,
  };
}
