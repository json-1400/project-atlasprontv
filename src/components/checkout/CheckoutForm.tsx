"use client";
// CLIENT: Interactive Shopify-style manual payment request checkout form with 1-click 12M upgrade and promo check

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import { z } from "zod";
import { trackBeginCheckout } from "@/lib/analytics";
import { PLANS, resolvePlanForSelection, type PlanDefinition } from "@/lib/pricing";
import {
  CheckoutSummaryDesktop,
  CheckoutSummaryMobile,
} from "./CheckoutSummaryPanel";
import { PhoneCountryInput } from "./PhoneCountryInput";
import { PaymentMethodPicker } from "./PaymentMethodPicker";
import { PromoCodeBox } from "./PromoCodeBox";

const orderResponseSchema = z.object({
  redirectUrl: z.string().optional(),
  error: z.string().optional(),
});

export function CheckoutForm({
  initialPlan,
  catalogPlans = PLANS,
}: {
  initialPlan: PlanDefinition;
  catalogPlans?: readonly PlanDefinition[];
}) {
  const router = useRouter();
  const [selectedSlug, setSelectedSlug] = useState<string>(initialPlan.slug);
  const [devicesCount, setDevicesCount] = useState<number>(initialPlan.devicesCount);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("FR");
  const [phoneLocal, setPhoneLocal] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal">("card");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountEur: number;
  } | null>(null);
  const [promoFeedback, setPromoFeedback] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const activePlan = resolvePlanForSelection(
    selectedSlug,
    devicesCount,
    catalogPlans
  );
  const totalPrice = Math.max(
    1,
    activePlan.priceEur - (appliedCoupon?.discountEur ?? 0)
  );

  useEffect(() => {
    trackBeginCheckout(
      {
        item_id: activePlan.sku,
        item_name: activePlan.name,
        price: totalPrice,
        quantity: 1,
        item_category: activePlan.isMultiScreen ? "Multi-Ecrans" : "1-Ecran",
      },
      appliedCoupon?.code ?? null
    );
  }, [activePlan.sku, activePlan.name, activePlan.isMultiScreen, totalPrice, appliedCoupon?.code]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          countryCode,
          phoneLocal,
          planSlug: activePlan.slug,
          devicesCount: activePlan.devicesCount,
          paymentMethod,
          couponCode: appliedCoupon?.code ?? "",
          website,
        }),
      });
      const json: unknown = await res.json();
      const parsed = orderResponseSchema.parse(json);
      if (!res.ok || !parsed.redirectUrl) {
        setErrorMessage(parsed.error ?? "Impossible d'enregistrer votre commande.");
        setSubmitting(false);
        return;
      }
      router.push(parsed.redirectUrl);
    } catch {
      setErrorMessage("Erreur réseau. Merci de réessayer.");
      setSubmitting(false);
    }
  }

  function handleSelectScreens(count: number) {
    setDevicesCount(count);
    setAppliedCoupon(null);
    setPromoFeedback("");
    if (count === 1 && (selectedSlug === "2-ecrans" || selectedSlug === "3-ecrans" || selectedSlug === "4-ecrans")) {
      setSelectedSlug("12-mois");
    }
  }

  function handleUpgrade12Months() {
    setDevicesCount(1);
    setSelectedSlug("12-mois");
    setAppliedCoupon(null);
    setPromoFeedback("");
  }

  const show12MonthBump =
    activePlan.devicesCount === 1 && activePlan.durationMonths < 12;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <CheckoutSummaryMobile
        plan={activePlan}
        appliedCoupon={appliedCoupon}
        totalPrice={totalPrice}
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8 lg:col-span-7"
      >
        <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
          Finaliser votre demande — {activePlan.shortTitle}
        </h1>

        {show12MonthBump ? (
          <div className="flex flex-col gap-3 rounded-lg border border-[#7410DA] bg-[#F3E8FF] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#7410DA]" aria-hidden="true" />
              <div className="text-xs text-[#0F172A]">
                <p className="font-bold">Passer à 12 Mois pour 40 € seulement (3,33 €/mois)</p>
                <p className="mt-0.5 text-[#475569]">
                  Économisez par rapport à un renouvellement en cours d&apos;année.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleUpgrade12Months}
              className="shrink-0 rounded-lg bg-[#7410DA] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5E0DB3]"
            >
              Passer en 12 Mois
            </button>
          </div>
        ) : null}

        <div className="space-y-2">
          <span className="block text-sm font-semibold text-[#0F172A]">
            Nombre d&apos;écrans simultanés
          </span>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((count) => {
              const selected = activePlan.devicesCount === count;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => handleSelectScreens(count)}
                  className={
                    selected
                      ? "rounded-lg border-2 border-[#7410DA] bg-[#F3E8FF] py-2.5 text-xs font-bold text-[#7410DA]"
                      : "rounded-lg border border-[#E3E3E3] bg-white py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#7410DA]"
                  }
                >
                  {count} Écran{count > 1 ? "s" : ""}
                </button>
              );
            })}
          </div>
          {activePlan.devicesCount > 1 ? (
            <p className="text-xs text-[#475569]">
              Les formules Multi-Écrans sont valables 12 mois complets.
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="checkout-name" className="block text-sm font-semibold text-[#0F172A]">
              Nom complet
            </label>
            <input
              id="checkout-name"
              type="text"
              required
              minLength={2}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Prénom Nom"
              className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="checkout-email" className="block text-sm font-semibold text-[#0F172A]">
              Adresse e-mail
            </label>
            <input
              id="checkout-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.fr"
              className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
            />
          </div>
        </div>

        <PhoneCountryInput
          countryCode={countryCode}
          phoneLocal={phoneLocal}
          onCountryChange={setCountryCode}
          onPhoneChange={setPhoneLocal}
        />

        <PaymentMethodPicker value={paymentMethod} onChange={setPaymentMethod} />

        <PromoCodeBox
          planSlug={activePlan.slug}
          devicesCount={activePlan.devicesCount}
          appliedCoupon={appliedCoupon}
          feedback={promoFeedback}
          onCouponChange={setAppliedCoupon}
          onFeedbackChange={setPromoFeedback}
        />

        <div className="hidden" aria-hidden="true">
          <label htmlFor="checkout-website">Site web</label>
          <input
            id="checkout-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {errorMessage ? (
          <p className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2.5 text-sm text-[#991B1B]">
            {errorMessage}
          </p>
        ) : null}

        <div className="space-y-2">
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-[#7410DA] px-6 py-4 text-base font-semibold text-white hover:bg-[#5E0DB3] disabled:opacity-60"
          >
            {submitting
              ? "Enregistrement en cours..."
              : `Recevoir le lien de paiement (${totalPrice}€)`}
          </button>
          <p className="text-center text-xs text-[#475569]">
            Aucun débit immédiat — le lien de paiement sécurisé vous est envoyé par
            e-mail et WhatsApp.
          </p>
        </div>
      </form>

      <CheckoutSummaryDesktop
        plan={activePlan}
        appliedCoupon={appliedCoupon}
        totalPrice={totalPrice}
      />
    </div>
  );
}
