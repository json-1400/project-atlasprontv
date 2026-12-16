import Link from "next/link";
import { Download } from "lucide-react";
import { CreateOrderModal } from "@/components/admin/CreateOrderModal";
import { OrdersBulkTable } from "@/components/admin/OrdersBulkTable";
import { listAdminOrders } from "@/lib/admin-queries";
import { listActiveProductsFromDbOrFallback } from "@/lib/catalog-server";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  path: "/admin/orders",
  title: "Commandes — Polaris Admin",
  description: "Gestion, export CSV et actions groupées des commandes.",
  noIndex: true,
});

const TABS = [
  { key: "all", label: "Toutes" },
  { key: "a_traiter", label: "À traiter" },
  { key: "unpaid_24h", label: "Impayées >24h" },
  { key: "en_cours", label: "En cours" },
  { key: "activees", label: "Activées" },
  { key: "annulees", label: "Annulées" },
] as const;

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; q?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const tab = sp.tab ?? "all";
  const query = sp.q ?? "";
  const page = Math.max(1, Number(sp.page ?? "1") || 1);
  const pageSize = 25;

  const [{ orders, total }, activePlans] = await Promise.all([
    listAdminOrders({ tab, query, page, pageSize }),
    listActiveProductsFromDbOrFallback(),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const exportHref = `/api/admin/orders/export?tab=${encodeURIComponent(tab)}${
    query ? `&q=${encodeURIComponent(query)}` : ""
  }`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
          Commandes ({total})
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <form action="/admin/orders" method="get" className="flex gap-2">
            <input type="hidden" name="tab" value={tab} />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="N°, e-mail, tél ou code..."
              className="rounded-lg border border-[#E3E3E3] bg-white px-3 py-1.5 text-xs focus:border-[#008060] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white"
            >
              Filtrer
            </button>
          </form>
          <a
            href={exportHref}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#008060]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CSV</span>
          </a>
          <CreateOrderModal plans={activePlans} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#E3E3E3] pb-3">
        {TABS.map((t) => {
          const active = tab === t.key;
          const href = `/admin/orders?tab=${t.key}${
            query ? `&q=${encodeURIComponent(query)}` : ""
          }`;
          return (
            <Link
              key={t.key}
              href={href}
              className={
                active
                  ? "rounded-lg bg-[#0F172A] px-3.5 py-1.5 text-xs font-semibold text-white"
                  : "rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-1.5 text-xs font-medium text-[#475569] hover:border-[#008060]"
              }
            >
              {t.label}
            </Link>
          );
        })}
      </div>

      <OrdersBulkTable orders={orders} />

      {totalPages > 1 ? (
        <div className="flex items-center justify-between text-xs">
          <span>
            Page {page} / {totalPages}
          </span>
          <div className="flex gap-2">
            {page > 1 ? (
              <Link
                href={`/admin/orders?tab=${tab}&page=${page - 1}${
                  query ? `&q=${encodeURIComponent(query)}` : ""
                }`}
                className="rounded border border-[#E3E3E3] bg-white px-3 py-1.5 font-semibold"
              >
                Précédent
              </Link>
            ) : null}
            {page < totalPages ? (
              <Link
                href={`/admin/orders?tab=${tab}&page=${page + 1}${
                  query ? `&q=${encodeURIComponent(query)}` : ""
                }`}
                className="rounded border border-[#E3E3E3] bg-white px-3 py-1.5 font-semibold"
              >
                Suivant
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
