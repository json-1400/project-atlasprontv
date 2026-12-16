import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import {
  GUIDE_CATEGORIES,
  getGuideCategoryBySlug,
} from "@/lib/guides-data/categories";
import { getGuidesByCategory } from "@/lib/guides-data/catalog";
import { buildCollectionPageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return GUIDE_CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = getGuideCategoryBySlug(slug);
  if (!cat) {
    return buildPageMetadata({
      path: "/guides",
      title: "Catégorie introuvable",
      description: "Catégorie de guides Atlas Pro ONTV.",
      noIndex: true,
    });
  }
  return buildPageMetadata({
    path: `/guides/categorie/${cat.slug}`,
    title: cat.title,
    description: cat.description,
  });
}

export default async function GuideCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const cat = getGuideCategoryBySlug(slug);
  if (!cat) {
    notFound();
  }

  const guides = getGuidesByCategory(cat.slug);
  const breadcrumbs = [
    { label: "Accueil", href: "/" },
    { label: "Guides", href: "/guides" },
    { label: cat.name },
  ] as const;

  const schemaGraph = buildCollectionPageGraph({
    path: `/guides/categorie/${cat.slug}`,
    title: cat.title,
    description: cat.description,
    breadcrumbs,
    items: guides.map((g) => ({ name: g.h1, path: `/guides/${g.slug}` })),
  });

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          {cat.h1}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569]">
          {cat.intro}
        </p>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E3E3E3] bg-white"
          >
            <div>
              <Link href={`/guides/${guide.slug}`}>
                <Image
                  src={guide.heroImage}
                  alt={guide.heroAlt}
                  width={1200}
                  height={675}
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="h-auto w-full border-b border-[#E3E3E3] object-cover"
                />
              </Link>
              <div className="p-5">
                <h2 className="text-lg font-bold text-[#0F172A]">
                  <Link href={`/guides/${guide.slug}`} className="hover:text-[#7410DA]">
                    {guide.h1}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-[#475569]">{guide.description}</p>
              </div>
            </div>
            <div className="border-t border-[#E3E3E3] px-5 py-3">
              <Link
                href={`/guides/${guide.slug}`}
                className="text-sm font-semibold text-[#7410DA] hover:underline"
              >
                Lire le tutoriel →
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
