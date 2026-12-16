import { AlertCircle } from "lucide-react";
import { CouponsAdminSection } from "@/components/admin/CouponsAdminSection";
import { ProductsAdminSection } from "@/components/admin/ProductsAdminSection";
import { getSkuAggregates } from "@/lib/admin-queries";
import { APP_FACTS } from "@/lib/app-facts";
import { listAllCouponsForAdmin, listAllProductsForAdmin } from "@/lib/catalog-server";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  path: "/admin/products",
  title: "Produits, Codes Downloader & Promos — Polaris Admin",
  description: "Gestion des formules, tarifs et codes promotionnels.",
  noIndex: true,
});

export default async function AdminProductsPage() {
  const [aggregates, productsData, couponsData] = await Promise.all([
    getSkuAggregates(),
    listAllProductsForAdmin(),
    listAllCouponsForAdmin(),
  ]);

  const stats: Record<string, { count: number; revenue: number }> = {};
  aggregates.forEach((v, k) => {
    stats[k] = v;
  });

  const tablesReady = productsData.tableReady && couponsData.tableReady;

  return (
    <div className="space-y-8">
      <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
        Produits, Tarifs &amp; Codes promo
      </h1>

      {!tablesReady ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-4 text-xs text-[#78350F]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Tables <code>products</code> / <code>coupons</code> non détectées. Exécutez{" "}
            <code>supabase/admin-crud-schema.sql</code> dans le SQL Editor Supabase pour activer la
            modification des formules et des codes promo.
          </p>
        </div>
      ) : (
        <>
          <ProductsAdminSection products={productsData.products} stats={stats} />
          <CouponsAdminSection coupons={couponsData.coupons} />
        </>
      )}

      <section className="rounded-xl border border-[#E3E3E3] bg-white p-5">
        <h2 className="text-base font-bold text-[#0F172A]">
          Codes Downloader vérifiés (lecture seule)
        </h2>
        <ul className="mt-3 divide-y divide-[#E3E3E3] text-xs">
          {[APP_FACTS.ontv, APP_FACTS.max, APP_FACTS.nineX, APP_FACTS.ibo].map((a) => (
            <li key={a.id} className="flex justify-between py-2.5">
              <span>{a.name} {a.version}</span>
              <span className="font-mono font-bold">
                {a.downloaderCode}
                {a.mirrorDownloaderCode ? ` (Miroir ${a.mirrorDownloaderCode})` : ""}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
