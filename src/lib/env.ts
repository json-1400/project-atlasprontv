import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("https://www.atlasprontv.net"),
  NEXT_PUBLIC_WHATSAPP_NUMBER: z
    .string()
    .regex(/^\d{7,15}$/)
    .default("33600000000"),
  NEXT_PUBLIC_TRUSTPILOT_URL: z
    .string()
    .url()
    .default("https://fr.trustpilot.com/review/atlasprontv.net"),
  NEXT_PUBLIC_GA4_MEASUREMENT_ID: z.string().default(""),
});

const serverEnvSchema = z.object({
  SUPABASE_URL: z.string().default(""),
  SUPABASE_SERVICE_ROLE_KEY: z.string().default(""),
  RESEND_API_KEY: z.string().default(""),
  EMAIL_FROM: z
    .string()
    .default("Atlas Pro ONTV Net <contact@atlasprontv.net>"),
  ADMIN_ALERT_EMAIL: z.string().default("admin@atlasprontv.net"),
  ADMIN_EMAIL: z.string().default(""),
  ADMIN_EMAILS: z.string().default(""),
  ADMIN_PASSWORD: z.string().default(""),
  ADMIN_SESSION_SECRET: z.string().default(""),
  CAPTCHA_SIGNING_SECRET: z.string().default("atlas-dev-captcha-secret-change-me"),
  IP_HASH_SALT: z.string().default("atlas-dev-ip-salt-change-me"),
  COUPONS_CONFIG_JSON: z.string().default(""),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function getPublicEnv(): PublicEnv {
  const parsed = publicEnvSchema.safeParse({
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.atlasprontv.net",
    NEXT_PUBLIC_WHATSAPP_NUMBER:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "33600000000",
    NEXT_PUBLIC_TRUSTPILOT_URL:
      process.env.NEXT_PUBLIC_TRUSTPILOT_URL ||
      "https://fr.trustpilot.com/review/atlasprontv.net",
    NEXT_PUBLIC_GA4_MEASUREMENT_ID:
      process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || "",
  });
  if (parsed.success) {
    return parsed.data;
  }
  return {
    NEXT_PUBLIC_SITE_URL: "https://www.atlasprontv.net",
    NEXT_PUBLIC_WHATSAPP_NUMBER: "33600000000",
    NEXT_PUBLIC_TRUSTPILOT_URL:
      "https://fr.trustpilot.com/review/atlasprontv.net",
    NEXT_PUBLIC_GA4_MEASUREMENT_ID: "",
  };
}

export function getServerEnv(): ServerEnv {
  return serverEnvSchema.parse({
    SUPABASE_URL: process.env.SUPABASE_URL ?? "",
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
    RESEND_API_KEY: process.env.RESEND_API_KEY ?? "",
    EMAIL_FROM:
      process.env.EMAIL_FROM ?? "Atlas Pro ONTV Net <contact@atlasprontv.net>",
    ADMIN_ALERT_EMAIL: process.env.ADMIN_ALERT_EMAIL ?? "admin@atlasprontv.net",
    ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? "",
    ADMIN_EMAILS: process.env.ADMIN_EMAILS ?? "",
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ?? "",
    ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET ?? "",
    CAPTCHA_SIGNING_SECRET:
      process.env.CAPTCHA_SIGNING_SECRET || "atlas-dev-captcha-secret-change-me",
    IP_HASH_SALT: process.env.IP_HASH_SALT || "atlas-dev-ip-salt-change-me",
    COUPONS_CONFIG_JSON: process.env.COUPONS_CONFIG_JSON ?? "",
  });
}
