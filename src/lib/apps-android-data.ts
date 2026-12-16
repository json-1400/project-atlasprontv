import { APP_FACTS, DOMAIN_TRUTH_NOTES } from "./app-facts";
import type { FaqEntry } from "./schema-core";

export interface AppGuideContent {
  slug: "ontv-apk" | "max-apk" | "9x-apk" | "ibo-apk" | "pc-windows" | "apple-ios";
  path: string;
  name: string;
  version: string | null;
  downloaderCode: string | null;
  mirrorCode: string | null;
  platform: string;
  heroImage: string;
  heroAlt: string;
  h1: string;
  title: string;
  description: string;
  directAnswer: string;
  installSteps: readonly string[];
  comparisonRows: readonly { label: string; value: string }[];
  faqs: readonly FaqEntry[];
}

export const ANDROID_APPS_DATA: readonly AppGuideContent[] = [
  {
    slug: "ontv-apk",
    path: "/applications/ontv-apk",
    name: APP_FACTS.ontv.name,
    version: APP_FACTS.ontv.version,
    downloaderCode: APP_FACTS.ontv.downloaderCode,
    mirrorCode: APP_FACTS.ontv.mirrorDownloaderCode,
    platform: APP_FACTS.ontv.platform,
    heroImage: "/images/apps/ontv-apk.webp",
    heroAlt: "Atlas Pro ONTV APK v4.0.2 code Downloader 822648 sur fond clair",
    h1: "Atlas Pro ONTV APK v4.0.2 (2026) : Code Downloader 822648",
    title: "Atlas Pro ONTV APK v4.0.2 — Code Downloader 822648",
    description:
      "Installez Atlas Pro ONTV APK v4.0.2 (2026) via le code Downloader 822648 sur Android TV, Fire TV Stick et box Android.",
    directAnswer:
      "L'application officielle Atlas Pro ONTV v4.0.2 (édition 2026) s'installe sur Android TV, Google TV, Fire TV Stick et box Android à l'aide du code Downloader 822648. Une fois lancée, elle accepte directement votre code PIN à 12 chiffres ou vos identifiants Xtream Codes pour charger vos chaînes et la VOD.",
    installSteps: [
      "Installez l'application gratuite Downloader by AFTVnews depuis le store de votre Android TV, Google TV ou Amazon Fire TV Stick.",
      "Activez les autorisations d'installation d'applications inconnues pour Downloader dans les paramètres système de l'appareil.",
      "Ouvrez Downloader, saisissez le code officiel 822648 dans le champ URL/Code et lancez le téléchargement d'Atlas Pro ONTV v4.0.2.",
      "Validez l'installation, ouvrez Atlas Pro ONTV et entrez votre code d'activation à 12 chiffres.",
    ],
    comparisonRows: [
      { label: "Version vérifiée 2026", value: APP_FACTS.ontv.version },
      { label: "Code Downloader officiel", value: APP_FACTS.ontv.downloaderCode },
      { label: "Appareils compatibles APK", value: APP_FACTS.ontv.platform },
      { label: "Modes de connexion", value: APP_FACTS.ontv.loginModes.join(" · ") },
      { label: "TV Samsung / LG natives", value: "Non (voir IBO Player ou stick HDMI)" },
    ],
    faqs: [
      {
        question: "Puis-je installer l'APK 822648 directement sur une Smart TV Samsung ou LG ?",
        answer: DOMAIN_TRUTH_NOTES.samsungLgRule,
      },
      {
        question: "Mon code PIN à 12 chiffres fonctionne-t-il dans IPTV Smarters Pro ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
      {
        question: "Dois-je créer un compte client pour recevoir un code actif ?",
        answer: DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
      },
      {
        question: "L'application Atlas Pro ONTV v4.0.2 contient-elle des chaînes sans abonnement ?",
        answer:
          "Non, l'application est un lecteur vide. Vous devez disposer d'un abonnement actif Atlas Pro ONTV Net (3, 6 ou 12 mois) pour afficher les bouquets.",
      },
    ],
  },
  {
    slug: "max-apk",
    path: "/applications/max-apk",
    name: APP_FACTS.max.name,
    version: APP_FACTS.max.version,
    downloaderCode: APP_FACTS.max.downloaderCode,
    mirrorCode: APP_FACTS.max.mirrorDownloaderCode,
    platform: APP_FACTS.max.platform,
    heroImage: "/images/apps/max-apk.webp",
    heroAlt: "Atlas Pro Max APK v7.0.0 code Downloader 388685",
    h1: "Atlas Pro Max APK v7.0.0 : Code Downloader 388685",
    title: "Atlas Pro Max APK v7.0.0 — Code Downloader 388685",
    description:
      "Guide complet Atlas Pro Max APK v7.0.0 : code Downloader 388685 (miroir 999217), compatibilité Android et activation par code.",
    directAnswer:
      "Atlas Pro Max v7.0.0 se télécharge sur les équipements Android et Fire OS avec le code Downloader principal 388685 (ou le code miroir 999217). Cette variante propose une interface orientée télécommande TV, un zapping fluide et l'authentification directe par code PIN à 12 chiffres ou Xtream Codes.",
    installSteps: [
      "Téléchargez Downloader by AFTVnews sur votre téléviseur Android TV, Fire TV Stick ou box Android.",
      "Autorisez Downloader à installer des paquets APK dans Sécurité / Options pour développeurs.",
      "Entrez le code Downloader 388685 (ou 999217 en secours) et installez Atlas Pro Max v7.0.0.",
      "Saisissez votre code PIN à 12 chiffres pour charger le guide TV (EPG) et vos catégories VOD.",
    ],
    comparisonRows: [
      { label: "Version vérifiée", value: APP_FACTS.max.version },
      { label: "Code Downloader principal", value: APP_FACTS.max.downloaderCode },
      { label: "Code Downloader miroir", value: APP_FACTS.max.mirrorDownloaderCode ?? "—" },
      { label: "Plateformes", value: APP_FACTS.max.platform },
      { label: "Connexion", value: APP_FACTS.max.loginModes.join(" · ") },
    ],
    faqs: [
      {
        question: "Quelle différence entre le code 388685 et le miroir 999217 ?",
        answer:
          "Les deux codes Downloader pointent vers Atlas Pro Max v7.0.0. Utilisez 388685 en priorité et basculez sur 999217 si votre réseau ou votre boîtier rencontre une erreur de résolution.",
      },
      {
        question: "Atlas Pro Max fonctionne-t-il sur Samsung Tizen ou LG webOS ?",
        answer: DOMAIN_TRUTH_NOTES.samsungLgRule,
      },
      {
        question: "Puis-je utiliser mon abonnement Atlas Pro ONTV sur Atlas Pro Max ?",
        answer:
          "Votre accès dépend des identifiants fournis lors de l'activation. En cas de doute sur l'application à privilégier, contactez notre support avec votre numéro de commande.",
      },
      {
        question: "Le code 12 chiffres passe-t-il sur IPTV Smarters Pro ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
    ],
  },
  {
    slug: "9x-apk",
    path: "/applications/9x-apk",
    name: APP_FACTS.nineX.name,
    version: APP_FACTS.nineX.version,
    downloaderCode: APP_FACTS.nineX.downloaderCode,
    mirrorCode: APP_FACTS.nineX.mirrorDownloaderCode,
    platform: APP_FACTS.nineX.platform,
    heroImage: "/images/apps/9x-apk.webp",
    heroAlt: "Atlas Pro 9X APK v9.8.0 code Downloader 4858164",
    h1: "Atlas Pro 9X APK v9.8.0 : Code Downloader 4858164",
    title: "Atlas Pro 9X APK v9.8.0 — Code Downloader 4858164",
    description:
      "Téléchargez Atlas Pro 9X APK v9.8.0 via Downloader 4858164 (miroir 1003269) sur Android TV, Google TV et Fire TV Stick.",
    directAnswer:
      "Atlas Pro 9X v9.8.0 est une alternative Android légère accessible dans Downloader via le code 4858164 (miroir 1003269). Elle s'adresse en particulier aux box Android d'entrée de gamme, aux téléviseurs Android TV anciens et aux Fire TV Stick cherchant une interface rapide et peu gourmande en mémoire.",
    installSteps: [
      "Ouvrez Downloader sur votre appareil Android TV, box Android ou Fire TV Stick.",
      "Saisissez le code 4858164 (ou 1003269 si le premier ne répond pas) et validez.",
      "Installez le fichier Atlas Pro 9X v9.8.0 puis lancez l'application depuis l'écran d'accueil.",
      "Connectez-vous avec votre code d'activation ou vos paramètres Xtream Codes API.",
    ],
    comparisonRows: [
      { label: "Version vérifiée", value: APP_FACTS.nineX.version },
      { label: "Code Downloader principal", value: APP_FACTS.nineX.downloaderCode },
      { label: "Code Downloader miroir", value: APP_FACTS.nineX.mirrorDownloaderCode ?? "—" },
      { label: "Plateformes", value: APP_FACTS.nineX.platform },
      { label: "Connexion", value: APP_FACTS.nineX.loginModes.join(" · ") },
    ],
    faqs: [
      {
        question: "Quand choisir Atlas Pro 9X v9.8.0 plutôt que ONTV v4.0.2 ?",
        answer:
          "Privilégiez ONTV v4.0.2 (822648) sur les boîtiers récents. Utilisez 9X v9.8.0 si votre ancienne box Android manque de RAM ou rencontre des fermetures inopinées.",
      },
      {
        question: "Puis-je l'installer sur un iPhone ou une TV LG webOS ?",
        answer:
          "Non, les fichiers APK ne sont compatibles ni avec iOS ni avec LG webOS ou Samsung Tizen. Consultez nos guides Apple iOS et Smart TV Samsung/LG.",
      },
      {
        question: "Pourquoi IPTV Smarters Pro refuse-t-il mon code PIN à 12 chiffres ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
      {
        question: "Comment prolonger mon code sans créer de compte ?",
        answer: DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
      },
    ],
  },
  {
    slug: "ibo-apk",
    path: "/applications/ibo-apk",
    name: APP_FACTS.ibo.name,
    version: APP_FACTS.ibo.version,
    downloaderCode: APP_FACTS.ibo.downloaderCode,
    mirrorCode: APP_FACTS.ibo.mirrorDownloaderCode,
    platform: APP_FACTS.ibo.platform,
    heroImage: "/images/apps/ibo-apk.webp",
    heroAlt: "IBO Player v3.8.0 code Downloader 2681120 et activation MAC Smart TV",
    h1: "IBO Player v3.8.0 : Code Downloader 2681120 et Activation MAC",
    title: "IBO Player v3.8.0 — Code Downloader 2681120 & Smart TV",
    description:
      "Configurez IBO Player v3.8.0 (Downloader 2681120, miroir 135290) sur Android ou via l'adresse MAC sur Smart TV Samsung et LG.",
    directAnswer:
      "IBO Player v3.8.0 répond à deux besoins : sur Smart TV Samsung (Tizen) et LG (webOS), il s'installe depuis le store officiel du téléviseur via adresse MAC et clé appareil ; sur Android TV et Fire TV Stick, son APK s'installe avec le code Downloader 2681120 (miroir 135290).",
    installSteps: [
      "Sur Samsung Tizen ou LG webOS : ouvrez le store officiel du téléviseur, recherchez IBO Player et installez-le sans fichier APK.",
      "Sur Android TV / Fire TV : ouvrez Downloader et entrez le code 2681120 (ou le miroir 135290) pour installer IBO Player v3.8.0.",
      "Notez l'adresse MAC et la Device Key affichées à l'écran lors du premier démarrage.",
      "Associez votre playlist M3U ou vos identifiants Xtream Codes fournis après commande pour charger les chaînes.",
    ],
    comparisonRows: [
      { label: "Version APK Android", value: APP_FACTS.ibo.version },
      { label: "Code Downloader Android", value: APP_FACTS.ibo.downloaderCode },
      { label: "Code miroir Android", value: APP_FACTS.ibo.mirrorDownloaderCode ?? "—" },
      { label: "Stores Smart TV compatibles", value: "Samsung Smart Hub (Tizen) & LG Content Store (webOS)" },
      { label: "Modes de connexion", value: APP_FACTS.ibo.loginModes.join(" · ") },
    ],
    faqs: [
      {
        question: "Puis-je utiliser le code Downloader 2681120 ou un APK sur iPhone / iPad ?",
        answer:
          "Non. Un iPhone, iPad ou Apple TV ne peut jamais installer de fichier APK Android ni utiliser Downloader. Sur iOS, passez exclusivement par un lecteur App Store compatible Xtream Codes ou M3U.",
      },
      {
        question: "Comment fonctionne l'adresse MAC dans IBO Player sur Samsung et LG ?",
        answer:
          "L'adresse MAC identifie votre téléviseur dans le portail de gestion du lecteur afin d'y associer votre lien M3U ou Xtream Codes. Notez que l'éditeur d'IBO Player peut facturer sa propre licence applicative après sa période d'essai.",
      },
      {
        question: "Puis-je saisir un code PIN Atlas Pro 12 chiffres directement dans IBO Player ?",
        answer:
          "Non, IBO Player fonctionne par lien M3U ou Xtream Codes (hôte, identifiant, mot de passe). Demandez vos paramètres Xtream lors de votre commande si vous utilisez un téléviseur Samsung ou LG.",
      },
      {
        question: "Et si IBO Player ou Smart IPTV n'apparaît pas sur mon ancien modèle TV ?",
        answer: DOMAIN_TRUTH_NOTES.samsungLgRule,
      },
    ],
  },
];
