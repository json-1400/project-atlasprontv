"use client";
// CLIENT: Reusable canned quick-reply picker with 1-click insert and inline template creation

import { useEffect, useState } from "react";
import { Plus, Trash2, Zap } from "lucide-react";
import { z } from "zod";

const replyItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
});

const listResSchema = z.object({
  replies: z.array(replyItemSchema).default([]),
});

export type CannedReplyItem = z.infer<typeof replyItemSchema>;

export function CannedRepliesPicker({
  onInsert,
}: {
  onInsert: (text: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const [replies, setReplies] = useState<CannedReplyItem[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  async function loadReplies() {
    try {
      const res = await fetch("/api/admin/canned-replies", { cache: "no-store" });
      const json: unknown = await res.json();
      const parsed = listResSchema.safeParse(json);
      if (parsed.success) setReplies(parsed.data.replies);
    } catch {
      // Ignore network hiccup
    }
  }

  useEffect(() => {
    if (open && replies.length === 0) {
      void loadReplies();
    }
  }, [open, replies.length]);

  async function handleAdd() {
    if (!title.trim() || !body.trim()) return;
    const res = await fetch("/api/admin/canned-replies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body }),
    });
    if (res.ok) {
      setTitle("");
      setBody("");
      setAdding(false);
      await loadReplies();
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/canned-replies?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setReplies((prev) => prev.filter((r) => r.id !== id));
    }
  }

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="inline-flex items-center gap-1 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] hover:border-[#008060]"
      >
        <Zap className="h-3 w-3 text-[#008060]" aria-hidden="true" />
        <span>Réponses rapides</span>
      </button>

      {open ? (
        <div className="absolute bottom-full left-0 z-40 mb-2 w-80 rounded-xl border border-[#E3E3E3] bg-white p-3 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-[#0F172A]">Modèles enregistrés</span>
            <button
              type="button"
              onClick={() => setAdding((p) => !p)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#008060] hover:underline"
            >
              <Plus className="h-3 w-3" />
              <span>Ajouter</span>
            </button>
          </div>

          {adding ? (
            <div className="mb-2 space-y-1.5 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-2">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Titre court (ex. Guide LG)"
                className="w-full rounded border border-[#E3E3E3] bg-white px-2 py-1 text-xs"
              />
              <textarea
                rows={2}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Texte complet de la réponse..."
                className="w-full rounded border border-[#E3E3E3] bg-white px-2 py-1 text-xs"
              />
              <button
                type="button"
                onClick={() => void handleAdd()}
                className="w-full rounded bg-[#008060] py-1 text-[11px] font-semibold text-white"
              >
                Enregistrer le modèle
              </button>
            </div>
          ) : null}

          <div className="max-h-52 space-y-1 overflow-y-auto">
            {replies.length === 0 ? (
              <p className="py-2 text-center text-[11px] text-[#475569]">
                Aucun modèle trouvé.
              </p>
            ) : (
              replies.map((r) => (
                <div
                  key={r.id}
                  className="flex items-start justify-between gap-2 rounded-lg p-1.5 hover:bg-[#F6F6F7]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onInsert(r.body);
                      setOpen(false);
                    }}
                    className="flex-1 text-left"
                  >
                    <p className="text-xs font-semibold text-[#0F172A]">{r.title}</p>
                    <p className="line-clamp-2 text-[11px] text-[#475569]">{r.body}</p>
                  </button>
                  <button
                    type="button"
                    aria-label={`Supprimer ${r.title}`}
                    onClick={() => void handleDelete(r.id)}
                    className="rounded p-1 text-[#94A3B8] hover:text-[#B91C1C]"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
