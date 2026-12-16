"use client";
// CLIENT: Left-pane session tabs and conversation list with live online/offline dots for /admin/chat

import {
  isVisitorRecentlyActive,
  type AdminChatSessionItem,
} from "./AdminChatThread";

export function AdminChatSessionList({
  tab,
  sessions,
  selectedId,
  onTabChange,
  onSelectSession,
}: {
  tab: "open" | "closed";
  sessions: readonly AdminChatSessionItem[];
  selectedId: string | null;
  onTabChange: (next: "open" | "closed") => void;
  onSelectSession: (id: string) => void;
}) {
  return (
    <div className="space-y-3 lg:col-span-4">
      <div className="flex gap-2">
        {(["open", "closed"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => onTabChange(key)}
            className={
              tab === key
                ? "flex-1 rounded-lg bg-[#0F172A] py-2 text-xs font-semibold text-white"
                : "flex-1 rounded-lg border border-[#E3E3E3] bg-white py-2 text-xs font-medium text-[#475569]"
            }
          >
            {key === "open" ? "Ouvertes" : "Clôturées"}
          </button>
        ))}
      </div>

      <div className="max-h-[550px] divide-y divide-[#E3E3E3] overflow-y-auto rounded-xl border border-[#E3E3E3] bg-white">
        {sessions.length === 0 ? (
          <p className="p-6 text-center text-xs text-[#475569]">
            Aucune conversation dans cet onglet.
          </p>
        ) : (
          sessions.map((s) => {
            const selected = s.id === selectedId;
            const activeNow = isVisitorRecentlyActive(s);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectSession(s.id)}
                className={`block w-full p-3.5 text-left hover:bg-[#F6F6F7] ${
                  selected ? "bg-[#ECFDF5]" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 truncate text-xs font-bold text-[#0F172A]">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        activeNow ? "bg-[#008060]" : "bg-[#F59E0B]"
                      }`}
                      title={activeNow ? "En ligne" : "Hors ligne"}
                    />
                    <span className="truncate">{s.visitor_name}</span>
                  </span>
                  {s.unread_admin_count > 0 ? (
                    <span className="rounded-full bg-[#008060] px-2 py-0.5 text-[10px] font-bold text-white">
                      {s.unread_admin_count}
                    </span>
                  ) : null}
                </div>
                <p className="truncate text-[11px] text-[#475569]">
                  {s.visitor_email}
                </p>
                <p className="mt-1 truncate text-xs text-[#1E293B]">
                  {s.last_message_preview ?? "—"}
                </p>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
