import Link from "next/link";
import { Check, ShieldCheck, Mail, MessageCircle, RefreshCw } from "lucide-react";
import { PLANS, type PlanDefinition } from "@/lib/pricing";

const SINGLE_SCREEN_PLANS = PLANS.filter((p) => !p.isMultiScreen);
const MULTI_SCREEN_PLANS = PLANS.filter((p) => p.isMultiScreen);

export function PlanBuyBox({
  plan,
  allPlans = PLANS,
}: {
  plan: PlanDefinition;
  allPlans?: readonly PlanDefinition[];
}) {
  const singlePlans = allPlans.filter((p) => !p.isMultiScreen);
  const multiPlans = allPlans.filter((p) => p.isMultiScreen);
  return (
    <aside className="rounded-xl border border-[#E3E3E3] bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {plan.badge ? (
          <span
            className={
              plan.slug === "12-mois"
                ? "rounded-md bg-[#C8D83C] px-2.5 py-1 text-xs font-bold text-[#0F172A]"
                : "rounded-md bg-[#F3E8FF] px-2.5 py-1 text-xs font-semibold text-[#7410DA]"
            }
          >
            {plan.badge}
          </span>
        ) : (
          <span className="rounded-md bg-[#F6F6F7] px-2.5 py-1 text-xs font-semibold text-[#0F172A]">
            {plan.sku}
          </span>
        )}
        <span className="text-xs font-medium text-[#475569]">
          {plan.monthlyEquivalentEur}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-3">
        <span className="text-3xl font-bold text-[#0F172A]">
          {plan.priceEur} €
        </span>
        <span className="text-base text-[#94A3B8] line-through">
          {plan.compareAtEur} €
        </span>
        <span className="rounded bg-[#F3E8FF] px-2 py-0.5 text-xs font-bold text-[#7410DA]">
          -{plan.discountPercent}%
        </span>
        <span className="text-xs text-[#475569]">TTC · Sans reconduction auto</span>
      </div>

      {/* Variant Pills: 1 Screen */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#0F172A]">
          Formule 1 Écran
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {singlePlans.map((variant) => {
            const active = variant.slug === plan.slug;
            return (
              <Link
                key={variant.slug}
                href={`/abonnements/${variant.slug}`}
                className={
                  active
                    ? "rounded-lg border-2 border-[#7410DA] bg-[#F3E8FF] px-3 py-2 text-center text-xs font-bold text-[#7410DA]"
                    : "rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-center text-xs font-medium text-[#0F172A] hover:border-[#7410DA]"
                }
              >
                <span className="block">{variant.durationMonths} Mois</span>
                <span className="block text-[11px] font-semibold">{variant.priceEur} €</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Variant Pills: Multi-Screens 12M */}
      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#0F172A]">
          Multi-Écrans (12 Mois Uniquement)
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {multiPlans.map((variant) => {
            const active = variant.slug === plan.slug;
            return (
              <Link
                key={variant.slug}
                href={`/abonnements/${variant.slug}`}
                className={
                  active
                    ? "rounded-lg border-2 border-[#7410DA] bg-[#F3E8FF] px-3 py-2 text-center text-xs font-bold text-[#7410DA]"
                    : "rounded-lg border border-[#E3E3E3] bg-white px-3 py-2 text-center text-xs font-medium text-[#0F172A] hover:border-[#7410DA]"
                }
              >
                <span className="block">{variant.devicesCount} Écrans</span>
                <span className="block text-[11px] font-semibold">{variant.priceEur} €</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3-Point Value List */}
      <ul className="mt-6 space-y-2.5 border-t border-[#E3E3E3] pt-5">
        {plan.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-[#1E293B]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7410DA]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Primary Emerald CTA */}
      <Link
        href={`/commande/${plan.slug}`}
        className="mt-6 block w-full rounded-lg bg-[#7410DA] px-5 py-3.5 text-center text-base font-semibold text-white hover:bg-[#5E0DB3]"
      >
        Commander maintenant — {plan.priceEur}€
      </Link>

      <div className="mt-3 text-center">
        <Link
          href="/abonnements/prolongation"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7410DA] hover:underline"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Déjà client ? Prolonger sans connexion compte →</span>
        </Link>
      </div>

      {/* 3-Icon Reassurance Strip */}
      <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#E3E3E3] pt-4 text-center text-[11px] text-[#475569]">
        <div className="flex flex-col items-center gap-1">
          <ShieldCheck className="h-4 w-4 text-[#7410DA]" aria-hidden="true" />
          <span>Zéro débit immédiat</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Mail className="h-4 w-4 text-[#7410DA]" aria-hidden="true" />
          <span>Lien par e-mail</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <MessageCircle className="h-4 w-4 text-[#7410DA]" aria-hidden="true" />
          <span>Support WhatsApp</span>
        </div>
      </div>
    </aside>
  );
}
