import { createHash, randomBytes } from "crypto";
import { z } from "zod";
import { getSupabaseServerClient, isSupabaseConfigured } from "./supabase-server";

export const CHAT_COOKIE_NAME = "atlas_chat_token";
export const CHAT_COOKIE_MAX_AGE = 7 * 24 * 60 * 60;

export const chatSettingsRowSchema = z.object({
  id: z.number().int(),
  is_online: z.boolean(),
  welcome_message: z.string(),
  offline_message: z.string(),
  updated_at: z.string(),
});

export const chatSessionStatusSchema = z.enum(["open", "closed"]);

export const chatSessionRowSchema = z.object({
  id: z.string().uuid(),
  visitor_token_hash: z.string(),
  visitor_name: z.string(),
  visitor_email: z.string().email(),
  visitor_phone: z.string().nullable(),
  page_path: z.string(),
  status: chatSessionStatusSchema,
  unread_admin_count: z.coerce.number().int(),
  unread_visitor_count: z.coerce.number().int(),
  last_message_preview: z.string().nullable(),
  last_message_at: z.string(),
  visitor_last_seen_at: z.string().nullable().optional(),
  source_ip_hash: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const chatMessageRowSchema = z.object({
  id: z.string().uuid(),
  session_id: z.string().uuid(),
  sender_role: z.enum(["visitor", "admin"]),
  body: z.string(),
  created_at: z.string(),
});

export type ChatSettingsRow = z.infer<typeof chatSettingsRowSchema>;
export type ChatSessionStatus = z.infer<typeof chatSessionStatusSchema>;
export type ChatSessionRow = z.infer<typeof chatSessionRowSchema>;
export type ChatMessageRow = z.infer<typeof chatMessageRowSchema>;

const DEFAULT_SETTINGS: ChatSettingsRow = {
  id: 1,
  is_online: true,
  welcome_message:
    "Bonjour ! Posez votre question (compatibilité TV, commande ou prolongation).",
  offline_message:
    "Équipe momentanément hors ligne — laissez votre message, nous vous répondons rapidement par e-mail ou WhatsApp.",
  updated_at: new Date(0).toISOString(),
};

export function generateVisitorChatToken(): {
  rawToken: string;
  tokenHash: string;
} {
  const rawToken = randomBytes(32).toString("hex");
  return { rawToken, tokenHash: hashVisitorChatToken(rawToken) };
}

export function hashVisitorChatToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("hex");
}

export function extractCookieValue(
  cookieHeader: string | null,
  cookieName: string
): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const [k, ...rest] = part.trim().split("=");
    if (k === cookieName) {
      const val = rest.join("=").trim();
      return val ? decodeURIComponent(val) : null;
    }
  }
  return null;
}

export async function getChatSettingsServer(): Promise<ChatSettingsRow> {
  if (!isSupabaseConfigured()) return DEFAULT_SETTINGS;
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("chat_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();
    if (error || !data) return DEFAULT_SETTINGS;
    const parsed = chatSettingsRowSchema.safeParse(data);
    return parsed.success ? parsed.data : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function findSessionByVisitorToken(
  rawToken: string | null
): Promise<ChatSessionRow | null> {
  if (!rawToken || rawToken.length < 32 || !isSupabaseConfigured()) {
    return null;
  }
  try {
    const tokenHash = hashVisitorChatToken(rawToken);
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("chat_sessions")
      .select("*")
      .eq("visitor_token_hash", tokenHash)
      .maybeSingle();
    if (error || !data) return null;
    const parsed = chatSessionRowSchema.safeParse(data);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
