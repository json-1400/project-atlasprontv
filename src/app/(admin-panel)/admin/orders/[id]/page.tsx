import Link from "next/link";
import { notFound } from "next/navigation";
import { OrderCustomerPlanEdit } from "@/components/admin/OrderCustomerPlanEdit";
import { OrderFulfillmentPanel } from "@/components/admin/OrderFulfillmentPanel";
import { OrderTimeline } from "@/components/admin/OrderTimeline";
import { getAdminOrderById } from "@/lib/admin-queries";
import { listOrderEvents } from "@/lib/crm-server";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  path: "/admin/orders",
  title: "Détail Commande — Polaris Admin",
  description: "Traitement, modification complète et activation d'une commande.",
  noIndex: true,
});

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [order, events] = await Promise.all([
    getAdminOrderById(id),
    listOrderEvents(id),
  ]);
  if (!order) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/admin/orders"
            className="text-xs font-semibold text-[#008060] hover:underline"
          >
            ← Retour aux commandes
          </Link>
          <h1 className="mt-1 text-xl font-bold text-[#0F172A] sm:text-2xl">
            Commande #{order.order_number} — {order.plan_label}
          </h1>
          <p className="text-xs text-[#475569]">
            Créée le {new Date(order.created_at).toLocaleString("fr-FR")}
          </p>
        </div>
        <span className="rounded-md border border-[#E3E3E3] bg-white px-3 py-1 text-xs font-bold">
          {order.total_price_eur} € TTC
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <OrderFulfillmentPanel order={order} />
          <OrderTimeline events={events} />
        </div>
        <div className="lg:col-span-4">
          <OrderCustomerPlanEdit order={order} />
        </div>
      </div>
    </div>
  );
}
