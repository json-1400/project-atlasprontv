import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { AppConversionBridge } from "@/components/storefront/AppConversionBridge";
import { FaqAccordion } from "@/components/storefront/FaqAccordion";
import { APPS_CATALOG } from "@/lib/apps-data";
import { DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import { buildCollectionPageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";
import type { FaqEntry } from "@/lib/schema-core";

export const metadata = buildPageMetadata({
  path: "/applications",
  title: "Applications Atlas Pro — Codes Downloader & Lecteurs 2026",
  description:
    "Retrouvez tous les codes Downloader officiels Atlas Pro ONTV (v4.0.2), Max (v7.0.0), 9X (v9.8.0), IBO, PC Windows et iOS.",
});

const APPS_HUB_FAQS: readonly FaqEntry[] = [
  {
    question: "Quel code Downloader choisir pour une TV Android ou un Fire TV Stick ?",
    answer:
      "Utilisez le code 822648 pour Atlas Pro ONTV v4.0.2 (recommandé par défaut). Les codes 388685 (Atlas Pro Max v7.0.0) et 4858164 (Atlas Pro 9X v9.8.0) constituent des alternatives vérifiées.",
  },
  {
    question: "Pourquoi n'y a-t-il pas de fichier APK pour Samsung, LG ou iPhone ?",
    answer:
      "Seuls Android TV, Google TV, Fire OS et les box Android exécutent des fichiers .apk. Samsung Tizen, LG webOS et Apple iOS utilisent exclusivement leurs boutiques d'applications officielles via Xtream Codes ou M3U.",
  },
  {
    question: "Le code PIN à 12 chiffres marche-t-il sur IPTV Smarters Pro ?",
    answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
  },
];

export default function ApplicationsHubPage() {
  const breadcrumbs = [{ label: "Accueil", href: "/" }, { label: "Applications" }] as const;
  const schemaGraph = buildCollectionPageGraph({
    path: "/applications",
    title: "Applications Atlas Pro — Codes Downloader & Lecteurs 2026",
    description:
      "Retrouvez tous les codes Downloader officiels Atlas Pro ONTV (v4.0.2), Max (v7.0.0), 9X (v9.8.0), IBO, PC Windows et iOS.",
    breadcrumbs,
    items: APPS_CATALOG.map((app) => ({ name: app.name, path: app.path })),
    faqs: APPS_HUB_FAQS,
  });

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Applications Atlas Pro : Versions et Codes Downloader 2026
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
          Toutes nos versions et références Downloader vérifiées en un seul endroit
          pour Android TV, Fire TV Stick, Samsung Tizen, LG webOS, Windows et iOS.
        </p>
      </header>

      <AppConversionBridge />

      <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#0F172A]">
          Tableau comparatif des applications &amp; codes Downloader
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E3E3E3] bg-[#F6F6F7]">
                <th className="px-4 py-3 font-semibold text-[#0F172A]">Application</th>
                <th className="px-4 py-3 font-semibold text-[#0F172A]">Version</th>
                <th className="px-4 py-3 font-semibold text-[#0F172A]">Code Downloader</th>
                <th className="px-4 py-3 font-semibold text-[#0F172A]">Plateformes</th>
                <th className="px-4 py-3 font-semibold text-[#0F172A]">Guide</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E3E3]">
              {APPS_CATALOG.map((app) => (
                <tr key={app.slug}>
                  <td className="px-4 py-3 font-semibold text-[#0F172A]">{app.name}</td>
                  <td className="px-4 py-3 text-[#475569]">{app.version ?? "App Store"}</td>
                  <td className="px-4 py-3 font-mono text-[#0F172A]">
                    {app.downloaderCode
                      ? `${app.downloaderCode}${app.mirrorCode ? ` / ${app.mirrorCode}` : ""}`
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-[#475569]">{app.platform}</td>
                  <td className="px-4 py-3">
                    <Link
                      href={app.path}
                      className="inline-flex items-center gap-1 font-semibold text-[#7410DA] hover:underline"
                    >
                      <span>Voir</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FaqAccordion title="Questions fréquentes sur les applications" items={APPS_HUB_FAQS} />
    </div>
  );
}
