import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { FaqAccordion } from "@/components/storefront/FaqAccordion";
import { PlanBuyBox } from "@/components/storefront/PlanBuyBox";
import { PlanMobileStickyBar } from "@/components/storefront/PlanMobileStickyBar";
import { TrustpilotProof } from "@/components/storefront/TrustpilotProof";
import { ViewItemTracker } from "@/components/storefront/ViewItemTracker";
import { APP_FACTS, DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import {
  getProductBySlugFromDbOrFallback,
  listActiveProductsFromDbOrFallback,
} from "@/lib/catalog-server";
import { PLANS } from "@/lib/pricing";
import { buildProductPageGraph } from "@/lib/schema-pages";
import type { FaqEntry } from "@/lib/schema-core";
import { buildPageMetadata } from "@/lib/seo";
import keywordMap from "../../../../../seo-agent/config/keyword-map.json";

interface PlanPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PLANS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PlanPageProps): Promise<Metadata> {
  const { slug } = await params;
  const plan = await getProductBySlugFromDbOrFallback(slug);
  if (!plan) {
    return buildPageMetadata({
      path: "/abonnements",
      title: "Formule introuvable",
      description: "Formule Atlas Pro ONTV introuvable.",
      noIndex: true,
    });
  }
  const mapped = keywordMap.routes.find((r) => r.path === `/abonnements/${slug}`);

  return buildPageMetadata({
    path: `/abonnements/${plan.slug}`,
    title: mapped?.title ?? `${plan.name} — ${plan.priceEur} €`,
    description: mapped?.description ?? plan.summary,
    ogImage: plan.imagePath,
  });
}

function buildPlanFaqs(durationMonths: number, devicesCount: number): readonly FaqEntry[] {
  return [
    {
      question: "Comment suis-je facturé pour cette formule ?",
      answer:
        "Aucun prélèvement immédiat n'est effectué sur notre site. Après soumission de votre demande, vous recevez un lien de paiement sécurisé (Carte Bancaire ou PayPal) par e-mail et WhatsApp. Vos accès sont activés dès confirmation.",
    },
    {
      question: "Puis-je utiliser cette formule sur Samsung Smart TV ou LG webOS ?",
      answer: DOMAIN_TRUTH_NOTES.samsungLgRule,
    },
    {
      question: "Le code PIN à 12 chiffres est-il compatible avec IPTV Smarters Pro ?",
      answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
    },
    {
      question: `Que couvre exactement cet accès ${durationMonths} mois (${devicesCount} écran${devicesCount > 1 ? "s" : ""}) ?`,
      answer: `Votre accès est valable ${durationMonths} mois sans reconduction tacite pour ${devicesCount} connexion${devicesCount > 1 ? "s simultanées" : " simultanée"}. Vous pouvez prolonger directement sur /abonnements/prolongation sans créer de compte client.`,
    },
  ];
}

export default async function PlanDetailPage({ params }: PlanPageProps) {
  const { slug } = await params;
  const [plan, allPlans] = await Promise.all([
    getProductBySlugFromDbOrFallback(slug),
    listActiveProductsFromDbOrFallback(),
  ]);
  if (!plan) {
    notFound();
  }
  const mapped = keywordMap.routes.find((r) => r.path === `/abonnements/${slug}`);
  const h1 = mapped?.h1 ?? `${plan.name} (${plan.priceEur} €)`;
  const faqs = buildPlanFaqs(plan.durationMonths, plan.devicesCount);

  const breadcrumbs = [
    { label: "Accueil", href: "/" },
    { label: "Abonnements", href: "/abonnements" },
    { label: plan.shortTitle },
  ] as const;

  const schemaGraph = buildProductPageGraph({
    plan,
    path: `/abonnements/${plan.slug}`,
    title: mapped?.title ?? plan.name,
    description: mapped?.description ?? plan.summary,
    breadcrumbs,
    faqs,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8 lg:pb-12">
      <JsonLdScript data={schemaGraph} />
      <ViewItemTracker
        sku={plan.sku}
        name={plan.name}
        priceEur={plan.priceEur}
        category={plan.isMultiScreen ? "Multi-Ecrans" : "1-Ecran"}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Header + Gallery */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            {plan.badge ? (
              <span className="inline-block rounded-md bg-[#F3E8FF] px-2.5 py-1 text-xs font-semibold text-[#7410DA]">
                {plan.badge} · SKU {plan.sku}
              </span>
            ) : null}
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              {h1}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              {plan.summary}
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E3E3E3] bg-white">
            <Image
              src={plan.imagePath}
              alt={plan.imageAlt}
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 680px"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        {/* Sticky Shopify Dawn BuyBox (mobile appears right after Gallery; desktop sticky right 5 cols) */}
        <div className="lg:col-span-5 lg:row-span-2">
          <div className="lg:sticky lg:top-24">
            <PlanBuyBox plan={plan} allPlans={allPlans} />
          </div>
        </div>

        {/* Features & Device Compatibility */}
        <div className="space-y-8 lg:col-span-7">
          <section className="rounded-xl border border-[#E3E3E3] bg-white p-6">
            <h2 className="text-xl font-bold text-[#0F172A]">
              Inclus avec votre {plan.shortTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                `Durée complète : ${plan.durationMonths} mois sans reconduction auto`,
                `${plan.devicesCount} écran${plan.devicesCount > 1 ? "s simultanés" : " actif"} (TV, box, mobile ou PC)`,
                `Compatible ONTV ${APP_FACTS.ontv.version} (Downloader ${APP_FACTS.ontv.downloaderCode})`,
                "Accès Xtream Codes & M3U fourni sur demande (Smart TV / iOS / PC)",
                "Lien de paiement sécurisé CB ou PayPal par e-mail & WhatsApp",
                "Assistance francophone 7j/7 via tickets et WhatsApp",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-sm text-[#1E293B]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7410DA]"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-[#E3E3E3] bg-white p-6">
            <h2 className="text-xl font-bold text-[#0F172A]">
              Compatibilité matérielle vérifiée
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              {DOMAIN_TRUTH_NOTES.samsungLgRule}
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
              <Link
                href="/applications/ontv-apk"
                className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-3 py-2 text-[#0F172A] hover:border-[#7410DA]"
              >
                Android TV / Fire TV (822648)
              </Link>
              <Link
                href="/guides/installer-atlas-pro-samsung-smart-tv"
                className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-3 py-2 text-[#0F172A] hover:border-[#7410DA]"
              >
                Guide Samsung Tizen
              </Link>
              <Link
                href="/guides/installer-atlas-pro-lg-smart-tv"
                className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-3 py-2 text-[#0F172A] hover:border-[#7410DA]"
              >
                Guide LG webOS
              </Link>
              <Link
                href="/applications/apple-ios"
                className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] px-3 py-2 text-[#0F172A] hover:border-[#7410DA]"
              >
                iPhone / Apple TV
              </Link>
            </div>
          </section>

          <TrustpilotProof />

          <FaqAccordion title="Questions fréquentes sur cette offre" items={faqs} />
        </div>
      </div>

      <PlanMobileStickyBar plan={plan} />
    </div>
  );
}
