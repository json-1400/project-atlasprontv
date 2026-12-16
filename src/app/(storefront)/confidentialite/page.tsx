import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { buildSimplePageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/confidentialite",
  title: "Politique de Confidentialité & RGPD — Atlas Pro ONTV Net",
  description:
    "Informations sur la collecte minimale de données, la sécurité des échanges et vos droits RGPD sur atlasprontv.net.",
});

export default function ConfidentialitePage() {
  const breadcrumbs = [
    { label: "Accueil", href: "/" },
    { label: "Politique de Confidentialité" },
  ] as const;

  const schemaGraph = buildSimplePageGraph({
    path: "/confidentialite",
    title: "Politique de Confidentialité & RGPD — Atlas Pro ONTV Net",
    description:
      "Informations sur la collecte minimale de données, la sécurité des échanges et vos droits RGPD sur atlasprontv.net.",
    breadcrumbs,
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="space-y-6 rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-[#0F172A] sm:text-3xl">
          Politique de Confidentialité et Protection des Données
        </h1>
        <p className="text-sm text-[#475569]">
          Atlas Pro ONTV Net applique une politique de collecte minimale des données
          personnelles conformément aux principes du RGPD.
        </p>

        <section className="space-y-2 text-sm text-[#475569]">
          <h2 className="text-lg font-bold text-[#0F172A]">1. Données collectées</h2>
          <p>
            Lors d&apos;une demande de commande ou d&apos;un ticket support, nous
            enregistrons uniquement votre nom, votre adresse e-mail, votre numéro de
            téléphone/WhatsApp au format international et les détails de la formule
            choisie. Aucune donnée bancaire n&apos;est collectée ni stockée sur
            atlasprontv.net.
          </p>
        </section>

        <section className="space-y-2 text-sm text-[#475569]">
          <h2 className="text-lg font-bold text-[#0F172A]">2. Finalités et sécurité</h2>
          <p>
            Ces informations servent exclusivement à l&apos;envoi du lien de paiement, à
            la livraison de vos accès numériques, au suivi sur{" "}
            <Link href="/suivi" className="text-[#7410DA] underline">
              /suivi
            </Link>{" "}
            et à l&apos;assistance technique. Les adresses IP utilisées pour le contrôle
            anti-spam sont hachées avec un sel cryptographique.
          </p>
        </section>

        <section className="space-y-2 text-sm text-[#475569]">
          <h2 className="text-lg font-bold text-[#0F172A]">3. Vos droits</h2>
          <p>
            Vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression
            de vos données en contactant contact@atlasprontv.net ou via{" "}
            <Link href="/support" className="text-[#7410DA] underline">
              le formulaire support
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
