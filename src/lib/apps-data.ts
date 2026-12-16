import { APP_FACTS, DOMAIN_TRUTH_NOTES } from "./app-facts";
import { ANDROID_APPS_DATA, type AppGuideContent } from "./apps-android-data";

export type { AppGuideContent } from "./apps-android-data";

const DESKTOP_IOS_APPS: readonly AppGuideContent[] = [
  {
    slug: "pc-windows",
    path: "/applications/pc-windows",
    name: APP_FACTS.windows.name,
    version: APP_FACTS.windows.version,
    downloaderCode: null,
    mirrorCode: null,
    platform: APP_FACTS.windows.platform,
    heroImage: "/images/apps/pc-windows.webp",
    heroAlt: "Atlas Pro sur PC Windows v2.4.1 pour Windows 10 et 11",
    h1: "Atlas Pro sur PC Windows (v2.4.1) : Guide d'Utilisation",
    title: "Atlas Pro sur PC Windows (v2.4.1) — Installation & Lecteurs",
    description:
      "Regardez Atlas Pro ONTV sur PC Windows 10 et 11 avec l'application v2.4.1 ou via identifiants Xtream sur lecteur Windows.",
    directAnswer:
      "Sur PC Windows 10 et Windows 11, Atlas Pro v2.4.1 et les lecteurs bureau compatibles Xtream Codes ou M3U permettent de visionner vos chaînes et votre VOD sans émulateur Android énergivore. Il suffit de renseigner l'URL serveur, votre identifiant et votre mot de passe actifs.",
    installSteps: [
      "Vérifiez que votre PC dispose de Windows 10 ou Windows 11 à jour avec une connexion Ethernet ou Wi-Fi 5 GHz.",
      "Utilisez le client Windows v2.4.1 ou un lecteur multimédia bureau supportant Xtream Codes API et les playlists M3U.",
      "Saisissez vos identifiants Xtream (adresse serveur, nom d'utilisateur, mot de passe) reçus après activation.",
      "Activez l'accélération matérielle vidéo dans les réglages du lecteur pour une lecture fluide en Full HD et 4K.",
    ],
    comparisonRows: [
      { label: "Version Windows", value: APP_FACTS.windows.version ?? "v2.4.1" },
      { label: "Systèmes supportés", value: APP_FACTS.windows.platform },
      { label: "Connexion requise", value: APP_FACTS.windows.loginModes.join(" · ") },
      { label: "Émulateur Android requis ?", value: "Non recommandé (lecteur natif plus fluide)" },
    ],
    faqs: [
      {
        question: "Faut-il installer BlueStacks pour utiliser Atlas Pro sur PC Windows ?",
        answer:
          "Ce n'est pas nécessaire : les lecteurs Windows natifs via Xtream Codes API ou M3U consomment beaucoup moins de processeur qu'un émulateur Android et évitent les saccades.",
      },
      {
        question: "Puis-je regarder sur PC et sur ma TV en même temps ?",
        answer:
          "Une formule 1 écran n'autorise qu'un seul flux simultané à la fois. Pour utiliser le PC et la TV simultanément, optez pour une offre Multi-Écrans 12 mois (2, 3 ou 4 écrans).",
      },
      {
        question: "Le code PIN à 12 chiffres fonctionne-t-il dans tous les lecteurs PC ?",
        answer:
          "Les lecteurs IPTV PC génériques (comme IPTV Smarters Pro PC ou VLC) n'ont pas de champ PIN 12 chiffres : utilisez vos paramètres Xtream Codes API ou votre lien M3U.",
      },
      {
        question: "Comment obtenir mes paramètres Xtream Codes après commande ?",
        answer:
          "Indiquez simplement en commentaire ou à notre équipe lors de l'activation que vous souhaitez également utiliser un appareil PC Windows ou iOS.",
      },
    ],
  },
  {
    slug: "apple-ios",
    path: "/applications/apple-ios",
    name: APP_FACTS.ios.name,
    version: null,
    downloaderCode: null,
    mirrorCode: null,
    platform: APP_FACTS.ios.platform,
    heroImage: "/images/apps/apple-ios.webp",
    heroAlt: "Atlas Pro sur iPhone iPad et Apple TV via App Store",
    h1: "Atlas Pro sur iPhone, iPad et Apple TV (Lecteurs iOS)",
    title: "Atlas Pro sur iPhone, iPad & Apple TV — Lecteurs App Store",
    description:
      "Les fichiers APK ne fonctionnent pas sur iOS : utilisez un lecteur App Store compatible Xtream Codes ou M3U avec votre accès Atlas Pro.",
    directAnswer:
      "Apple iOS, iPadOS et tvOS n'exécutent aucun fichier APK Android et ne disposent pas de Downloader. Pour regarder Atlas Pro sur iPhone, iPad ou Apple TV, installez un lecteur IPTV vérifié depuis l'App Store officiel et connectez-vous uniquement via Xtream Codes API ou lien M3U.",
    installSteps: [
      "Ouvrez l'App Store officiel sur votre iPhone, iPad ou Apple TV.",
      "Téléchargez un lecteur multimédia compatible Xtream Codes API ou playlist M3U (par exemple GSE Smart IPTV, IBO Player ou Smarters Player Lite).",
      "Sélectionnez « Connexion avec API Xtream Codes » dans l'application choisie.",
      "Renseignez le nom de profil, votre nom d'utilisateur, votre mot de passe et l'URL serveur fournis lors de l'activation.",
    ],
    comparisonRows: [
      { label: "Format APK Android", value: "Incompatible avec iOS / iPadOS / tvOS" },
      { label: "Source d'installation", value: "App Store officiel Apple uniquement" },
      { label: "Méthode de connexion", value: "Xtream Codes API ou Lien M3U" },
      { label: "Code PIN 12 chiffres", value: "Non supporté sur les lecteurs App Store tiers" },
    ],
    faqs: [
      {
        question: "Puis-je télécharger Atlas Pro ONTV APK (822648) sur iPhone ?",
        answer:
          "Non. Les fichiers .apk sont strictement réservés au système Android. Sur iPhone, iPad et Apple TV, utilisez obligatoirement un lecteur disponible sur l'App Store.",
      },
      {
        question: "Pourquoi mon code PIN 12 chiffres ne rentre pas dans IPTV Smarters sur iPhone ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
      {
        question: "Une formule 1 écran fonctionne-t-elle sur Apple TV et iPhone ?",
        answer:
          "Oui, à tour de rôle (un seul écran actif au même instant). Si deux appareils doivent diffuser simultanément, choisissez une formule Multi-Écrans 12 mois.",
      },
      {
        question: "Comment prolonger mon abonnement utilisé sur Apple TV ?",
        answer: DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
      },
    ],
  },
];

export const APPS_CATALOG: readonly AppGuideContent[] = [
  ...ANDROID_APPS_DATA,
  ...DESKTOP_IOS_APPS,
];

export function getAppGuideBySlug(
  slug: AppGuideContent["slug"]
): AppGuideContent {
  const found = APPS_CATALOG.find((app) => app.slug === slug);
  if (found) return found;
  const fallback = APPS_CATALOG[0];
  if (!fallback) {
    throw new Error("APPS_CATALOG est vide.");
  }
  return fallback;
}
