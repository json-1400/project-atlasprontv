import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Tv, Smartphone, Clock } from "lucide-react";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { FaqAccordion } from "@/components/storefront/FaqAccordion";
import { APP_FACTS, DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import { PLANS } from "@/lib/pricing";
import { buildCollectionPageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";
import type { FaqEntry } from "@/lib/schema-core";

export const metadata = buildPageMetadata({
  path: "/",
  title: "Atlas Pro ONTV Officiel France — Abonnement & APK 2026",
  description:
    "Atlas Pro ONTV Net en France : abonnements 3 à 12 mois dès 20 €, multi-écrans, codes Downloader officiels et guides Smart TV.",
  ogImage: "/images/og/hero-home.webp",
});

const HOME_FAQS: readonly FaqEntry[] = [
  {
    question: "Comment fonctionne le paiement après ma commande sur Atlas Pro ONTV Net ?",
    answer:
      "Aucun prélèvement n'est effectué au moment de votre demande. Vous choisissez votre formule (Carte Bancaire ou PayPal souhaité), puis vous recevez un lien de paiement sécurisé par e-mail et WhatsApp. Vos identifiants sont transmis immédiatement après validation du règlement.",
  },
  {
    question: "Puis-je installer Atlas Pro ONTV APK sur une Smart TV Samsung ou LG ?",
    answer: DOMAIN_TRUTH_NOTES.samsungLgRule,
  },
  {
    question: "Le code PIN à 12 chiffres Atlas Pro fonctionne-t-il dans IPTV Smarters Pro ?",
    answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
  },
  {
    question: "Comment prolonger ou renouveler un abonnement Atlas Pro existant ?",
    answer: DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
  },
];

const FEATURED_PLANS = PLANS.filter((p) =>
  ["12-mois", "6-mois", "2-ecrans", "4-ecrans"].includes(p.slug)
);

export default function HomePage() {
  const schemaGraph = buildCollectionPageGraph({
    path: "/",
    title: "Atlas Pro ONTV Officiel France — Abonnement & APK 2026",
    description:
      "Atlas Pro ONTV Net en France : abonnements 3 à 12 mois dès 20 €, multi-écrans, codes Downloader officiels et guides Smart TV.",
    breadcrumbs: [{ label: "Accueil" }],
    items: PLANS.map((plan) => ({
      name: plan.name,
      path: `/abonnements/${plan.slug}`,
    })),
    faqs: HOME_FAQS,
  });

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />

      {/* Shopify Dawn Flat Hero */}
      <section className="grid grid-cols-1 items-center gap-8 rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <span className="inline-block rounded-md bg-[#F3E8FF] px-3 py-1 text-xs font-semibold text-[#7410DA]">
            Service Officiel France · Édition 2026
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Atlas Pro ONTV France : Abonnement, Applications et Guides
          </h1>
          <p className="text-base leading-relaxed text-[#475569]">
            Découvrez l&apos;accès <strong>Atlas Pro ONTV</strong> officiel pour
            toute la France : formules transparentes de 3 à 12 mois dès 20 €,
            offres multi-écrans jusqu&apos;à 4 appareils simultanés et
            accompagnement technique en français.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/abonnements/12-mois"
              className="inline-flex items-center gap-2 rounded-lg bg-[#7410DA] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#5E0DB3]"
            >
              <span>Voir l&apos;offre 12 Mois — 40 €</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/applications/ontv-apk"
              className="inline-flex items-center gap-2 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-5 py-3.5 text-sm font-semibold text-[#0F172A] hover:border-[#7410DA]"
            >
              <span>Télécharger ONTV ({APP_FACTS.ontv.downloaderCode})</span>
            </Link>
          </div>
          <p className="flex items-center gap-2 text-xs text-[#475569]">
            <ShieldCheck className="h-4 w-4 text-[#7410DA]" aria-hidden="true" />
            Commande enregistrée sans débit immédiat — lien sécurisé par e-mail et WhatsApp.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#E3E3E3] lg:col-span-6">
          <Image
            src="/images/og/hero-home.webp"
            alt="Atlas Pro ONTV Net France abonnements 2026 et application v4.0.2"
            width={1200}
            height={675}
            priority
            sizes="(max-width: 1024px) 100vw, 580px"
            className="h-auto w-full object-cover"
          />
        </div>
      </section>

      {/* Featured 12M & Multi-Screen Plans */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0F172A]">
              Abonnements Atlas Pro IPTV : Formules Phares
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Tarifs TTC transparents, sans renouvellement automatique et sans compte client requis.
            </p>
          </div>
          <Link
            href="/abonnements"
            className="text-sm font-semibold text-[#7410DA] hover:underline"
          >
            Comparer les 6 formules →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PLANS.map((plan) => (
            <div
              key={plan.slug}
              className="flex flex-col justify-between rounded-xl border border-[#E3E3E3] bg-white p-5"
            >
              <div>
                {plan.badge ? (
                  <span
                    className={
                      plan.slug === "12-mois"
                        ? "inline-block rounded-md bg-[#C8D83C] px-2.5 py-0.5 text-xs font-bold text-[#0F172A]"
                        : "inline-block rounded-md bg-[#F3E8FF] px-2.5 py-0.5 text-xs font-semibold text-[#7410DA]"
                    }
                  >
                    {plan.badge}
                  </span>
                ) : null}
                <h3 className="mt-3 text-lg font-bold text-[#0F172A]">
                  {plan.shortTitle}
                </h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#0F172A]">
                    {plan.priceEur} €
                  </span>
                  <span className="text-sm text-[#94A3B8] line-through">
                    {plan.compareAtEur} €
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#475569]">{plan.summary}</p>
              </div>
              <Link
                href={`/abonnements/${plan.slug}`}
                className="mt-5 block rounded-lg bg-[#7410DA] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#5E0DB3]"
              >
                Découvrir l&apos;offre
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Device Compatibility Grid */}
      <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-[#0F172A]">
          Compatibilité Appareils &amp; Applications Officiels
        </h2>
        <p className="mt-2 text-sm text-[#475569]">
          Chaque matériel possède sa méthode dédiée. Vérifiez la compatibilité exacte avant d&apos;installer.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-5">
            <Tv className="h-6 w-6 text-[#7410DA]" aria-hidden="true" />
            <h3 className="mt-3 text-base font-bold text-[#0F172A]">
              Android TV, Google TV &amp; Fire TV Stick
            </h3>
            <p className="mt-1.5 text-sm text-[#475569]">
              Installation directe de l&apos;APK Atlas Pro ONTV {APP_FACTS.ontv.version} via
              Downloader ({APP_FACTS.ontv.downloaderCode}) ou Max ({APP_FACTS.max.downloaderCode}).
            </p>
            <Link
              href="/applications/ontv-apk"
              className="mt-3 inline-block text-xs font-semibold text-[#7410DA] hover:underline"
            >
              Guide Downloader 822648 →
            </Link>
          </div>

          <div className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-5">
            <Tv className="h-6 w-6 text-[#7410DA]" aria-hidden="true" />
            <h3 className="mt-3 text-base font-bold text-[#0F172A]">
              Smart TV Samsung (Tizen) &amp; LG (webOS)
            </h3>
            <p className="mt-1.5 text-sm text-[#475569]">
              Aucun APK Android possible directement : utilisez un lecteur du store TV
              (IBO Player, HOT Player, Smart IPTV selon le modèle) ou un stick HDMI.
            </p>
            <Link
              href="/guides/installer-atlas-pro-samsung-smart-tv"
              className="mt-3 inline-block text-xs font-semibold text-[#7410DA] hover:underline"
            >
              Procédure Samsung &amp; LG →
            </Link>
          </div>

          <div className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-5">
            <Smartphone className="h-6 w-6 text-[#7410DA]" aria-hidden="true" />
            <h3 className="mt-3 text-base font-bold text-[#0F172A]">
              PC Windows &amp; Apple iOS / tvOS
            </h3>
            <p className="mt-1.5 text-sm text-[#475569]">
              Connexion par Xtream Codes ou M3U sur PC Windows ({APP_FACTS.windows.version}) et
              lecteurs App Store (iPhone, iPad, Apple TV).
            </p>
            <Link
              href="/applications/apple-ios"
              className="mt-3 inline-block text-xs font-semibold text-[#7410DA] hover:underline"
            >
              Voir lecteurs iOS &amp; PC →
            </Link>
          </div>
        </div>
      </section>

      {/* Activation Timeline */}
      <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-[#0F172A]">
          Activation en 3 Étapes Simples
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              step: "1. Enregistrez votre demande",
              desc: "Sélectionnez votre durée (3, 6 ou 12 mois) et renseignez votre e-mail et votre numéro WhatsApp.",
            },
            {
              step: "2. Recevez votre lien de paiement",
              desc: "Notre équipe vous envoie un lien sécurisé Carte Bancaire ou PayPal par e-mail et WhatsApp. Zéro prélèvement avant confirmation.",
            },
            {
              step: "3. Recevez vos identifiants",
              desc: "Dès le règlement validé, votre code PIN à 12 chiffres et vos accès Xtream/M3U sont livrés immédiatement.",
            },
          ].map((item) => (
            <div key={item.step} className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#7410DA]" aria-hidden="true" />
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">{item.step}</h3>
                <p className="mt-1 text-sm text-[#475569]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#E3E3E3] pt-5 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
            <CheckCircle2 className="h-4 w-4 text-[#7410DA]" aria-hidden="true" />
            Prolongation directe sans espace client
          </span>
          <Link href="/abonnements/prolongation" className="font-semibold text-[#7410DA] hover:underline">
            Prolonger maintenant →
          </Link>
        </div>
      </section>

      <FaqAccordion title="Questions fréquentes — Atlas Pro ONTV France" items={HOME_FAQS} />
    </div>
  );
}
