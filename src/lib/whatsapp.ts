import { getPublicEnv } from "./env";

export interface CountryDialOption {
  code: string;
  label: string;
  dial: string;
}

export const COUNTRY_DIAL_CODES: readonly CountryDialOption[] = [
  { code: "FR", label: "France (+33)", dial: "33" },
  { code: "BE", label: "Belgique (+32)", dial: "32" },
  { code: "CH", label: "Suisse (+41)", dial: "41" },
  { code: "LU", label: "Luxembourg (+352)", dial: "352" },
  { code: "CA", label: "Canada (+1)", dial: "1" },
  { code: "DZ", label: "Algérie (+213)", dial: "213" },
  { code: "MA", label: "Maroc (+212)", dial: "212" },
  { code: "TN", label: "Tunisie (+216)", dial: "216" },
  { code: "CI", label: "Côte d'Ivoire (+225)", dial: "225" },
  { code: "SN", label: "Sénégal (+221)", dial: "221" },
  { code: "DE", label: "Allemagne (+49)", dial: "49" },
  { code: "ES", label: "Espagne (+34)", dial: "34" },
  { code: "IT", label: "Italie (+39)", dial: "39" },
  { code: "PT", label: "Portugal (+351)", dial: "351" },
  { code: "NL", label: "Pays-Bas (+31)", dial: "31" },
  { code: "GB", label: "Royaume-Uni (+44)", dial: "44" },
  { code: "OTHER", label: "Autre indicatif", dial: "" },
] as const;

export function normalizePhoneToE164(
  countryCode: string,
  localNumber: string
): string {
  const digits = localNumber.replace(/\D/g, "");
  if (!digits) {
    return "";
  }
  const option = COUNTRY_DIAL_CODES.find((c) => c.code === countryCode);
  if (!option || !option.dial) {
    return `+${digits.replace(/^0+/, "")}`;
  }
  if (localNumber.trim().startsWith("+")) {
    return `+${digits}`;
  }
  const strippedLeadingZero = digits.replace(/^0+/, "");
  if (strippedLeadingZero.startsWith(option.dial)) {
    return `+${strippedLeadingZero}`;
  }
  return `+${option.dial}${strippedLeadingZero}`;
}

export function buildPublicWhatsAppUrl(prefilledMessage: string): string {
  const phone = getPublicEnv().NEXT_PUBLIC_WHATSAPP_NUMBER;
  return `https://wa.me/${phone}?text=${encodeURIComponent(prefilledMessage)}`;
}

export function buildCustomerWhatsAppUrl(
  customerPhoneE164: string,
  prefilledMessage: string
): string {
  const digits = customerPhoneE164.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(prefilledMessage)}`;
}

export function buildOrderWhatsAppHelpMessage(params: {
  orderNumber: number | string;
  planLabel: string;
  totalPriceEur: number;
}): string {
  return `Bonjour Atlas Pro ONTV Net, je souhaite recevoir mon lien de paiement pour la demande #${params.orderNumber} (${params.planLabel} — ${params.totalPriceEur} €).`;
}

export function buildActivationWhatsAppMessage(params: {
  orderNumber: number;
  planLabel: string;
  activationCode: string;
  activationEndFormatted: string;
}): string {
  return [
    `Bonjour, votre abonnement Atlas Pro ONTV (#${params.orderNumber} — ${params.planLabel}) est désormais activé !`,
    `Code d'activation : ${params.activationCode}`,
    `Valable jusqu'au : ${params.activationEndFormatted}`,
    `Guide d'installation : https://www.atlasprontv.net/applications/ontv-apk`,
  ].join("\n");
}

export function buildRenewalWhatsAppMessage(params: {
  orderNumber: number;
  planLabel: string;
  activationEndFormatted: string;
}): string {
  return `Bonjour, votre abonnement Atlas Pro ONTV (#${params.orderNumber} — ${params.planLabel}) arrive à échéance le ${params.activationEndFormatted}. Vous pouvez le prolonger sans compte client ici : https://www.atlasprontv.net/abonnements/prolongation`;
}
