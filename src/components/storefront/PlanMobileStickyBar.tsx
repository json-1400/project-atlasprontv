import Link from "next/link";
import type { PlanDefinition } from "@/lib/pricing";

export function PlanMobileStickyBar({ plan }: { plan: PlanDefinition }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E3E3E3] bg-white px-4 py-3 lg:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#475569]">{plan.shortTitle}</p>
          <p className="text-lg font-bold text-[#0F172A]">{plan.priceEur} € TTC</p>
        </div>
        <Link
          href={`/commande/${plan.slug}`}
          className="rounded-lg bg-[#7410DA] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5E0DB3]"
        >
          Commander — {plan.priceEur}€
        </Link>
      </div>
    </div>
  );
}
