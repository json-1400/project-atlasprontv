import { z } from "zod";
import { chatSessionRowSchema, type ChatSessionRow } from "./chat-server";
import {
  customerRowSchema,
  getSupabaseServerClient,
  isSupabaseConfigured,
  orderRowSchema,
  ticketRowSchema,
  type CustomerRow,
  type OrderRow,
  type TicketRow,
} from "./supabase-server";

export async function listAdminCustomersFiltered(
  query: string,
  tag = ""
): Promise<CustomerRow[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = getSupabaseServerClient();
  let req = supabase
    .from("customers")
    .select("*")
    .order("total_spent_eur", { ascending: false })
    .limit(200);

  const cleaned = query.trim();
  if (cleaned) {
    req = req.or(
      `email.ilike.%${cleaned}%,full_name.ilike.%${cleaned}%,phone_e164.ilike.%${cleaned}%`
    );
  }
  if (tag.trim()) {
    req = req.contains("tags", [tag.trim()]);
  }

  const { data, error } = await req;
  if (error && tag.trim()) {
    const retry = await supabase
      .from("customers")
      .select("*")
      .order("total_spent_eur", { ascending: false })
      .limit(200);
    return z.array(customerRowSchema).parse(retry.data ?? []);
  }
  return z.array(customerRowSchema).parse(data ?? []);
}

export interface Customer360Bundle {
  customer: CustomerRow;
  orders: OrderRow[];
  tickets: TicketRow[];
  chats: ChatSessionRow[];
}

export async function getAdminCustomer360(
  id: string
): Promise<Customer360Bundle | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = getSupabaseServerClient();
  const custRes = await supabase
    .from("customers")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!custRes.data) return null;
  const customer = customerRowSchema.parse(custRes.data);

  const [ordersRes, ticketsRes, chatsRes] = await Promise.all([
    supabase
      .from("orders")
      .select("*")
      .eq("customer_id", customer.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("tickets")
      .select("*")
      .eq("customer_email", customer.email)
      .order("created_at", { ascending: false }),
    supabase
      .from("chat_sessions")
      .select("*")
      .eq("visitor_email", customer.email)
      .order("last_message_at", { ascending: false }),
  ]);

  const parsedChats = chatsRes.error
    ? []
    : z.array(chatSessionRowSchema).safeParse(chatsRes.data ?? []);

  return {
    customer,
    orders: z.array(orderRowSchema).parse(ordersRes.data ?? []),
    tickets: z.array(ticketRowSchema).parse(ticketsRes.data ?? []),
    chats: Array.isArray(parsedChats)
      ? parsedChats
      : parsedChats.success
        ? parsedChats.data
        : [],
  };
}
