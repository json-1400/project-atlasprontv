"use client";
// CLIENT: Card / PayPal preference radio group for the checkout form

export type CheckoutPaymentMethod = "card" | "paypal";

const METHODS: readonly { value: CheckoutPaymentMethod; label: string }[] = [
  { value: "card", label: "Carte Bancaire" },
  { value: "paypal", label: "PayPal" },
];

export function PaymentMethodPicker({
  value,
  onChange,
}: {
  value: CheckoutPaymentMethod;
  onChange: (next: CheckoutPaymentMethod) => void;
}) {
  return (
    <div className="space-y-2">
      <span className="block text-sm font-semibold text-[#0F172A]">
        Moyen de paiement souhaité pour le lien sécurisé
      </span>
      <div className="grid grid-cols-2 gap-3">
        {METHODS.map((method) => (
          <label
            key={method.value}
            className={
              value === method.value
                ? "flex cursor-pointer items-center gap-2.5 rounded-lg border-2 border-[#7410DA] bg-[#F3E8FF] p-3 text-sm font-semibold text-[#0F172A]"
                : "flex cursor-pointer items-center gap-2.5 rounded-lg border border-[#E3E3E3] bg-white p-3 text-sm font-medium text-[#0F172A]"
            }
          >
            <input
              type="radio"
              name="paymentMethod"
              value={method.value}
              checked={value === method.value}
              onChange={() => onChange(method.value)}
            />
            <span>{method.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
