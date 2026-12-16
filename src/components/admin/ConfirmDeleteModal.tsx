"use client";
// CLIENT: Reusable two-step confirmation dialog for safe deletions in Polaris Admin

import { AlertTriangle, Trash2, X } from "lucide-react";

export function ConfirmDeleteModal({
  open,
  title,
  description,
  confirmLabel = "Supprimer définitivement",
  loading = false,
  extraContent,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  loading?: boolean;
  extraContent?: React.ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
    >
      <div className="w-full max-w-md rounded-xl border border-[#E3E3E3] bg-white p-6 shadow-lg">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 text-[#B91C1C]">
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h3 className="text-base font-bold text-[#0F172A]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Fermer"
            className="rounded p-1 text-[#475569] hover:bg-[#F6F6F7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#475569]">
          {description}
        </p>

        {extraContent ? <div className="mt-3">{extraContent}</div> : null}

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F6F6F7]"
          >
            Annuler
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C] disabled:opacity-60"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{loading ? "Suppression..." : confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
