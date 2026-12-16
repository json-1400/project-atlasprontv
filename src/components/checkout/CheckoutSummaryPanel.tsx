"use client";
// CLIENT: Mobile collapsible and desktop sticky order summary panels for Checkout

import { ChevronDown, ShieldCheck } from "lucide-react";
import type { PlanDefinition } from "@/lib/pricing";

export function CheckoutSummaryMobile({
  plan,
  appliedCoupon,
  totalPrice,
}: {
  plan: PlanDefinition;
  appliedCoupon: { code: string; discountEur: number } | null;
  totalPrice: number;
}) {
  return (
    <div className="lg:hidden">
      <details className="rounded-xl border border-[#E3E3E3] bg-white p-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-[#0F172A]">
          <span className="inline-flex items-center gap-1.5">
            <span>Récapitulatif ({plan.shortTitle})</span>
            <ChevronDown className="h-4 w-4 text-[#475569]" aria-hidden="true" />
          </span>
          <span className="text-base text-[#7410DA]">{totalPrice} €</span>
        </summary>
        <div className="mt-3 space-y-1.5 border-t border-[#E3E3E3] pt-3 text-xs text-[#475569]">
          <p>
            Formule : <strong className="text-[#0F172A]">{plan.name}</strong>
          </p>
          <p>Connexions : {plan.devicesCount} écran(s)</p>
          <p>Tarif : {plan.priceEur} € TTC</p>
          {appliedCoupon ? (
            <p className="text-[#7410DA]">
              Code {appliedCoupon.code} : -{appliedCoupon.discountEur} €
            </p>
          ) : null}
        </div>
      </details>
    </div>
  );
}

export function CheckoutSummaryDesktop({
  plan,
  appliedCoupon,
  totalPrice,
}: {
  plan: PlanDefinition;
  appliedCoupon: { code: string; discountEur: number } | null;
  totalPrice: number;
}) {
  return (
    <aside className="hidden lg:col-span-5 lg:block">
      <div className="sticky top-8 rounded-xl border border-[#E3E3E3] bg-white p-6">
        <h2 className="text-lg font-bold text-[#0F172A]">Récapitulatif</h2>
        <dl className="mt-4 space-y-3 border-t border-[#E3E3E3] pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-[#475569]">Formule</dt>
            <dd className="font-semibold text-[#0F172A]">{plan.shortTitle}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#475569]">Durée</dt>
            <dd className="text-[#0F172A]">{plan.durationMonths} mois</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#475569]">Connexions simultanées</dt>
            <dd className="text-[#0F172A]">{plan.devicesCount} écran(s)</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#475569]">Sous-total TTC</dt>
            <dd className="text-[#0F172A]">{plan.priceEur} €</dd>
          </div>
          {appliedCoupon ? (
            <div className="flex justify-between text-[#7410DA]">
              <dt>Remise ({appliedCoupon.code})</dt>
              <dd>-{appliedCoupon.discountEur} €</dd>
            </div>
          ) : null}
          <div className="flex justify-between border-t border-[#E3E3E3] pt-3 text-base font-bold text-[#0F172A]">
            <dt>Total TTC à régler</dt>
            <dd>{totalPrice} €</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-3.5 text-xs text-[#475569]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#7410DA]" aria-hidden="true" />
          <span>
            Aucune carte bancaire n&apos;est demandée sur cette page. Vous recevez un
            lien sécurisé avant tout règlement.
          </span>
        </div>
      </div>
    </aside>
  );
}
