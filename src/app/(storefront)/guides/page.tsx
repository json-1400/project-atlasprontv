import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { GUIDE_CATEGORIES } from "@/lib/guides-data/categories";
import { ALL_GUIDES, getGuidesByCategory } from "@/lib/guides-data/catalog";
import { buildCollectionPageGraph } from "@/lib/schema-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/guides",
  title: "Guides & Dépannage Atlas Pro ONTV — Tutoriels Complets 2026",
  description:
    "20 tutoriels pratiques Atlas Pro ONTV : installation Smart TV, Fire TV, Android TV, dépannage codes, buffering et comparatifs.",
});

export default function GuidesHubPage() {
  const breadcrumbs = [{ label: "Accueil", href: "/" }, { label: "Guides" }] as const;
  const schemaGraph = buildCollectionPageGraph({
    path: "/guides",
    title: "Guides & Dépannage Atlas Pro ONTV — Tutoriels Complets 2026",
    description:
      "20 tutoriels pratiques Atlas Pro ONTV : installation Smart TV, Fire TV, Android TV, dépannage codes, buffering et comparatifs.",
    breadcrumbs,
    items: ALL_GUIDES.map((g) => ({ name: g.h1, path: `/guides/${g.slug}` })),
  });

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <JsonLdScript data={schemaGraph} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Guides d&apos;Installation et Dépannage Atlas Pro ONTV
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569]">
          Retrouvez nos 20 tutoriels rédigés en français pour configurer votre
          téléviseur, boîtier Android ou ordinateur, résoudre une erreur de
          connexion et optimiser votre qualité vidéo 4K.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDE_CATEGORIES.map((cat) => {
            const count = getGuidesByCategory(cat.slug).length;
            return (
              <Link
                key={cat.slug}
                href={`/guides/categorie/${cat.slug}`}
                className="rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-4 hover:border-[#7410DA]"
              >
                <p className="text-sm font-bold text-[#0F172A]">{cat.name}</p>
                <p className="mt-1 text-xs text-[#7410DA] font-semibold">
                  {count} guides →
                </p>
              </Link>
            );
          })}
        </div>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ALL_GUIDES.map((guide) => (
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
                Lire le guide →
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
