import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { AppConversionBridge } from "@/components/storefront/AppConversionBridge";
import { FaqAccordion } from "@/components/storefront/FaqAccordion";
import { getGuideCategoryBySlug } from "@/lib/guides-data/categories";
import { ALL_GUIDES, getGuideBySlug } from "@/lib/guides-data/catalog";
import { buildArticleGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return buildPageMetadata({
      path: "/guides",
      title: "Guide introuvable",
      description: "Guide Atlas Pro ONTV introuvable.",
      noIndex: true,
    });
  }
  return buildPageMetadata({
    path: `/guides/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    ogImage: guide.heroImage,
    ogType: "article",
  });
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const category = getGuideCategoryBySlug(guide.category);
  const breadcrumbs = [
    { label: "Accueil", href: "/" },
    { label: "Guides", href: "/guides" },
    {
      label: category?.name ?? guide.category,
      href: `/guides/categorie/${guide.category}`,
    },
    { label: guide.h1 },
  ] as const;

  const schemaGraph = buildArticleGraph({
    path: `/guides/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    imagePath: guide.heroImage,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    breadcrumbs,
    faqs: guide.faqs,
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="space-y-8">
        <header className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#475569]">
            <Link
              href={`/guides/categorie/${guide.category}`}
              className="rounded-md bg-[#F3E8FF] px-2.5 py-1 font-semibold text-[#7410DA]"
            >
              {category?.name ?? guide.category}
            </Link>
            <span>Mis à jour le {guide.dateModified}</span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            {guide.h1}
          </h1>

          {/* GEO/AEO Direct Answer (40-70 words) */}
          <div className="mt-5 rounded-lg border-l-4 border-[#7410DA] bg-[#F6F6F7] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#7410DA]">
              Réponse directe
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#0F172A]">
              {guide.directAnswer}
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-[#E3E3E3]">
            <Image
              src={guide.heroImage}
              alt={guide.heroAlt}
              width={1200}
              height={675}
              priority
              sizes="(max-width: 1024px) 100vw, 832px"
              className="h-auto w-full object-cover"
            />
          </div>
        </header>

        {/* 4 Key Takeaways */}
        <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#0F172A]">À retenir en 4 points</h2>
          <ul className="mt-4 space-y-2.5">
            {guide.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#7410DA]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Structured Comparison / Diagnostic Table */}
        <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0F172A]">{guide.tableTitle}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E3E3E3] bg-[#F6F6F7]">
                  {guide.tableHeaders.map((header) => (
                    <th key={header} className="px-4 py-3 font-semibold text-[#0F172A]">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E3E3]">
                {guide.tableRows.map((row, rowIdx) => (
                  <tr key={rowIdx}>
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={
                          cellIdx === 0
                            ? "px-4 py-3 font-medium text-[#0F172A]"
                            : "px-4 py-3 text-[#475569]"
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Sections */}
        {guide.sections.map((section) => (
          <section
            key={section.heading}
            className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold text-[#0F172A]">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#475569]">
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        ))}

        <AppConversionBridge contextTitle="Prêt à activer votre abonnement Atlas Pro ONTV ?" />

        <FaqAccordion title="Questions fréquentes" items={guide.faqs} />
      </article>
    </div>
  );
}
