import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { buildSimplePageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/cgv",
  title: "Conditions Générales de Vente (CGV) — Atlas Pro ONTV Net",
  description:
    "Consultez les conditions générales de vente, modalités de paiement par lien sécurisé et livraison numérique d'Atlas Pro ONTV Net.",
});

export default function CgvPage() {
  const breadcrumbs = [
    { label: "Accueil", href: "/" },
    { label: "Conditions Générales de Vente" },
  ] as const;

  const schemaGraph = buildSimplePageGraph({
    path: "/cgv",
    title: "Conditions Générales de Vente (CGV) — Atlas Pro ONTV Net",
    description:
      "Consultez les conditions générales de vente, modalités de paiement par lien sécurisé et livraison numérique d'Atlas Pro ONTV Net.",
    breadcrumbs,
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="space-y-6 rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-[#0F172A] sm:text-3xl">
          Conditions Générales de Vente
        </h1>
        <p className="text-sm text-[#475569]">
          Les présentes Conditions Générales de Vente régissent les commandes passées
          sur le site <strong>https://www.atlasprontv.net</strong> (« Atlas Pro ONTV Net »).
        </p>

        <section className="space-y-2 text-sm text-[#475569]">
          <h2 className="text-lg font-bold text-[#0F172A]">1. Objet et formules</h2>
          <p>
            Atlas Pro ONTV Net commercialise des accès numériques temporaires (3, 6 ou
            12 mois pour 1 écran, ou 12 mois Multi-Écrans pour 2, 3 ou 4 écrans) sans
            engagement ni reconduction automatique.
          </p>
        </section>

        <section className="space-y-2 text-sm text-[#475569]">
          <h2 className="text-lg font-bold text-[#0F172A]">2. Commande et paiement manuel par lien sécurisé</h2>
          <p>
            Lorsqu&apos;un client soumet le formulaire de commande sur{" "}
            <Link href="/commande/12-mois" className="text-[#7410DA] underline">
              /commande
            </Link>
            , <strong>aucun prélèvement immédiat n&apos;est effectué</strong>. Un lien de
            paiement sécurisé (Carte Bancaire ou PayPal selon le choix exprimé) est envoyé
            par e-mail et WhatsApp. La commande n&apos;est validée qu&apos;après règlement
            volontaire du client via ce lien.
          </p>
        </section>

        <section className="space-y-2 text-sm text-[#475569]">
          <h2 className="text-lg font-bold text-[#0F172A]">3. Livraison numérique et compatibilité</h2>
          <p>
            Dès réception du paiement, les identifiants numériques (code PIN 12 chiffres
            et/ou paramètres Xtream Codes / M3U) sont transmis par e-mail et WhatsApp. Il
            appartient au client de vérifier la compatibilité de son matériel (notamment
            l&apos;absence de support APK sur Samsung Tizen, LG webOS et Apple iOS, qui
            requièrent un lecteur store ou un boîtier HDMI).
          </p>
        </section>

        <section className="space-y-2 text-sm text-[#475569]">
          <h2 className="text-lg font-bold text-[#0F172A]">4. Support et contact</h2>
          <p>
            Notre assistance francophone est joignable à tout moment via la page{" "}
            <Link href="/support" className="text-[#7410DA] underline">
              /support
            </Link>{" "}
            ou par e-mail à contact@atlasprontv.net.
          </p>
        </section>
      </article>
    </div>
  );
}
