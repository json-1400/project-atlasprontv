import { z } from "zod";

const androidAppFactSchema = z.object({
  id: z.enum(["ontv", "max", "nineX", "ibo"]),
  slug: z.string(),
  name: z.string(),
  version: z.string(),
  releaseYear: z.number().int(),
  downloaderCode: z.string().regex(/^\d+$/),
  mirrorDownloaderCode: z.string().regex(/^\d+$/).nullable(),
  platform: z.string(),
  loginModes: z.array(z.string()).min(1),
  summary: z.string(),
});

const desktopOrMobileFactSchema = z.object({
  id: z.enum(["windows", "ios"]),
  slug: z.string(),
  name: z.string(),
  version: z.string().nullable(),
  platform: z.string(),
  loginModes: z.array(z.string()).min(1),
  summary: z.string(),
});

const appFactsSchema = z.object({
  ontv: androidAppFactSchema,
  max: androidAppFactSchema,
  nineX: androidAppFactSchema,
  ibo: androidAppFactSchema,
  windows: desktopOrMobileFactSchema,
  ios: desktopOrMobileFactSchema,
});

export type AndroidAppFact = z.infer<typeof androidAppFactSchema>;
export type DesktopOrMobileFact = z.infer<typeof desktopOrMobileFactSchema>;
export type AppFactsRegistry = z.infer<typeof appFactsSchema>;

export const APP_FACTS: AppFactsRegistry = appFactsSchema.parse({
  ontv: {
    id: "ontv",
    slug: "ontv-apk",
    name: "Atlas Pro ONTV",
    version: "v4.0.2",
    releaseYear: 2026,
    downloaderCode: "822648",
    mirrorDownloaderCode: null,
    platform: "Android TV, Google TV, Fire TV Stick, Box Android",
    loginModes: ["Code PIN 12 chiffres", "Xtream Codes API"],
    summary:
      "Application officielle recommandée pour Android TV, Google TV et Fire TV Stick avec activation directe par code PIN à 12 chiffres.",
  },
  max: {
    id: "max",
    slug: "max-apk",
    name: "Atlas Pro Max",
    version: "v7.0.0",
    releaseYear: 2026,
    downloaderCode: "388685",
    mirrorDownloaderCode: "999217",
    platform: "Android TV, Fire TV Stick, Box Android, Smartphone Android",
    loginModes: ["Code PIN 12 chiffres", "Xtream Codes API"],
    summary:
      "Édition alternative optimisée pour les télécommandes TV et boîtiers Android avec gestion multi-profils et EPG rapide.",
  },
  nineX: {
    id: "nineX",
    slug: "9x-apk",
    name: "Atlas Pro 9X",
    version: "v9.8.0",
    releaseYear: 2026,
    downloaderCode: "4858164",
    mirrorDownloaderCode: "1003269",
    platform: "Android TV, Box Android, Fire OS",
    loginModes: ["Code PIN 12 chiffres", "Xtream Codes API"],
    summary:
      "Lecteur polyvalent conçu pour la compatibilité étendue avec les anciens et nouveaux boîtiers Android.",
  },
  ibo: {
    id: "ibo",
    slug: "ibo-apk",
    name: "IBO Player",
    version: "v3.8.0",
    releaseYear: 2026,
    downloaderCode: "2681120",
    mirrorDownloaderCode: "135290",
    platform: "Samsung Tizen, LG webOS (Store TV), Android TV, Fire TV Stick",
    loginModes: ["Adresse MAC + Clé appareil", "Xtream Codes API", "Lien M3U"],
    summary:
      "Lecteur incontournable pour Smart TV Samsung (Tizen) et LG (webOS) via adresse MAC, également disponible sur Android via Downloader.",
  },
  windows: {
    id: "windows",
    slug: "pc-windows",
    name: "Atlas Pro PC Windows",
    version: "v2.4.1",
    releaseYear: 2026,
    platform: "Windows 10 & Windows 11 (64 bits)",
    loginModes: ["Xtream Codes API", "Lien M3U"],
    summary:
      "Utilisation directe sur ordinateur Windows 10/11 avec le client v2.4.1 ou tout lecteur compatible Xtream Codes.",
  },
  ios: {
    id: "ios",
    slug: "apple-ios",
    name: "Apple iOS & tvOS (iPhone, iPad, Apple TV)",
    version: null,
    releaseYear: 2026,
    platform: "iOS 15+, iPadOS, tvOS (App Store uniquement)",
    loginModes: ["Xtream Codes API", "Lien M3U"],
    summary:
      "Les fichiers APK Android ne fonctionnent pas sur iPhone, iPad ni Apple TV. Utilisez un lecteur tiers App Store compatible Xtream ou M3U.",
  },
});

export const DOMAIN_TRUTH_NOTES = {
  samsungLgRule:
    "Les téléviseurs Samsung (Tizen OS) et LG (webOS) ne permettent pas d'installer de fichiers APK Android directement : passez par un lecteur du store TV (IBO Player, HOT Player, Smart IPTV selon le modèle et l'année) ou branchez un boîtier HDMI externe (Fire TV Stick, Android TV, Google TV).",
  smartersPinRule:
    "Les codes PIN Atlas Pro à 12 chiffres ne fonctionnent pas dans IPTV Smarters Pro (absence de champ PIN). Utilisez uniquement vos identifiants Xtream Codes API ou votre lien M3U dans IPTV Smarters Pro.",
  renewalNoLoginRule:
    "La prolongation d'un abonnement Atlas Pro ONTV ne nécessite aucune connexion à un espace client : commandez directement sur /abonnements/prolongation.",
} as const;
