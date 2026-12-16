"use client";
// CLIENT: Country code selector and WhatsApp/phone input defaulting to France (+33)

import { COUNTRY_DIAL_CODES } from "@/lib/whatsapp";

export function PhoneCountryInput({
  countryCode,
  phoneLocal,
  onCountryChange,
  onPhoneChange,
}: {
  countryCode: string;
  phoneLocal: string;
  onCountryChange: (code: string) => void;
  onPhoneChange: (val: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor="checkout-phone"
        className="block text-sm font-semibold text-[#0F172A]"
      >
        Téléphone / WhatsApp (pour recevoir le lien de paiement)
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          aria-label="Indicatif pays"
          value={countryCode}
          onChange={(e) => onCountryChange(e.target.value)}
          className="rounded-lg border border-[#E3E3E3] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none sm:w-52"
        >
          {COUNTRY_DIAL_CODES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.label}
            </option>
          ))}
        </select>
        <input
          id="checkout-phone"
          type="tel"
          required
          inputMode="tel"
          value={phoneLocal}
          onChange={(e) => onPhoneChange(e.target.value)}
          placeholder="06 12 34 56 78"
          className="flex-1 rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#7410DA] focus:outline-none"
        />
      </div>
      <p className="text-xs text-[#475569]">
        Le zéro initial est automatiquement converti au format international E.164.
      </p>
    </div>
  );
}
