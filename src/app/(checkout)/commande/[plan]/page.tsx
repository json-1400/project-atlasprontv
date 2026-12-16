import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import {
  getProductBySlugFromDbOrFallback,
  listActiveProductsFromDbOrFallback,
} from "@/lib/catalog-server";
import { buildPageMetadata } from "@/lib/seo";

interface CheckoutPlanProps {
  params: Promise<{ plan: string }>;
}

export async function generateMetadata({
  params,
}: CheckoutPlanProps): Promise<Metadata> {
  const { plan } = await params;
  return buildPageMetadata({
    path: `/commande/${plan}`,
    title: `Commande ${plan} — Atlas Pro ONTV Net`,
    description: "Finalisez votre demande de lien de paiement sans débit immédiat.",
    noIndex: true,
  });
}

export default async function CheckoutPlanPage({ params }: CheckoutPlanProps) {
  const { plan } = await params;
  const [planDef, catalogPlans] = await Promise.all([
    getProductBySlugFromDbOrFallback(plan),
    listActiveProductsFromDbOrFallback(),
  ]);

  if (!planDef) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <ol className="flex items-center gap-3 text-xs font-semibold">
        <li className="rounded-full bg-[#7410DA] px-3 py-1 text-white">
          1. Coordonnées &amp; Formule
        </li>
        <li className="text-[#94A3B8]">→</li>
        <li className="rounded-full border border-[#E3E3E3] bg-white px-3 py-1 text-[#475569]">
          2. Instructions de paiement
        </li>
      </ol>

      <CheckoutForm initialPlan={planDef} catalogPlans={catalogPlans} />
    </div>
  );
}
