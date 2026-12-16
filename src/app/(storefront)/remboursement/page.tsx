import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { buildSimplePageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/remboursement",
  title: "Politique de Remboursement & Rétractation — Atlas Pro ONTV Net",
  description:
    "Modalités d'annulation avant activation, assistance technique prioritaire et conditions de remboursement sur atlasprontv.net.",
});

export default function RemboursementPage() {
  const breadcrumbs = [
    { label: "Accueil", href: "/" },
    { label: "Politique de Remboursement" },
  ] as const;

  const schemaGraph = buildSimplePageGraph({
    path: "/remboursement",
    title: "Politique de Remboursement & Rétractation — Atlas Pro ONTV Net",
    description:
      "Modalités d'annulation avant activation, assistance technique prioritaire et conditions de remboursement sur atlasprontv.net.",
    breadcrumbs,
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="space-y-6 rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-[#0F172A] sm:text-3xl">
          Politique de Remboursement et d&apos;Annulation
        </h1>

        <section className="space-y-2 text-sm text-[#475569]">
          <h2 className="text-lg font-bold text-[#0F172A]">1. Annulation libre avant paiement</h2>
          <p>
            Comme aucun prélèvement automatique n&apos;est effectué lors de
            l&apos;enregistrement de votre demande, vous pouvez annuler sans frais tant
            que vous n&apos;avez pas réglé le lien de paiement envoyé par e-mail ou
            WhatsApp.
          </p>
        </section>

        <section className="space-y-2 text-sm text-[#475569]">
          <h2 className="text-lg font-bold text-[#0F172A]">2. Assistance technique prioritaire après activation</h2>
          <p>
            En cas de difficulté technique dans les 7 jours suivant l&apos;activation,
            notre équipe réalise un diagnostic complet (réglage DNS 1.1.1.1, fourniture
            d&apos;accès Xtream/M3U alternatifs ou changement d&apos;application) via{" "}
            <Link href="/support" className="text-[#7410DA] underline">
              /support
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2 text-sm text-[#475569]">
          <h2 className="text-lg font-bold text-[#0F172A]">3. Conditions de remboursement</h2>
          <p>
            Si un accès activé reste inutilisable en raison d&apos;un défaut technique
            avéré imputable au service et non résolu sous 48 heures par notre support, un
            remboursement est effectué via le moyen de règlement utilisé. Une incompatibilité
            matérielle signalée dans nos guides (ex. : attente d&apos;installation APK sur
            iOS) fait d&apos;abord l&apos;objet d&apos;une bascule vers Xtream Codes / M3U.
          </p>
        </section>
      </article>
    </div>
  );
}
