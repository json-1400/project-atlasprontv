import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { getServerEnv } from "./env";

export const customerRowSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  full_name: z.string(),
  phone_e164: z.string(),
  country_code: z.string(),
  orders_count: z.number().int(),
  total_spent_eur: z.coerce.number(),
  last_order_at: z.string().nullable(),
  admin_notes: z.string().nullable().optional(),
  tags: z.array(z.string()).optional().default([]),
  created_at: z.string(),
  updated_at: z.string(),
});

export const orderStatusSchema = z.enum([
  "nouvelle_demande",
  "lien_envoye",
  "paiement_recu",
  "activee",
  "annulee",
]);

export const orderPaymentMethodSchema = z.enum([
  "card",
  "paypal",
  "transfer",
  "cash_other",
]);

export const orderRowSchema = z.object({
  id: z.string().uuid(),
  order_number: z.coerce.number().int(),
  customer_id: z.string().uuid(),
  customer_name: z.string(),
  customer_email: z.string().email(),
  customer_phone: z.string(),
  plan_slug: z.string(),
  plan_label: z.string(),
  duration_months: z.coerce.number().int(),
  devices_count: z.coerce.number().int(),
  base_price_eur: z.coerce.number(),
  discount_eur: z.coerce.number(),
  total_price_eur: z.coerce.number(),
  coupon_code: z.string().nullable(),
  payment_method: orderPaymentMethodSchema,
  status: orderStatusSchema,
  payment_ref: z.string().nullable(),
  payment_url: z.string().nullable().optional(),
  activation_code: z.string().nullable(),
  xtream_host: z.string().nullable(),
  xtream_username: z.string().nullable(),
  xtream_password: z.string().nullable(),
  m3u_url: z.string().nullable(),
  activation_start: z.string().nullable(),
  activation_end: z.string().nullable(),
  reminder_sent: z.boolean(),
  reminder_sent_at: z.string().nullable(),
  notes: z.string().nullable(),
  admin_notes: z.string().nullable(),
  source_ip_hash: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const ticketStatusSchema = z.enum([
  "ouvert",
  "en_cours",
  "resolu",
  "ferme",
]);

export const ticketCategorySchema = z.enum([
  "commande_paiement",
  "installation",
  "depannage",
  "renouvellement",
  "autre",
]);

export const ticketRowSchema = z.object({
  id: z.string().uuid(),
  ticket_number: z.coerce.number().int(),
  customer_name: z.string(),
  customer_email: z.string().email(),
  customer_phone: z.string().nullable(),
  order_number: z.coerce.number().int().nullable(),
  category: ticketCategorySchema,
  subject: z.string(),
  message: z.string(),
  status: ticketStatusSchema,
  admin_notes: z.string().nullable(),
  last_reply_message: z.string().nullable().optional(),
  last_replied_at: z.string().nullable().optional(),
  source_ip_hash: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const productRowSchema = z.object({
  slug: z.string(),
  sku: z.string(),
  name: z.string(),
  short_title: z.string(),
  badge: z.string().nullable(),
  duration_months: z.coerce.number().int(),
  devices_count: z.coerce.number().int(),
  price_eur: z.coerce.number(),
  compare_at_eur: z.coerce.number(),
  image_path: z.string(),
  image_alt: z.string(),
  is_multi_screen: z.boolean(),
  is_active: z.boolean(),
  is_core_seo: z.boolean(),
  sort_order: z.coerce.number().int(),
  summary: z.string(),
  highlight_1: z.string(),
  highlight_2: z.string(),
  highlight_3: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const couponRowSchema = z.object({
  id: z.string().uuid(),
  code: z.string(),
  discount_type: z.enum(["percent", "fixed"]),
  discount_value: z.coerce.number(),
  min_order_eur: z.coerce.number(),
  max_uses: z.coerce.number().int().nullable(),
  used_count: z.coerce.number().int(),
  expires_at: z.string().nullable(),
  active: z.boolean(),
  description: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const orderEventRowSchema = z.object({
  id: z.string().uuid(),
  order_id: z.string().uuid(),
  event_type: z.string(),
  summary: z.string(),
  created_at: z.string(),
});

export const cannedReplyRowSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  body: z.string(),
  created_at: z.string(),
});

export type CustomerRow = z.infer<typeof customerRowSchema>;
export type OrderStatus = z.infer<typeof orderStatusSchema>;
export type OrderPaymentMethod = z.infer<typeof orderPaymentMethodSchema>;
export type OrderRow = z.infer<typeof orderRowSchema>;
export type TicketStatus = z.infer<typeof ticketStatusSchema>;
export type TicketCategory = z.infer<typeof ticketCategorySchema>;
export type TicketRow = z.infer<typeof ticketRowSchema>;
export type ProductRow = z.infer<typeof productRowSchema>;
export type CouponRow = z.infer<typeof couponRowSchema>;
export type OrderEventRow = z.infer<typeof orderEventRowSchema>;
export type CannedReplyRow = z.infer<typeof cannedReplyRowSchema>;

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  const env = getServerEnv();
  return Boolean(
    env.SUPABASE_URL.startsWith("https://") &&
      env.SUPABASE_SERVICE_ROLE_KEY.length > 20
  );
}

export function getSupabaseServerClient(): SupabaseClient {
  if (cachedClient) {
    return cachedClient;
  }
  const env = getServerEnv();
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error(
      "Configuration Supabase manquante (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)."
    );
  }
  cachedClient = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  return cachedClient;
}
