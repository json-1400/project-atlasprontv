import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomerProfileEditor } from "@/components/admin/CustomerProfileEditor";
import { getAdminCustomer360 } from "@/lib/admin-customer-queries";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  path: "/admin/customers",
  title: "Fiche Client 360° — Polaris Admin",
  description: "Historique complet commandes, tickets et chats d'un client.",
  noIndex: true,
});

export default async function AdminCustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const bundle = await getAdminCustomer360(id);
  if (!bundle) {
    notFound();
  }

  const { customer, orders, tickets, chats } = bundle;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/admin/customers"
            className="text-xs font-semibold text-[#008060] hover:underline"
          >
            ← Retour aux clients
          </Link>
          <h1 className="mt-1 text-xl font-bold text-[#0F172A] sm:text-2xl">
            {customer.full_name}
          </h1>
          <p className="text-xs text-[#475569]">
            Client depuis le {new Date(customer.created_at).toLocaleDateString("fr-FR")} ·
            LTV : <strong className="text-[#008060]">{customer.total_spent_eur.toFixed(2)} €</strong>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <CustomerProfileEditor
            customer={customer}
            ordersCount={orders.length}
          />
        </div>

        <div className="space-y-6 lg:col-span-8">
          {/* Orders History */}
          <section className="rounded-xl border border-[#E3E3E3] bg-white p-5">
            <h2 className="text-base font-bold text-[#0F172A]">
              Commandes ({orders.length})
            </h2>
            {orders.length === 0 ? (
              <p className="mt-3 text-xs text-[#475569]">Aucune commande.</p>
            ) : (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E3E3E3] text-[#475569]">
                      <th className="py-2 pr-3">#</th>
                      <th className="py-2 pr-3">Date</th>
                      <th className="py-2 pr-3">Formule</th>
                      <th className="py-2 pr-3">Total</th>
                      <th className="py-2 pr-3">Statut</th>
                      <th className="py-2">Code / Fiche</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3E3E3]">
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td className="py-2.5 pr-3 font-bold">#{o.order_number}</td>
                        <td className="py-2.5 pr-3">
                          {new Date(o.created_at).toLocaleDateString("fr-FR")}
                        </td>
                        <td className="py-2.5 pr-3">{o.plan_label}</td>
                        <td className="py-2.5 pr-3 font-semibold">{o.total_price_eur} €</td>
                        <td className="py-2.5 pr-3">{o.status}</td>
                        <td className="py-2.5">
                          <Link
                            href={`/admin/orders/${o.id}`}
                            className="font-semibold text-[#008060] hover:underline"
                          >
                            {o.activation_code ? `Code ${o.activation_code}` : "Ouvrir →"}
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Support Tickets & Live Chats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <section className="rounded-xl border border-[#E3E3E3] bg-white p-5">
              <h2 className="text-sm font-bold text-[#0F172A]">
                Tickets Support ({tickets.length})
              </h2>
              {tickets.length === 0 ? (
                <p className="mt-2 text-xs text-[#475569]">Aucun ticket.</p>
              ) : (
                <ul className="mt-3 space-y-2 text-xs">
                  {tickets.map((t) => (
                    <li
                      key={t.id}
                      className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-2.5"
                    >
                      <span className="font-bold">#{t.ticket_number}</span> ({t.status}) —{" "}
                      {t.subject}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="rounded-xl border border-[#E3E3E3] bg-white p-5">
              <h2 className="text-sm font-bold text-[#0F172A]">
                Sessions Chat ({chats.length})
              </h2>
              {chats.length === 0 ? (
                <p className="mt-2 text-xs text-[#475569]">Aucune session chat.</p>
              ) : (
                <ul className="mt-3 space-y-2 text-xs">
                  {chats.map((ch) => (
                    <li
                      key={ch.id}
                      className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-2.5"
                    >
                      <Link
                        href={`/admin/chat?session=${ch.id}`}
                        className="font-semibold text-[#008060] hover:underline"
                      >
                        Ouvrir le chat ({ch.status}) →
                      </Link>
                      <p className="mt-1 truncate text-[#475569]">
                        {ch.last_message_preview ?? "—"}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
