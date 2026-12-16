import { z } from "zod";

export const PLAN_SLUGS = [
  "3-mois",
  "6-mois",
  "12-mois",
  "2-ecrans",
  "3-ecrans",
  "4-ecrans",
] as const;

export const planSlugSchema = z.enum(PLAN_SLUGS);
export type PlanSlug = z.infer<typeof planSlugSchema>;

export interface PlanDefinition {
  slug: string;
  sku: string;
  name: string;
  shortTitle: string;
  badge: string | null;
  durationMonths: number;
  devicesCount: number;
  priceEur: number;
  compareAtEur: number;
  discountPercent: number;
  monthlyEquivalentEur: string;
  imagePath: string;
  imageAlt: string;
  isMultiScreen: boolean;
  summary: string;
  highlights: readonly [string, string, string];
}

export const PLANS: readonly PlanDefinition[] = [
  {
    slug: "12-mois",
    sku: "ATLAS-12M-1E",
    name: "Abonnement Atlas Pro ONTV 12 Mois (1 Écran)",
    shortTitle: "12 Mois — 1 Écran",
    badge: "Le plus choisi",
    durationMonths: 12,
    devicesCount: 1,
    priceEur: 40,
    compareAtEur: 60,
    discountPercent: 33,
    monthlyEquivalentEur: "3,33 €/mois",
    imagePath: "/images/plans/12-mois.webp",
    imageAlt: "Formule Atlas Pro ONTV 12 mois pour 1 écran à 40 euros",
    isMultiScreen: false,
    summary:
      "Notre formule annuelle phare pour un téléviseur ou boîtier : chaînes francophones et internationales, replay, VOD et support français 7j/7.",
    highlights: [
      "Accès complet pendant 12 mois sur 1 appareil actif",
      "Code PIN 12 chiffres + accès Xtream Codes & M3U inclus",
      "Lien de paiement sécurisé envoyé par e-mail et WhatsApp",
    ],
  },
  {
    slug: "6-mois",
    sku: "ATLAS-6M-1E",
    name: "Abonnement Atlas Pro ONTV 6 Mois (1 Écran)",
    shortTitle: "6 Mois — 1 Écran",
    badge: "Intermédiaire",
    durationMonths: 6,
    devicesCount: 1,
    priceEur: 30,
    compareAtEur: 40,
    discountPercent: 25,
    monthlyEquivalentEur: "5,00 €/mois",
    imagePath: "/images/plans/6-mois.webp",
    imageAlt: "Formule Atlas Pro ONTV 6 mois pour 1 écran à 30 euros",
    isMultiScreen: false,
    summary:
      "Idéal pour profiter d'une saison sportive ou tester la stabilité du service sur 6 mois sans engagement automatique.",
    highlights: [
      "Accès complet pendant 6 mois sur 1 écran",
      "Compatible Android TV, Fire TV, Smart TV via lecteur et PC",
      "Aucun renouvellement automatique caché",
    ],
  },
  {
    slug: "3-mois",
    sku: "ATLAS-3M-1E",
    name: "Abonnement Atlas Pro ONTV 3 Mois (1 Écran)",
    shortTitle: "3 Mois — 1 Écran",
    badge: "Découverte",
    durationMonths: 3,
    devicesCount: 1,
    priceEur: 20,
    compareAtEur: 25,
    discountPercent: 20,
    monthlyEquivalentEur: "6,67 €/mois",
    imagePath: "/images/plans/3-mois.webp",
    imageAlt: "Formule Atlas Pro ONTV 3 mois pour 1 écran à 20 euros",
    isMultiScreen: false,
    summary:
      "Formule trimestrielle souple pour découvrir Atlas Pro ONTV sur votre installation principale avant de prolonger.",
    highlights: [
      "Accès complet pendant 3 mois sur 1 écran",
      "Mise en route guidée par notre équipe francophone",
      "Prolongation directe sans création de compte client",
    ],
  },
  {
    slug: "2-ecrans",
    sku: "ATLAS-12M-2E",
    name: "Abonnement Atlas Pro ONTV 2 Écrans — 12 Mois",
    shortTitle: "12 Mois — 2 Écrans",
    badge: "Duo Foyer",
    durationMonths: 12,
    devicesCount: 2,
    priceEur: 60,
    compareAtEur: 80,
    discountPercent: 25,
    monthlyEquivalentEur: "5,00 €/mois",
    imagePath: "/images/plans/2-ecrans.webp",
    imageAlt: "Formule Atlas Pro ONTV 2 écrans simultanés 12 mois à 60 euros",
    isMultiScreen: true,
    summary:
      "Regardez deux programmes différents en même temps sur deux téléviseurs ou appareils distincts pendant 12 mois.",
    highlights: [
      "2 connexions simultanées garanties pendant 12 mois",
      "Économisez 20 € par rapport à deux abonnements séparés",
      "Compatible salon + chambre, ou TV + smartphone/PC",
    ],
  },
  {
    slug: "3-ecrans",
    sku: "ATLAS-12M-3E",
    name: "Abonnement Atlas Pro ONTV 3 Écrans — 12 Mois",
    shortTitle: "12 Mois — 3 Écrans",
    badge: "Famille",
    durationMonths: 12,
    devicesCount: 3,
    priceEur: 80,
    compareAtEur: 120,
    discountPercent: 33,
    monthlyEquivalentEur: "6,67 €/mois",
    imagePath: "/images/plans/3-ecrans.webp",
    imageAlt: "Formule Atlas Pro ONTV 3 écrans simultanés 12 mois à 80 euros",
    isMultiScreen: true,
    summary:
      "Conçu pour les familles multi-équipées souhaitant 3 flux simultanés sans coupure de session pendant 12 mois.",
    highlights: [
      "3 connexions simultanées actives pendant 12 mois",
      "26,67 € par écran à l'année (soit 33 % de remise)",
      "Identifiants indépendants pour chaque poste",
    ],
  },
  {
    slug: "4-ecrans",
    sku: "ATLAS-12M-4E",
    name: "Abonnement Atlas Pro ONTV 4 Écrans — 12 Mois",
    shortTitle: "12 Mois — 4 Écrans",
    badge: "Maxi Foyer",
    durationMonths: 12,
    devicesCount: 4,
    priceEur: 100,
    compareAtEur: 160,
    discountPercent: 38,
    monthlyEquivalentEur: "8,33 €/mois",
    imagePath: "/images/plans/4-ecrans.webp",
    imageAlt: "Formule Atlas Pro ONTV 4 écrans simultanés 12 mois à 100 euros",
    isMultiScreen: true,
    summary:
      "Notre forfait maximal 12 mois pour équiper jusqu'à 4 téléviseurs, boîtiers, PC ou tablettes en simultané.",
    highlights: [
      "4 connexions simultanées pendant 12 mois complets",
      "Tarif le plus bas par écran : 25 € l'année par poste",
      "Assistance prioritaire pour la configuration multi-pièces",
    ],
  },
] as const;

export function isPlanSlug(value: string): value is PlanSlug {
  return planSlugSchema.safeParse(value).success;
}

export function getPlanBySlug(slug: string): PlanDefinition {
  const found = PLANS.find((plan) => plan.slug === slug);
  if (found) return found;
  const fallback = PLANS[0];
  if (!fallback) {
    throw new Error("PLANS est vide.");
  }
  return fallback;
}

export function resolvePlanForSelection(
  requestedSlug: string,
  devicesCount: number,
  catalog: readonly PlanDefinition[] = PLANS
): PlanDefinition {
  const bySlug = (s: string) =>
    catalog.find((p) => p.slug === s) ?? getPlanBySlug(s);

  const exactCustom = catalog.find(
    (p) => p.slug === requestedSlug && p.devicesCount === devicesCount
  );
  if (exactCustom) return exactCustom;

  if (devicesCount === 2) return bySlug("2-ecrans");
  if (devicesCount === 3) return bySlug("3-ecrans");
  if (devicesCount === 4) return bySlug("4-ecrans");
  if (
    requestedSlug === "3-mois" ||
    requestedSlug === "6-mois" ||
    requestedSlug === "12-mois"
  ) {
    return bySlug(requestedSlug);
  }
  const customSingle = catalog.find(
    (p) => p.slug === requestedSlug && !p.isMultiScreen
  );
  if (customSingle) return customSingle;
  return bySlug("12-mois");
}
