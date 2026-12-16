import type { GuideCategoryInfo, GuideCategorySlug } from "./types";

export const GUIDE_CATEGORIES: readonly GuideCategoryInfo[] = [
  {
    slug: "smart-tv-boitiers",
    name: "Smart TV & Boîtiers",
    h1: "Guides Smart TV et Boîtiers Streaming Atlas Pro",
    title: "Installation Smart TV & Boîtiers — Guides Atlas Pro ONTV",
    description:
      "Tous nos tutoriels pour installer Atlas Pro sur Samsung Tizen, LG webOS, Fire TV Stick, Android TV, Freebox, TV TCL et PC.",
    intro:
      "Chaque téléviseur et boîtier suit une méthode précise : installation APK directe via Downloader sur Android TV / Fire TV, ou lecteur du store TV (IBO, HOT, Smart IPTV) et boîtier HDMI sur Samsung Tizen et LG webOS.",
  },
  {
    slug: "depannage",
    name: "Dépannage & Erreurs",
    h1: "Guides de Dépannage et Erreurs Atlas Pro ONTV",
    title: "Dépannage & Erreurs Atlas Pro ONTV — Solutions Rapides",
    description:
      "Résolvez les erreurs fréquentes Atlas Pro : connexion serveur impossible, code invalide, écran noir, crash ou chaînes manquantes.",
    intro:
      "Identifiez l'origine d'un blocage en quelques minutes grâce à nos procédures de diagnostic réseau, vérification de code PIN 12 chiffres et réglage du lecteur vidéo.",
  },
  {
    slug: "qualite-4k-chaines",
    name: "Qualité 4K & Chaînes",
    h1: "Qualité 4K, Stabilité DNS et Bouquets Atlas Pro",
    title: "Qualité 4K, DNS & Bouquets — Guides Atlas Pro ONTV",
    description:
      "Optimisez votre débit IPTV avec le DNS 1.1.1.1 et découvrez la structure des bouquets TV et catalogues VOD Atlas Pro.",
    intro:
      "Bonnes pratiques réseau (câble Ethernet, DNS Cloudflare 1.1.1.1, réglage tampon) et aperçu structuré des bouquets francophones, sport et VOD.",
  },
  {
    slug: "comparatifs",
    name: "Comparatifs & Avis",
    h1: "Comparatifs et Conseils d'Achat Atlas Pro 2026",
    title: "Comparatifs & Avis Atlas Pro ONTV 2026 — Quel Choix ?",
    description:
      "Comparatifs transparents : Atlas Pro ONTV vs Max, critères pour choisir en France en 2026 et alternatives pour TV non compatible.",
    intro:
      "Éléments techniques factuels pour comparer nos applications (ONTV v4.0.2 vs Max v7.0.0) et choisir l'équipement le plus fiable pour votre téléviseur.",
  },
];

export function getGuideCategoryBySlug(slug: string): GuideCategoryInfo | null {
  return GUIDE_CATEGORIES.find((c) => c.slug === slug) ?? null;
}

export function isGuideCategorySlug(slug: string): slug is GuideCategorySlug {
  return GUIDE_CATEGORIES.some((c) => c.slug === slug);
}
