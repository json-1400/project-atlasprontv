import Link from "next/link";
import { RenewalReminderButton } from "@/components/admin/RenewalReminderButton";
import { listAdminRenewals } from "@/lib/admin-queries";
import { buildPageMetadata } from "@/lib/seo";
import { buildCustomerWhatsAppUrl, buildRenewalWhatsAppMessage } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  path: "/admin/renewals",
  title: "Renouvellements J-14 — Polaris Admin",
  description: "Abonnements arrivant à échéance ou expirés récemment.",
  noIndex: true,
});

export default async function AdminRenewalsPage() {
  const renewals = await listAdminRenewals();
  const now = Date.now();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
          Renouvellements à suivre ({renewals.length})
        </h1>
        <p className="mt-1 text-xs text-[#475569]">
          Abonnements actifs expirant sous 14 jours ou expirés depuis moins de 30 jours.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E3E3E3] bg-white">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E3E3E3] bg-[#F6F6F7] text-[#475569]">
              <th className="px-4 py-3 font-semibold">Commande</th>
              <th className="px-4 py-3 font-semibold">Client</th>
              <th className="px-4 py-3 font-semibold">Formule</th>
              <th className="px-4 py-3 font-semibold">Échéance</th>
              <th className="px-4 py-3 font-semibold">Statut relance</th>
              <th className="px-4 py-3 font-semibold">WhatsApp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3E3E3]">
            {renewals.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-[#475569]">
                  Aucun abonnement dans la fenêtre J-14 / -30j.
                </td>
              </tr>
            ) : (
              renewals.map((order) => {
                const endMs = order.activation_end
                  ? new Date(order.activation_end).getTime()
                  : now;
                const diffDays = Math.ceil((endMs - now) / (1000 * 60 * 60 * 24));
                const endFormatted = order.activation_end
                  ? new Date(order.activation_end).toLocaleDateString("fr-FR")
                  : "—";
                const waHref = buildCustomerWhatsAppUrl(
                  order.customer_phone,
                  buildRenewalWhatsAppMessage({
                    orderNumber: order.order_number,
                    planLabel: order.plan_label,
                    activationEndFormatted: endFormatted,
                  })
                );

                return (
                  <tr key={order.id} className="hover:bg-[#F6F6F7]">
                    <td className="px-4 py-3 font-bold">
                      <Link href={`/admin/orders/${order.id}`} className="text-[#008060] hover:underline">
                        #{order.order_number}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <span className="block font-semibold">{order.customer_name}</span>
                      <span className="text-[#475569]">{order.customer_phone}</span>
                    </td>
                    <td className="px-4 py-3">{order.plan_label}</td>
                    <td className="px-4 py-3">
                      <span className="block font-semibold">{endFormatted}</span>
                      <span className={diffDays < 0 ? "text-[#B91C1C]" : "text-[#B45309]"}>
                        {diffDays < 0 ? `Expiré (${Math.abs(diffDays)}j)` : `Dans ${diffDays}j`}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <RenewalReminderButton
                        orderId={order.id}
                        initialSent={order.reminder_sent}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#008060] hover:underline"
                      >
                        Relancer WhatsApp →
                      </a>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
