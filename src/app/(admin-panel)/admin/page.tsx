import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { getAdminDashboardData } from "@/lib/admin-queries";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  path: "/admin",
  title: "Tableau de bord Polaris Admin — Atlas Pro ONTV Net",
  description: "Indicateurs 30 jours et file des demandes en attente.",
  noIndex: true,
});

export default async function AdminDashboardPage() {
  const data = await getAdminDashboardData();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
          Vue d&apos;ensemble (30 jours)
        </h1>
        <Link
          href="/admin/orders?tab=a_traiter"
          className="rounded-lg bg-[#008060] px-4 py-2 text-xs font-semibold text-white hover:bg-[#006E52]"
        >
          Voir file à traiter ({data.pendingCount})
        </Link>
      </div>

      {!data.configured ? (
        <div className="flex items-start gap-3 rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-4 text-sm text-[#78350F]">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            Variables <code>SUPABASE_URL</code> / <code>SUPABASE_SERVICE_ROLE_KEY</code> non
            détectées : connectez Supabase dans <code>.env.local</code> pour afficher les
            commandes en direct.
          </p>
        </div>
      ) : null}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "CA Activé (30j)", value: `${data.revenue30d.toFixed(2)} €` },
          { label: "En attente / En cours", value: String(data.pendingCount) },
          { label: "Commandes activées (30j)", value: String(data.activated30d) },
          { label: "Panier moyen (AOV)", value: `${data.aov30d.toFixed(2)} €` },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-[#E3E3E3] bg-white p-5"
          >
            <p className="text-xs font-medium text-[#475569]">{kpi.label}</p>
            <p className="mt-2 text-2xl font-bold text-[#0F172A]">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Pending Queue */}
        <section className="rounded-xl border border-[#E3E3E3] bg-white p-5 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0F172A]">
              À traiter maintenant
            </h2>
            <Link href="/admin/orders" className="text-xs font-semibold text-[#008060] hover:underline">
              Toutes les commandes →
            </Link>
          </div>
          {data.pendingQueue.length === 0 ? (
            <p className="mt-4 text-sm text-[#475569]">
              Aucune commande en attente pour le moment.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E3E3E3] text-[#475569]">
                    <th className="py-2 pr-3">#</th>
                    <th className="py-2 pr-3">Client</th>
                    <th className="py-2 pr-3">Formule</th>
                    <th className="py-2 pr-3">Total</th>
                    <th className="py-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E3E3]">
                  {data.pendingQueue.map((order) => (
                    <tr key={order.id}>
                      <td className="py-2.5 pr-3 font-bold">#{order.order_number}</td>
                      <td className="py-2.5 pr-3">{order.customer_name}</td>
                      <td className="py-2.5 pr-3">{order.plan_label}</td>
                      <td className="py-2.5 pr-3 font-semibold">{order.total_price_eur} €</td>
                      <td className="py-2.5">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="font-semibold text-[#008060] hover:underline"
                        >
                          Ouvrir
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Open Tickets + Plan Breakdown */}
        <div className="space-y-6 lg:col-span-5">
          <section className="rounded-xl border border-[#E3E3E3] bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">
                Tickets ouverts ({data.openTicketsCount})
              </h2>
              <Link href="/admin/tickets" className="text-xs font-semibold text-[#008060] hover:underline">
                Boîte support →
              </Link>
            </div>
            {data.openTickets.length === 0 ? (
              <p className="mt-3 text-xs text-[#475569]">Aucun ticket ouvert.</p>
            ) : (
              <ul className="mt-3 space-y-2 text-xs">
                {data.openTickets.slice(0, 5).map((t) => (
                  <li key={t.id} className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-2.5">
                    <span className="font-bold">#{t.ticket_number}</span> — {t.subject}
                    <span className="block text-[#475569]">{t.customer_email}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-xl border border-[#E3E3E3] bg-white p-5">
            <h2 className="text-base font-bold text-[#0F172A]">Répartition 30 jours</h2>
            <ul className="mt-3 divide-y divide-[#E3E3E3] text-xs">
              {data.planBreakdown.map((item) => (
                <li key={item.slug} className="flex items-center justify-between py-2">
                  <span className="text-[#1E293B]">{item.label}</span>
                  <span className="font-semibold text-[#0F172A]">
                    {item.count} ({item.revenue.toFixed(0)} €)
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
