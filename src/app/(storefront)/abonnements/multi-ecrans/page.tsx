import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { FaqAccordion } from "@/components/storefront/FaqAccordion";
import { PLANS } from "@/lib/pricing";
import { buildCollectionPageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";
import type { FaqEntry } from "@/lib/schema-core";

export const metadata = buildPageMetadata({
  path: "/abonnements/multi-ecrans",
  title: "Abonnement Atlas Pro Multi-Écrans 12 Mois (2 à 4 TV)",
  description:
    "Regardez Atlas Pro ONTV en simultané sur 2, 3 ou 4 écrans pendant 12 mois. Formules multi-connexions dès 60 € TTC.",
});

const MULTI_PLANS = PLANS.filter((p) => p.isMultiScreen);

const MULTI_FAQS: readonly FaqEntry[] = [
  {
    question: "Les offres Multi-Écrans existent-elles en durée 3 ou 6 mois ?",
    answer:
      "Non, toutes les formules Multi-Écrans (2, 3 et 4 connexions simultanées) sont proposées exclusivement sur une durée de 12 mois (60 €, 80 € et 100 € TTC).",
  },
  {
    question: "Puis-je mixer une Smart TV, une box Android et un iPhone sur la même formule ?",
    answer:
      "Oui, chaque connexion simultanée peut fonctionner sur l'appareil de votre choix (TV Android, Fire Stick, Samsung/LG via lecteur, PC Windows ou iPhone via Xtream Codes).",
  },
  {
    question: "Les écrans doivent-ils être connectés sur le même Wi-Fi ?",
    answer:
      "Chaque poste utilise sa propre connexion dans la limite du nombre d'écrans inclus dans votre forfait (2, 3 ou 4 flux au même instant).",
  },
];

export default function MultiEcransHubPage() {
  const breadcrumbs = [
    { label: "Accueil", href: "/" },
    { label: "Abonnements", href: "/abonnements" },
    { label: "Multi-Écrans" },
  ] as const;

  const schemaGraph = buildCollectionPageGraph({
    path: "/abonnements/multi-ecrans",
    title: "Abonnement Atlas Pro Multi-Écrans 12 Mois (2 à 4 TV)",
    description:
      "Regardez Atlas Pro ONTV en simultané sur 2, 3 ou 4 écrans pendant 12 mois. Formules multi-connexions dès 60 € TTC.",
    breadcrumbs,
    items: MULTI_PLANS.map((p) => ({ name: p.name, path: `/abonnements/${p.slug}` })),
    faqs: MULTI_FAQS,
  });

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <span className="inline-block rounded-md bg-[#F3E8FF] px-2.5 py-1 text-xs font-semibold text-[#7410DA]">
          Offres Foyer 12 Mois Uniquement
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Abonnements Atlas Pro Multi-Écrans (12 Mois Uniquement)
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569]">
          Équipez plusieurs téléviseurs, boîtiers ou tablettes dans le même foyer
          sans coupure de session : choisissez 2, 3 ou 4 connexions simultanées
          valables 12 mois complets.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {MULTI_PLANS.map((plan) => (
          <article
            key={plan.slug}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E3E3E3] bg-white"
          >
            <div>
              <Image
                src={plan.imagePath}
                alt={plan.imageAlt}
                width={1200}
                height={900}
                sizes="(max-width: 768px) 100vw, 360px"
                className="h-auto w-full border-b border-[#E3E3E3] object-cover"
              />
              <div className="p-5">
                <h2 className="text-lg font-bold text-[#0F172A]">{plan.shortTitle}</h2>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#0F172A]">{plan.priceEur} €</span>
                  <span className="text-sm text-[#94A3B8] line-through">{plan.compareAtEur} €</span>
                </div>
                <ul className="mt-4 space-y-2 text-xs text-[#475569]">
                  {plan.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7410DA]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex gap-2 border-t border-[#E3E3E3] p-5">
              <Link
                href={`/abonnements/${plan.slug}`}
                className="flex-1 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-3 py-2.5 text-center text-xs font-semibold text-[#0F172A]"
              >
                Détails
              </Link>
              <Link
                href={`/commande/${plan.slug}`}
                className="flex-1 rounded-lg bg-[#7410DA] px-3 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#5E0DB3]"
              >
                Commander
              </Link>
            </div>
          </article>
        ))}
      </section>

      <FaqAccordion title="Questions fréquentes Multi-Écrans" items={MULTI_FAQS} />
    </div>
  );
}
