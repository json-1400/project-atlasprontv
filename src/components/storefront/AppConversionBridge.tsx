import Link from "next/link";
import { ArrowRight, RefreshCw } from "lucide-react";

export function AppConversionBridge({
  contextTitle = "Besoin d'un code actif pour votre application ?",
}: {
  contextTitle?: string;
}) {
  return (
    <div className="rounded-xl border border-[#7410DA] bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span className="inline-block rounded-md bg-[#F3E8FF] px-2.5 py-1 text-xs font-semibold text-[#7410DA]">
            Accès Officiel Atlas Pro ONTV
          </span>
          <h2 className="mt-2 text-lg font-bold text-[#0F172A] sm:text-xl">
            {contextTitle}
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            L&apos;application est gratuite : il vous faut un code PIN à 12 chiffres
            ou des identifiants Xtream actifs. Formule 12 mois à 40 € TTC, sans
            prélèvement immédiat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/commande/12-mois"
            className="inline-flex items-center gap-2 rounded-lg bg-[#7410DA] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5E0DB3]"
          >
            <span>Commander 12 Mois (40 €)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/abonnements/prolongation"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-4 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#7410DA]"
          >
            <RefreshCw className="h-4 w-4 text-[#7410DA]" aria-hidden="true" />
            <span>Prolonger un code</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
