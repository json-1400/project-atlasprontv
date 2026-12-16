import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LookupForm } from "@/components/support/LookupForm";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/suivi",
  title: "Suivi de Commande — Atlas Pro ONTV Net",
  description:
    "Consultez en direct l'avancement de votre demande de commande Atlas Pro ONTV Net.",
  noIndex: true,
});

export default function SuiviPage() {
  const breadcrumbs = [{ label: "Accueil", href: "/" }, { label: "Suivi de commande" }] as const;

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={breadcrumbs} />
      <header className="rounded-xl border border-[#E3E3E3] bg-white p-6">
        <h1 className="text-2xl font-bold text-[#0F172A] sm:text-3xl">
          Suivi de Commande
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          Saisissez votre numéro de commande et l&apos;adresse e-mail utilisée lors de
          votre demande pour suivre la livraison de votre lien de paiement ou de vos
          identifiants.
        </p>
      </header>

      <LookupForm />

      <p className="text-center text-xs text-[#475569]">
        Besoin d&apos;assistance ?{" "}
        <Link href="/support" className="font-semibold text-[#7410DA] hover:underline">
          Ouvrir un ticket support →
        </Link>
      </p>
    </div>
  );
}
