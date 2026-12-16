import Link from "next/link";
import { AdminTicketCard } from "@/components/admin/AdminTicketCard";
import { CreateTicketModal } from "@/components/admin/CreateTicketModal";
import { listAdminTickets } from "@/lib/admin-queries";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  path: "/admin/tickets",
  title: "Tickets Support — Polaris Admin",
  description: "Boîte de réception des tickets clients avec réponse e-mail.",
  noIndex: true,
});

const TABS = [
  { key: "all", label: "Tous" },
  { key: "ouvert", label: "Ouverts" },
  { key: "en_cours", label: "En cours" },
  { key: "resolu", label: "Résolus" },
  { key: "ferme", label: "Fermés" },
] as const;

export default async function AdminTicketsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const status = sp.status ?? "all";
  const q = (sp.q ?? "").trim().toLowerCase();
  const all = await listAdminTickets();

  const tickets = all.filter((t) => {
    if (status !== "all" && t.status !== status) return false;
    if (!q) return true;
    return (
      t.subject.toLowerCase().includes(q) ||
      t.customer_email.toLowerCase().includes(q) ||
      t.customer_name.toLowerCase().includes(q) ||
      String(t.ticket_number).includes(q.replace("#", ""))
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
          Tickets Support ({tickets.length})
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <form action="/admin/tickets" method="get" className="flex gap-2">
            <input type="hidden" name="status" value={status} />
            <input
              type="search"
              name="q"
              defaultValue={sp.q ?? ""}
              placeholder="N°, client, objet..."
              className="rounded-lg border border-[#E3E3E3] bg-white px-3 py-1.5 text-xs"
            />
            <button type="submit" className="rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white">
              Filtrer
            </button>
          </form>
          <CreateTicketModal />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#E3E3E3] pb-3">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={`/admin/tickets?status=${t.key}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
            className={
              status === t.key
                ? "rounded-lg bg-[#0F172A] px-3.5 py-1.5 text-xs font-semibold text-white"
                : "rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-1.5 text-xs font-medium text-[#475569] hover:border-[#008060]"
            }
          >
            {t.label}
          </Link>
        ))}
      </div>

      <div className="space-y-4">
        {tickets.length === 0 ? (
          <p className="rounded-xl border border-[#E3E3E3] bg-white p-6 text-sm text-[#475569]">
            Aucun ticket ne correspond à ce filtre.
          </p>
        ) : (
          tickets.map((t) => <AdminTicketCard key={t.id} ticket={t} />)
        )}
      </div>
    </div>
  );
}
