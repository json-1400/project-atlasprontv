import type { OrderEventRow } from "@/lib/supabase-server";

export function OrderTimeline({ events }: { events: readonly OrderEventRow[] }) {
  return (
    <section className="rounded-xl border border-[#E3E3E3] bg-white p-5">
      <h2 className="text-base font-bold text-[#0F172A]">
        Historique d&apos;activité ({events.length})
      </h2>
      {events.length === 0 ? (
        <p className="mt-2 text-xs text-[#475569]">
          Aucun événement enregistré pour le moment (les prochains envois et
          changements de statut apparaîtront ici).
        </p>
      ) : (
        <ul className="mt-3 space-y-2.5 text-xs">
          {events.map((ev) => (
            <li
              key={ev.id}
              className="flex flex-wrap items-baseline justify-between gap-2 border-l-2 border-[#008060] pl-3"
            >
              <span className="font-medium text-[#0F172A]">{ev.summary}</span>
              <span className="text-[11px] text-[#475569]">
                {new Date(ev.created_at).toLocaleString("fr-FR")}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
