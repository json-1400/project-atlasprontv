import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { AppConversionBridge } from "@/components/storefront/AppConversionBridge";
import { FaqAccordion } from "@/components/storefront/FaqAccordion";
import type { AppGuideContent } from "@/lib/apps-data";
import { buildSoftwareAppGraph } from "@/lib/schema-pages";

export function AppDetailView({ app }: { app: AppGuideContent }) {
  const breadcrumbs = [
    { label: "Accueil", href: "/" },
    { label: "Applications", href: "/applications" },
    { label: app.name },
  ] as const;

  const schemaGraph = buildSoftwareAppGraph({
    path: app.path,
    title: app.title,
    description: app.description,
    appName: app.name,
    version: app.version,
    operatingSystem: app.platform,
    breadcrumbs,
    faqs: app.faqs,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="space-y-8">
        <header className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-md bg-[#F3E8FF] px-2.5 py-1 text-[#7410DA]">
              {app.version ? `Version ${app.version}` : "Lecteurs App Store"}
            </span>
            {app.downloaderCode ? (
              <span className="rounded-md bg-[#F6F6F7] px-2.5 py-1 text-[#0F172A]">
                Downloader : {app.downloaderCode}
                {app.mirrorCode ? ` (Miroir : ${app.mirrorCode})` : ""}
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            {app.h1}
          </h1>

          <div className="mt-5 rounded-lg border-l-4 border-[#7410DA] bg-[#F6F6F7] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#7410DA]">
              Réponse directe
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#0F172A]">
              {app.directAnswer}
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-[#E3E3E3]">
            <Image
              src={app.heroImage}
              alt={app.heroAlt}
              width={1200}
              height={675}
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className="h-auto w-full object-cover"
            />
          </div>
        </header>

        <AppConversionBridge
          contextTitle={`Activer ${app.name} avec un abonnement Atlas Pro ONTV`}
        />

        <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0F172A]">
            Fiche technique vérifiée — {app.name}
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E3E3E3] bg-[#F6F6F7]">
                  <th className="px-4 py-3 font-semibold text-[#0F172A]">Paramètre</th>
                  <th className="px-4 py-3 font-semibold text-[#0F172A]">Valeur officielle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E3E3]">
                {app.comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <td className="px-4 py-3 font-medium text-[#1E293B]">{row.label}</td>
                    <td className="px-4 py-3 text-[#475569]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0F172A]">
            Étapes d&apos;installation sur votre appareil
          </h2>
          <ol className="mt-4 space-y-3">
            {app.installSteps.map((step, index) => (
              <li key={index} className="flex items-start gap-3 text-sm text-[#1E293B]">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#7410DA]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#0F172A]">Étape {index + 1} :</strong> {step}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-4 text-sm text-[#475569]">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0F172A]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#0F172A]">Rappel compatibilité important</p>
              <p className="mt-1">
                Les téléviseurs Samsung (Tizen OS) et LG (webOS) ne peuvent pas
                installer de fichiers APK Android directement. Consultez nos guides{" "}
                <Link
                  href="/guides/installer-atlas-pro-samsung-smart-tv"
                  className="font-medium text-[#7410DA] underline"
                >
                  Samsung Smart TV
                </Link>{" "}
                et{" "}
                <Link
                  href="/guides/installer-atlas-pro-lg-smart-tv"
                  className="font-medium text-[#7410DA] underline"
                >
                  LG Smart TV
                </Link>{" "}
                pour configurer un lecteur store ou un boîtier HDMI.
              </p>
            </div>
          </div>
        </section>

        <FaqAccordion title={`Questions fréquentes sur ${app.name}`} items={app.faqs} />
      </article>
    </div>
  );
}
