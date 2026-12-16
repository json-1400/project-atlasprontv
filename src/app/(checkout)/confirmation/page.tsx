import Link from "next/link";
import { CheckCircle2, Clock, Mail, MessageCircle } from "lucide-react";
import { PurchaseTracker } from "@/components/checkout/PurchaseTracker";
import {
  evaluateCouponFromDbOrFallback,
  listActiveProductsFromDbOrFallback,
} from "@/lib/catalog-server";
import { resolvePlanForSelection } from "@/lib/pricing";
import { buildPageMetadata } from "@/lib/seo";
import { buildOrderWhatsAppHelpMessage, buildPublicWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = buildPageMetadata({
  path: "/confirmation",
  title: "Demande de commande enregistrée — Atlas Pro ONTV Net",
  description: "Confirmation de votre demande de commande sans prélèvement immédiat.",
  noIndex: true,
});

interface ConfirmationProps {
  searchParams: Promise<{
    orderId?: string;
    plan?: string;
    devices?: string;
    coupon?: string;
  }>;
}

export default async function ConfirmationPage({ searchParams }: ConfirmationProps) {
  const sp = await searchParams;
  const orderId = (sp.orderId ?? "").replace(/\D/g, "") || "EN-COURS";
  const catalog = await listActiveProductsFromDbOrFallback();
  const rawSlug = sp.plan ?? "12-mois";
  const parsedDevices = Number(sp.devices ?? "1");
  const matchedPlan = catalog.find((p) => p.slug === rawSlug);
  const devicesCount =
    Number.isInteger(parsedDevices) && parsedDevices >= 1 && parsedDevices <= 10
      ? parsedDevices
      : (matchedPlan?.devicesCount ?? 1);

  const plan = resolvePlanForSelection(rawSlug, devicesCount, catalog);
  const couponEval = await evaluateCouponFromDbOrFallback(
    sp.coupon ?? "",
    plan.priceEur
  );
  const finalPrice = couponEval.valid ? couponEval.finalPriceEur : plan.priceEur;

  const waHref = buildPublicWhatsAppUrl(
    buildOrderWhatsAppHelpMessage({
      orderNumber: orderId,
      planLabel: plan.shortTitle,
      totalPriceEur: finalPrice,
    })
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <PurchaseTracker
        orderId={orderId}
        sku={plan.sku}
        planName={plan.name}
        priceEur={finalPrice}
        category={plan.isMultiScreen ? "Multi-Ecrans" : "1-Ecran"}
        couponCode={couponEval.normalizedCode}
      />

      <section className="rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#F59E0B] bg-[#FFFBEB] px-3 py-1 text-xs font-bold text-[#B45309]">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          En attente de règlement
        </span>

        <h1 className="mt-4 text-2xl font-bold text-[#0F172A] sm:text-3xl">
          Demande de commande enregistrée !
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          Référence : <strong className="text-[#0F172A]">#{orderId}</strong>.{" "}
          <strong>Aucun prélèvement n&apos;a encore été effectué</strong> sur votre
          compte bancaire ou PayPal.
        </p>

        {/* Server-Computed Order Summary Strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 rounded-lg border border-[#E3E3E3] bg-[#F6F6F7] p-4 text-sm sm:grid-cols-4">
          <div>
            <p className="text-xs text-[#475569]">Formule</p>
            <p className="font-bold text-[#0F172A]">{plan.shortTitle}</p>
          </div>
          <div>
            <p className="text-xs text-[#475569]">Écrans</p>
            <p className="font-bold text-[#0F172A]">{plan.devicesCount}</p>
          </div>
          <div>
            <p className="text-xs text-[#475569]">Remise</p>
            <p className="font-bold text-[#7410DA]">
              {couponEval.normalizedCode
                ? `${couponEval.normalizedCode} (-${couponEval.discountEur} €)`
                : "Aucune"}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#475569]">Montant TTC</p>
            <p className="font-bold text-[#0F172A]">{finalPrice} €</p>
          </div>
        </div>

        {/* 3 Steps */}
        <ol className="mt-6 space-y-3 border-t border-[#E3E3E3] pt-6 text-sm text-[#1E293B]">
          <li className="flex items-start gap-2.5">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7410DA]" aria-hidden="true" />
            <span>
              <strong>1. Lien de paiement e-mail &amp; WhatsApp :</strong> notre équipe
              vous adresse votre lien sécurisé d&apos;ici quelques minutes (pensez à
              vérifier vos spams).
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7410DA]" aria-hidden="true" />
            <span>
              <strong>2. Validation du règlement :</strong> vous validez le paiement en
              ligne à votre convenance.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7410DA]" aria-hidden="true" />
            <span>
              <strong>3. Envoi immédiat des identifiants :</strong> votre code PIN 12
              chiffres et vos accès Xtream/M3U sont expédiés aussitôt.
            </span>
          </li>
        </ol>

        <div className="mt-6">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#7410DA] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#5E0DB3]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Recevoir mon lien pour #{orderId} sur WhatsApp</span>
          </a>
        </div>
      </section>

      <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-[#7410DA]">
        <Link href="/suivi" className="hover:underline">
          Suivre ma commande →
        </Link>
        <Link href="/applications/ontv-apk" className="hover:underline">
          Télécharger ONTV (822648) →
        </Link>
        <Link href="/guides" className="hover:underline">
          Guides d&apos;installation →
        </Link>
      </div>
    </div>
  );
}
