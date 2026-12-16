import Link from "next/link";
import { CustomerCreateModal } from "@/components/admin/CustomerCreateModal";
import { listAdminCustomersFiltered } from "@/lib/admin-customer-queries";
import { CRM_CUSTOMER_TAGS } from "@/lib/crm-server";
import { buildPageMetadata } from "@/lib/seo";
import { buildCustomerWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  path: "/admin/customers",
  title: "Clients — Polaris Admin",
  description: "Gestion complète des fiches clients, segments CRM et valeur vie (LTV).",
  noIndex: true,
});

export default async function AdminCustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; tag?: string }>;
}) {
  const sp = await searchParams;
  const query = sp.q ?? "";
  const activeTag = sp.tag ?? "";
  const customers = await listAdminCustomersFiltered(query, activeTag);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
          Clients ({customers.length})
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          <form action="/admin/customers" method="get" className="flex gap-2">
            {activeTag ? <input type="hidden" name="tag" value={activeTag} /> : null}
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Nom, e-mail ou téléphone..."
              className="rounded-lg border border-[#E3E3E3] bg-white px-3 py-1.5 text-xs focus:border-[#008060] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white"
            >
              Rechercher
            </button>
          </form>
          <CustomerCreateModal />
        </div>
      </div>

      {/* CRM Segment Tag Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href={`/admin/customers${query ? `?q=${encodeURIComponent(query)}` : ""}`}
          className={
            !activeTag
              ? "rounded-full bg-[#0F172A] px-3 py-1 text-xs font-semibold text-white"
              : "rounded-full border border-[#E3E3E3] bg-white px-3 py-1 text-xs font-medium text-[#475569] hover:border-[#008060]"
          }
        >
          Tous
        </Link>
        {CRM_CUSTOMER_TAGS.map((tag) => {
          const isCurrent = activeTag === tag;
          const href = `/admin/customers?tag=${encodeURIComponent(tag)}${
            query ? `&q=${encodeURIComponent(query)}` : ""
          }`;
          return (
            <Link
              key={tag}
              href={href}
              className={
                isCurrent
                  ? "rounded-full bg-[#008060] px-3 py-1 text-xs font-semibold text-white"
                  : "rounded-full border border-[#E3E3E3] bg-white px-3 py-1 text-xs font-medium text-[#475569] hover:border-[#008060]"
              }
            >
              {tag}
            </Link>
          );
        })}
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E3E3E3] bg-white">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E3E3E3] bg-[#F6F6F7] text-[#475569]">
              <th className="px-4 py-3 font-semibold">Client &amp; Tags</th>
              <th className="px-4 py-3 font-semibold">E-mail</th>
              <th className="px-4 py-3 font-semibold">Téléphone</th>
              <th className="px-4 py-3 font-semibold">Commandes</th>
              <th className="px-4 py-3 font-semibold">LTV (€)</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3E3E3]">
            {customers.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-[#475569]">
                  Aucun client trouvé.
                </td>
              </tr>
            ) : (
              customers.map((c) => {
                const waHref = buildCustomerWhatsAppUrl(
                  c.phone_e164,
                  `Bonjour ${c.full_name}, message de l'équipe ATLASPRONTV.`
                );
                return (
                  <tr key={c.id} className="hover:bg-[#F6F6F7]">
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/customers/${c.id}`}
                        className="font-semibold text-[#0F172A] hover:text-[#008060] hover:underline"
                      >
                        {c.full_name}
                      </Link>
                      {c.tags && c.tags.length > 0 ? (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {c.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-semibold text-[#008060]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-[#475569]">{c.email}</td>
                    <td className="px-4 py-3 font-mono">{c.phone_e164}</td>
                    <td className="px-4 py-3">{c.orders_count}</td>
                    <td className="px-4 py-3 font-bold text-[#008060]">
                      {c.total_spent_eur.toFixed(2)} €
                    </td>
                    <td className="px-4 py-3 space-x-3">
                      <Link
                        href={`/admin/customers/${c.id}`}
                        className="font-semibold text-[#0F172A] hover:text-[#008060] hover:underline"
                      >
                        Modifier / 360° →
                      </Link>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#008060] hover:underline"
                      >
                        WhatsApp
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
