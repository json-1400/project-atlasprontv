import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { FaqAccordion } from "@/components/storefront/FaqAccordion";
import { DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import { PLANS } from "@/lib/pricing";
import { buildSimplePageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";
import type { FaqEntry } from "@/lib/schema-core";

export const metadata = buildPageMetadata({
  path: "/abonnements/prolongation",
  title: "Prolongation & Renouvellement Atlas Pro ONTV sans Compte",
  description:
    "Renouvelez votre abonnement Atlas Pro ONTV directement sans connexion à un espace client. Choisissez votre durée en 1 minute.",
});

const PROLONGATION_FAQS: readonly FaqEntry[] = [
  {
    question: "Dois-je me connecter à un espace client pour renouveler mon abonnement ?",
    answer: DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
  },
  {
    question: "Dois-je saisir mon ancien code PIN ou mon adresse MAC lors de la commande ?",
    answer:
      "Non, le formulaire de commande ne demande aucun ancien code ni adresse MAC. Indiquez simplement votre nom, votre e-mail et votre numéro WhatsApp pour recevoir le lien de paiement puis vos nouveaux identifiants.",
  },
  {
    question: "Puis-je changer de durée ou passer au Multi-Écrans lors du renouvellement ?",
    answer:
      "Oui, vous pouvez choisir librement 3 mois (20 €), 6 mois (30 €), 12 mois (40 €) ou une formule Multi-Écrans 12 mois (2 à 4 écrans).",
  },
];

export default function ProlongationPage() {
  const breadcrumbs = [
    { label: "Accueil", href: "/" },
    { label: "Abonnements", href: "/abonnements" },
    { label: "Prolongation" },
  ] as const;

  const schemaGraph = buildSimplePageGraph({
    path: "/abonnements/prolongation",
    title: "Prolongation & Renouvellement Atlas Pro ONTV sans Compte",
    description:
      "Renouvelez votre abonnement Atlas Pro ONTV directement sans connexion à un espace client. Choisissez votre durée en 1 minute.",
    breadcrumbs,
    faqs: PROLONGATION_FAQS,
  });

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <span className="inline-block rounded-md bg-[#F3E8FF] px-2.5 py-1 text-xs font-semibold text-[#7410DA]">
          Renouvellement Direct · Zéro Espace Client Requis
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Prolongation Atlas Pro ONTV : Renouveler sans Espace Client
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
          Votre code Atlas Pro arrive à expiration ou vient d&apos;expirer ? Aucune
          connexion à un espace client n&apos;est nécessaire : sélectionnez la durée
          souhaitée ci-dessous pour passer votre demande en moins d&apos;une minute.
        </p>

        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            "Aucun mot de passe client à retrouver",
            "Aucun prélèvement automatique",
            "Livraison rapide par e-mail & WhatsApp",
          ].map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-3 py-2.5 text-xs font-medium text-[#0F172A]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7410DA]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </header>

      <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#0F172A]">
          Choisissez votre formule de prolongation
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.slug}
              className="flex flex-col justify-between rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-4"
            >
              <div>
                <p className="text-sm font-bold text-[#0F172A]">{plan.shortTitle}</p>
                <p className="mt-1 text-2xl font-bold text-[#0F172A]">{plan.priceEur} €</p>
                <p className="mt-1 text-xs text-[#475569]">{plan.monthlyEquivalentEur}</p>
              </div>
              <Link
                href={`/commande/${plan.slug}`}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#7410DA] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5E0DB3]"
              >
                <span>Prolonger ({plan.priceEur}€)</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <FaqAccordion title="Questions fréquentes sur la prolongation" items={PROLONGATION_FAQS} />
    </div>
  );
}
