"use client";
// CLIENT: Expandable promo code input validated server-side via /api/coupons/validate

import { useState } from "react";
import { Tag } from "lucide-react";
import { z } from "zod";
import type { PlanSlug } from "@/lib/pricing";

const couponApiSchema = z.object({
  valid: z.boolean(),
  normalizedCode: z.string().nullable().optional(),
  discountEur: z.number().optional().default(0),
  message: z.string().optional().default(""),
});

export function PromoCodeBox({
  planSlug,
  devicesCount,
  appliedCoupon,
  feedback,
  onCouponChange,
  onFeedbackChange,
}: {
  planSlug: string;
  devicesCount: number;
  appliedCoupon: { code: string; discountEur: number } | null;
  feedback: string;
  onCouponChange: (coupon: { code: string; discountEur: number } | null) => void;
  onFeedbackChange: (msg: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");

  async function handleValidate() {
    onFeedbackChange("");
    if (!input.trim()) return;
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planSlug,
          devicesCount,
          couponCode: input.trim(),
        }),
      });
      const json: unknown = await res.json();
      const parsed = couponApiSchema.parse(json);
      if (parsed.valid && parsed.normalizedCode) {
        onCouponChange({
          code: parsed.normalizedCode,
          discountEur: parsed.discountEur,
        });
        onFeedbackChange(parsed.message);
      } else {
        onCouponChange(null);
        onFeedbackChange(parsed.message || "Code invalide.");
      }
    } catch {
      onFeedbackChange("Impossible de vérifier le code promo.");
    }
  }

  return (
    <div className="border-t border-[#E3E3E3] pt-4">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7410DA] hover:underline"
      >
        <Tag className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Vous avez un code promo ?</span>
      </button>

      {open ? (
        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Saisissez votre code promo"
            className="flex-1 rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleValidate}
            className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#7410DA]"
          >
            Appliquer
          </button>
        </div>
      ) : null}

      {feedback ? (
        <p
          className={
            appliedCoupon
              ? "mt-2 text-xs font-semibold text-[#15803D]"
              : "mt-2 text-xs font-medium text-[#B91C1C]"
          }
        >
          {feedback}
        </p>
      ) : null}
    </div>
  );
}
