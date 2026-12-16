import { z } from "zod";
import {
  cannedReplyRowSchema,
  getSupabaseServerClient,
  isSupabaseConfigured,
  orderEventRowSchema,
  type CannedReplyRow,
  type OrderEventRow,
} from "./supabase-server";

export const CRM_CUSTOMER_TAGS = [
  "VIP",
  "Samsung/LG (Xtream)",
  "Multi-Écrans",
  "À relancer",
  "Support prioritaire",
] as const;

export async function logOrderEvent(params: {
  orderId: string;
  eventType: string;
  summary: string;
}): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    const supabase = getSupabaseServerClient();
    await supabase.from("order_events").insert({
      order_id: params.orderId,
      event_type: params.eventType,
      summary: params.summary,
    });
  } catch {
    // Non-blocking if crm-upgrade-schema.sql not run yet
  }
}

export async function listOrderEvents(orderId: string): Promise<OrderEventRow[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("order_events")
      .select("*")
      .eq("order_id", orderId)
      .order("created_at", { ascending: false })
      .limit(50);
    if (error || !data) return [];
    return z.array(orderEventRowSchema).parse(data);
  } catch {
    return [];
  }
}

export async function listCannedReplies(): Promise<CannedReplyRow[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("canned_replies")
      .select("*")
      .order("title", { ascending: true });
    if (error || !data) return [];
    return z.array(cannedReplyRowSchema).parse(data);
  } catch {
    return [];
  }
}
