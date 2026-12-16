import { listAdminOrders } from "@/lib/admin-queries";

export const dynamic = "force-dynamic";

function csvCell(value: string | number | null | undefined): string {
  const s = value === null || value === undefined ? "" : String(value);
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const tab = url.searchParams.get("tab") ?? "all";
  const query = url.searchParams.get("q") ?? "";

  const { orders } = await listAdminOrders({
    tab,
    query,
    page: 1,
    pageSize: 1000,
  });

  const headers = [
    "Numero",
    "Date",
    "Client",
    "Email",
    "Telephone",
    "Formule",
    "Ecrans",
    "Paiement",
    "Ref_Paiement",
    "Total_EUR",
    "Code_Promo",
    "Statut",
    "Code_Activation",
  ];

  const rows = orders.map((o) =>
    [
      o.order_number,
      new Date(o.created_at).toISOString(),
      o.customer_name,
      o.customer_email,
      o.customer_phone,
      o.plan_label,
      o.devices_count,
      o.payment_method,
      o.payment_ref ?? "",
      o.total_price_eur.toFixed(2),
      o.coupon_code ?? "",
      o.status,
      o.activation_code ?? "",
    ]
      .map(csvCell)
      .join(",")
  );

  const csvContent = `\uFEFF${[headers.join(","), ...rows].join("\r\n")}`;
  return new Response(csvContent, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="atlasprontv-commandes-${new Date()
        .toISOString()
        .slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
