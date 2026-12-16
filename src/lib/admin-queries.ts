import { z } from "zod";
import { PLANS } from "./pricing";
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

export interface AdminDashboardData {
  configured: boolean;
  revenue30d: number;
  pendingCount: number;
  activated30d: number;
  aov30d: number;
  openTicketsCount: number;
  pendingQueue: OrderRow[];
  openTickets: TicketRow[];
  planBreakdown: { slug: string; label: string; count: number; revenue: number }[];
}

export async function getAdminBadgeCounts(): Promise<{
  pendingOrders: number;
  openTickets: number;
  unreadChats: number;
}> {
  if (!isSupabaseConfigured()) {
    return { pendingOrders: 0, openTickets: 0, unreadChats: 0 };
  }
  try {
    const supabase = getSupabaseServerClient();
    const [ordersRes, ticketsRes, chatsRes] = await Promise.all([
      supabase
        .from("orders")
        .select("id", { count: "exact", head: true })
        .in("status", ["nouvelle_demande", "lien_envoye", "paiement_recu"]),
      supabase
        .from("tickets")
        .select("id", { count: "exact", head: true })
        .in("status", ["ouvert", "en_cours"]),
      supabase
        .from("chat_sessions")
        .select("id", { count: "exact", head: true })
        .eq("status", "open")
        .gt("unread_admin_count", 0),
    ]);
    return {
      pendingOrders: ordersRes.count ?? 0,
      openTickets: ticketsRes.count ?? 0,
      unreadChats: chatsRes.error ? 0 : (chatsRes.count ?? 0),
    };
  } catch {
    return { pendingOrders: 0, openTickets: 0, unreadChats: 0 };
  }
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      revenue30d: 0,
      pendingCount: 0,
      activated30d: 0,
      aov30d: 0,
      openTicketsCount: 0,
      pendingQueue: [],
      openTickets: [],
      planBreakdown: PLANS.map((p) => ({
        slug: p.slug,
        label: p.shortTitle,
        count: 0,
        revenue: 0,
      })),
    };
  }

  const supabase = getSupabaseServerClient();
  const since30d = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const [recentOrdersRes, pendingQueueRes, ticketsRes] = await Promise.all([
    supabase
      .from("orders")
      .select("*")
      .gte("created_at", since30d)
      .order("created_at", { ascending: false }),
    supabase
      .from("orders")
      .select("*")
      .in("status", ["nouvelle_demande", "lien_envoye", "paiement_recu"])
      .order("created_at", { ascending: true })
      .limit(15),
    supabase
      .from("tickets")
      .select("*")
      .in("status", ["ouvert", "en_cours"])
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const recentOrders = z.array(orderRowSchema).parse(recentOrdersRes.data ?? []);
  const pendingQueue = z.array(orderRowSchema).parse(pendingQueueRes.data ?? []);
  const openTickets = z.array(ticketRowSchema).parse(ticketsRes.data ?? []);

  const activatedOrders = recentOrders.filter((o) => o.status === "activee");
  const revenue30d = activatedOrders.reduce((sum, o) => sum + o.total_price_eur, 0);
  const aov30d =
    activatedOrders.length > 0 ? revenue30d / activatedOrders.length : 0;

  const breakdownMap = new Map<string, { count: number; revenue: number }>();
  for (const plan of PLANS) {
    breakdownMap.set(plan.slug, { count: 0, revenue: 0 });
  }
  for (const order of activatedOrders) {
    const cur = breakdownMap.get(order.plan_slug) ?? { count: 0, revenue: 0 };
    cur.count += 1;
    cur.revenue += order.total_price_eur;
    breakdownMap.set(order.plan_slug, cur);
  }

  return {
    configured: true,
    revenue30d,
    pendingCount: pendingQueue.length,
    activated30d: activatedOrders.length,
    aov30d,
    openTicketsCount: openTickets.length,
    pendingQueue,
    openTickets,
    planBreakdown: PLANS.map((p) => {
      const stat = breakdownMap.get(p.slug) ?? { count: 0, revenue: 0 };
      return {
        slug: p.slug,
        label: p.shortTitle,
        count: stat.count,
        revenue: stat.revenue,
      };
    }),
  };
}

export async function listAdminOrders(params: {
  tab: string;
  query: string;
  page: number;
  pageSize?: number;
}): Promise<{ orders: OrderRow[]; total: number }> {
  if (!isSupabaseConfigured()) {
    return { orders: [], total: 0 };
  }
  const pageSize = params.pageSize ?? 25;
  const from = Math.max(0, (params.page - 1) * pageSize);
  const to = from + pageSize - 1;
  const supabase = getSupabaseServerClient();

  let req = supabase
    .from("orders")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (params.tab === "a_traiter") {
    req = req.eq("status", "nouvelle_demande");
  } else if (params.tab === "unpaid_24h") {
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    req = req
      .in("status", ["nouvelle_demande", "lien_envoye"])
      .lte("created_at", cutoff);
  } else if (params.tab === "en_cours") {
    req = req.in("status", ["lien_envoye", "paiement_recu"]);
  } else if (params.tab === "activees") {
    req = req.eq("status", "activee");
  } else if (params.tab === "annulees") {
    req = req.eq("status", "annulee");
  }

  const cleaned = params.query.trim().replace(/^#/, "");
  if (cleaned) {
    if (/^\d+$/.test(cleaned)) {
      req = req.or(
        `order_number.eq.${cleaned},customer_phone.ilike.%${cleaned}%,activation_code.ilike.%${cleaned}%`
      );
    } else {
      req = req.or(
        `customer_email.ilike.%${cleaned}%,customer_name.ilike.%${cleaned}%,activation_code.ilike.%${cleaned}%`
      );
    }
  }

  const res = await req.range(from, to);
  return {
    orders: z.array(orderRowSchema).parse(res.data ?? []),
    total: res.count ?? 0,
  };
}

export async function getAdminOrderById(id: string): Promise<OrderRow | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = getSupabaseServerClient();
  const { data } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (!data) return null;
  return orderRowSchema.parse(data);
}

export async function listAdminCustomers(): Promise<CustomerRow[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = getSupabaseServerClient();
  const { data } = await supabase
    .from("customers")
    .select("*")
    .order("total_spent_eur", { ascending: false })
    .limit(200);
  return z.array(customerRowSchema).parse(data ?? []);
}

export async function listAdminRenewals(): Promise<OrderRow[]> {
  if (!isSupabaseConfigured()) return [];
  const now = Date.now();
  const minIso = new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString();
  const maxIso = new Date(now + 14 * 24 * 60 * 60 * 1000).toISOString();
  const supabase = getSupabaseServerClient();
  const { data } = await supabase
    .from("orders")
    .select("*")
    .eq("status", "activee")
    .gte("activation_end", minIso)
    .lte("activation_end", maxIso)
    .order("activation_end", { ascending: true });
  return z.array(orderRowSchema).parse(data ?? []);
}

export async function listAdminTickets(): Promise<TicketRow[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = getSupabaseServerClient();
  const { data } = await supabase
    .from("tickets")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(150);
  return z.array(ticketRowSchema).parse(data ?? []);
}

export async function getSkuAggregates(): Promise<
  Map<string, { count: number; revenue: number }>
> {
  const result = new Map<string, { count: number; revenue: number }>();
  for (const p of PLANS) {
    result.set(p.slug, { count: 0, revenue: 0 });
  }
  if (!isSupabaseConfigured()) return result;
  const supabase = getSupabaseServerClient();
  const { data } = await supabase
    .from("orders")
    .select("plan_slug, total_price_eur, status")
    .neq("status", "annulee");
  const rows = z
    .array(
      z.object({
        plan_slug: z.string(),
        total_price_eur: z.coerce.number(),
        status: z.string(),
      })
    )
    .parse(data ?? []);
  for (const row of rows) {
    const cur = result.get(row.plan_slug) ?? { count: 0, revenue: 0 };
    cur.count += 1;
    if (row.status === "activee") {
      cur.revenue += row.total_price_eur;
    }
    result.set(row.plan_slug, cur);
  }
  return result;
}
