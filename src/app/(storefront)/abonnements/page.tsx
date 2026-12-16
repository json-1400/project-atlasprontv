import Image from "next/image";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { listActiveProductsFromDbOrFallback } from "@/lib/catalog-server";
import { buildCollectionPageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/abonnements",
  title: "Abonnements Atlas Pro ONTV — Formules 3, 6 & 12 Mois",
  description:
    "Comparez nos abonnements Atlas Pro ONTV en France : 3 mois à 20 €, 6 mois à 30 €, 12 mois à 40 € et offres multi-écrans.",
});

export default async function AbonnementsHubPage() {
  const plans = await listActiveProductsFromDbOrFallback();
  const breadcrumbs = [{ label: "Accueil", href: "/" }, { label: "Abonnements" }] as const;
  const schemaGraph = buildCollectionPageGraph({
    path: "/abonnements",
    title: "Abonnements Atlas Pro ONTV — Formules 3, 6 & 12 Mois",
    description:
      "Comparez nos abonnements Atlas Pro ONTV en France : 3 mois à 20 €, 6 mois à 30 €, 12 mois à 40 € et offres multi-écrans.",
    breadcrumbs,
    items: plans.map((p) => ({ name: p.name, path: `/abonnements/${p.slug}` })),
  });

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Abonnements Atlas Pro ONTV : Toutes nos Formules
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569]">
          Choisissez votre abonnement Atlas Pro ONTV selon la durée (3, 6 ou 12 mois)
          ou le nombre d&apos;écrans simultanés (2 à 4 appareils sur 12 mois). Aucun
          prélèvement immédiat lors de la commande : vous réglez via le lien sécurisé
          envoyé par e-mail et WhatsApp.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/abonnements/multi-ecrans"
            className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#7410DA]"
          >
            Voir les offres Multi-Écrans (12 Mois) →
          </Link>
          <Link
            href="/abonnements/prolongation"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7410DA] bg-[#F3E8FF] px-4 py-2 text-xs font-semibold text-[#7410DA]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prolonger un code sans compte client</span>
          </Link>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.slug}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E3E3E3] bg-white"
          >
            <div>
              <Link href={`/abonnements/${plan.slug}`}>
                <Image
                  src={plan.imagePath}
                  alt={plan.imageAlt}
                  width={1200}
                  height={900}
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="h-auto w-full border-b border-[#E3E3E3] object-cover"
                />
              </Link>
              <div className="p-5">
                {plan.badge ? (
                  <span className="inline-block rounded bg-[#F3E8FF] px-2 py-0.5 text-xs font-semibold text-[#7410DA]">
                    {plan.badge}
                  </span>
                ) : null}
                <h2 className="mt-2 text-lg font-bold text-[#0F172A]">
                  <Link href={`/abonnements/${plan.slug}`} className="hover:text-[#7410DA]">
                    {plan.name}
                  </Link>
                </h2>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#0F172A]">
                    {plan.priceEur} €
                  </span>
                  <span className="text-sm text-[#94A3B8] line-through">
                    {plan.compareAtEur} €
                  </span>
                  <span className="text-xs font-semibold text-[#7410DA]">
                    ({plan.monthlyEquivalentEur})
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#475569]">{plan.summary}</p>
              </div>
            </div>
            <div className="flex gap-2 border-t border-[#E3E3E3] p-5">
              <Link
                href={`/abonnements/${plan.slug}`}
                className="flex-1 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-3 py-2.5 text-center text-xs font-semibold text-[#0F172A] hover:border-[#7410DA]"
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
    </div>
  );
}
