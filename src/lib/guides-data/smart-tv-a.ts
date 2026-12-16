import { APP_FACTS, DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import type { GuideArticle } from "./types";

export const SMART_TV_GUIDES_A: readonly GuideArticle[] = [
  {
    slug: "installer-atlas-pro-samsung-smart-tv",
    category: "smart-tv-boitiers",
    h1: "Comment Installer Atlas Pro sur Samsung Smart TV (Tizen)",
    title: "Installer Atlas Pro sur Samsung Smart TV (Tizen OS) 2026",
    description:
      "Samsung Tizen ne lit pas les APK : installez Atlas Pro via un lecteur du store (IBO, HOT, Smart IPTV) ou un boîtier HDMI.",
    heroImage: "/images/guides/installer-atlas-pro-samsung-smart-tv.webp",
    heroAlt: "Installation Atlas Pro sur Samsung Smart TV Tizen via lecteur store ou boîtier HDMI",
    datePublished: "2026-01-15",
    dateModified: "2026-12-01",
    directAnswer:
      "Les téléviseurs Samsung fonctionnent sous Tizen OS et ne peuvent pas installer de fichiers APK Android directement. Pour regarder Atlas Pro sur une TV Samsung, deux solutions existent : installer un lecteur depuis le Samsung App Store (IBO Player, HOT Player ou Smart IPTV selon l'année du modèle) configuré en Xtream ou M3U, ou brancher un boîtier HDMI (Fire TV Stick, Android TV ou Google TV).",
    keyTakeaways: [
      "Tizen OS bloque nativement tout fichier APK Android et l'outil Downloader.",
      "Solution 1 : utilisez IBO Player, HOT Player ou Smart IPTV depuis le store Samsung.",
      "Solution 2 : branchez un Fire TV Stick ou boîtier Android TV pour utiliser l'APK 822648.",
      "Les lecteurs Samsung requièrent Xtream Codes ou M3U, jamais le code PIN 12 chiffres.",
    ],
    tableTitle: "Méthodes compatibles sur Samsung Smart TV (Tizen OS)",
    tableHeaders: ["Méthode", "Disponibilité", "Identifiants requis", "Avantage principal"],
    tableRows: [
      ["IBO Player / HOT Player (Store TV)", "Samsung Tizen récents", "Xtream Codes ou M3U + MAC", "Aucune boîte externe requise"],
      ["Smart IPTV (selon région/année)", "Modèles compatibles Store", "Lien M3U + adresse MAC", "Interface épurée"],
      ["Fire TV Stick / Google TV HDMI", "100 % des TV Samsung HDMI", "Code PIN 12 chiffres (APK 822648)", "Application officielle Atlas Pro ONTV v4.0.2"],
    ],
    sections: [
      {
        heading: "Méthode A : Installer un lecteur depuis le Samsung App Store",
        paragraphs: [
          "Ouvrez le menu Smart Hub de votre téléviseur Samsung, accédez à l'icône Apps puis recherchez IBO Player ou HOT Player (la disponibilité de Smart IPTV varie selon l'année de fabrication et le pays).",
          "Au premier lancement, relevez l'adresse MAC et la clé d'appareil affichées à l'écran. Utilisez ensuite vos identifiants Xtream Codes ou votre lien M3U transmis après votre commande Atlas Pro ONTV Net. Notez que ces lecteurs tiers peuvent demander l'activation de leur propre licence applicative après une période d'essai.",
        ],
      },
      {
        heading: "Méthode B : Brancher un boîtier HDMI externe (recommandé)",
        paragraphs: [
          "Si vous préférez utiliser l'application officielle Atlas Pro ONTV v4.0.2 avec votre code PIN à 12 chiffres, branchez simplement un Amazon Fire TV Stick ou un boîtier Android TV / Google TV sur un port HDMI libre.",
          "Vous pourrez alors installer Downloader, saisir le code 822648 et profiter d'une réactivité supérieure aux processeurs intégrés de certaines TV.",
        ],
      },
    ],
    faqs: [
      {
        question: "Puis-je télécharger Downloader et l'APK 822648 sur ma TV Samsung ?",
        answer: DOMAIN_TRUTH_NOTES.samsungLgRule,
      },
      {
        question: "IPTV Smarters Pro sur Samsung accepte-t-il mon code PIN à 12 chiffres ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
      {
        question: "Quelle formule commander pour une TV Samsung ?",
        answer:
          "Choisissez la formule 12 mois (40 €) pour un écran ou une offre Multi-Écrans 12 mois si vous équipez plusieurs TV. Indiquez l'usage sur Smart TV lors de la validation pour recevoir vos paramètres Xtream/M3U.",
      },
    ],
  },
  {
    slug: "installer-atlas-pro-lg-smart-tv",
    category: "smart-tv-boitiers",
    h1: "Comment Installer Atlas Pro sur LG Smart TV (webOS)",
    title: "Installer Atlas Pro sur LG Smart TV (webOS) — Guide 2026",
    description:
      "LG webOS n'accepte pas les APK Android : utilisez IBO Player / HOT Player depuis le LG Store ou branchez un stick HDMI.",
    heroImage: "/images/guides/installer-atlas-pro-lg-smart-tv.webp",
    heroAlt: "Installation Atlas Pro sur LG Smart TV webOS via LG Content Store",
    datePublished: "2026-01-16",
    dateModified: "2026-12-01",
    directAnswer:
      "Les téléviseurs LG utilisent webOS et ne supportent pas les applications Android APK. Pour accéder à Atlas Pro sur une TV LG, vous devez installer un lecteur validé sur le LG Content Store (IBO Player, HOT Player ou Smart IPTV selon la génération webOS) avec vos accès Xtream ou M3U, ou connecter un boîtier HDMI tel qu'un Fire TV Stick ou une box Android TV.",
    keyTakeaways: [
      "webOS est un système fermé incompatible avec les fichiers .apk Android.",
      "Installez IBO Player, HOT Player ou Smart IPTV depuis le LG Content Store.",
      "Configurez uniquement par Xtream Codes ou M3U (les codes PIN 12 chiffres ne passent pas).",
      "Un stick Fire TV ou Google TV sur port HDMI débloque l'APK officielle ONTV v4.0.2.",
    ],
    tableTitle: "Comparatif des options sur LG Smart TV webOS",
    tableHeaders: ["Option", "Source", "Format de connexion", "Remarque"],
    tableRows: [
      ["IBO Player", "LG Content Store", "MAC + M3U / Xtream", "Fluide sur webOS 4.0+"],
      ["HOT Player", "LG Content Store", "MAC + M3U / Xtream", "Alternative simple sur LG"],
      ["Stick HDMI Android / Fire TV", "Port HDMI du téléviseur", "Code PIN 12 chiffres (822648)", "Accès direct Atlas Pro ONTV v4.0.2"],
    ],
    sections: [
      {
        heading: "Installer un lecteur compatible via le LG Content Store",
        paragraphs: [
          "Appuyez sur le bouton Home de votre télécommande Magic Remote LG et ouvrez le LG Content Store. Recherchez IBO Player ou HOT Player (ou Smart IPTV si présent dans votre catalogue webOS).",
          "Une fois ouvert, relevez l'adresse MAC affichée pour associer votre lien M3U ou vos paramètres Xtream Codes. La disponibilité de certains lecteurs (dont IPTV Smarters Pro) varie selon l'année du téléviseur LG et la zone du store.",
        ],
      },
      {
        heading: "Passer par un boîtier externe pour utiliser l'APK officielle",
        paragraphs: [
          "Si votre téléviseur LG date d'avant 2019 ou si vous souhaitez saisir directement votre code PIN à 12 chiffres dans Atlas Pro ONTV v4.0.2, l'ajout d'un Fire TV Stick ou d'une box Google TV sur HDMI reste la solution la plus durable et la plus simple à maintenir.",
        ],
      },
    ],
    faqs: [
      {
        question: "Pourquoi ne trouve-t-on pas Atlas Pro ONTV dans le LG Content Store ?",
        answer: DOMAIN_TRUTH_NOTES.samsungLgRule,
      },
      {
        question: "Puis-je saisir un code à 12 chiffres dans IPTV Smarters Pro sur LG ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
      {
        question: "Comment prolonger mon accès LG sans créer de compte client ?",
        answer: DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
      },
    ],
  },
  {
    slug: "installer-atlas-pro-fire-tv-stick",
    category: "smart-tv-boitiers",
    h1: "Installer Atlas Pro ONTV sur Amazon Fire TV Stick",
    title: "Installer Atlas Pro sur Fire TV Stick (Downloader 822648)",
    description:
      "Guide étape par étape pour installer Atlas Pro ONTV v4.0.2 sur Amazon Fire TV Stick via Downloader 822648 en 3 minutes.",
    heroImage: "/images/guides/installer-atlas-pro-fire-tv-stick.webp",
    heroAlt: "Installation Atlas Pro ONTV v4.0.2 sur Amazon Fire TV Stick code 822648",
    datePublished: "2026-01-18",
    dateModified: "2026-12-01",
    directAnswer:
      "Sur Amazon Fire TV Stick (HD, 4K ou 4K Max), l'installation d'Atlas Pro ONTV v4.0.2 prend moins de trois minutes grâce à l'application gratuite Downloader. Après avoir activé les options pour développeurs et autorisé Downloader à installer des applications inconnues, saisissez le code 822648 puis entrez votre code PIN à 12 chiffres.",
    keyTakeaways: [
      "Téléchargez l'application gratuite Downloader sur l'Appstore Amazon.",
      "Activez les Options pour développeurs (7 clics sur À propos → Fire TV Stick si masqué).",
      "Entrez le code officiel 822648 pour Atlas Pro ONTV v4.0.2 (ou 388685 pour Max).",
      "Compatible avec toutes les TV disposant d'un port HDMI, y compris Samsung et LG.",
    ],
    tableTitle: "Codes Downloader vérifiés pour Fire TV Stick",
    tableHeaders: ["Application", "Version", "Code principal", "Code miroir"],
    tableRows: [
      [APP_FACTS.ontv.name, APP_FACTS.ontv.version, APP_FACTS.ontv.downloaderCode, "—"],
      [APP_FACTS.max.name, APP_FACTS.max.version, APP_FACTS.max.downloaderCode, APP_FACTS.max.mirrorDownloaderCode ?? "—"],
      [APP_FACTS.nineX.name, APP_FACTS.nineX.version, APP_FACTS.nineX.downloaderCode, APP_FACTS.nineX.mirrorDownloaderCode ?? "—"],
      [APP_FACTS.ibo.name, APP_FACTS.ibo.version, APP_FACTS.ibo.downloaderCode, APP_FACTS.ibo.mirrorDownloaderCode ?? "—"],
    ],
    sections: [
      {
        heading: "1. Préparer votre Fire TV Stick",
        paragraphs: [
          "Depuis l'écran d'accueil Fire TV, ouvrez la loupe Rechercher, tapez « Downloader » et installez l'application orange développée par AFTVnews.",
          "Rendez-vous ensuite dans Paramètres → Ma Fire TV → Options pour développeurs. Si le menu est caché, allez dans À propos, sélectionnez le nom de votre Fire TV Stick et appuyez 7 fois sur le bouton central de la télécommande. Activez ensuite « Installer des applis inconnues » pour Downloader.",
        ],
      },
      {
        heading: "2. Télécharger via le code 822648 et activer",
        paragraphs: [
          "Lancez Downloader, placez le curseur dans la barre d'adresse, saisissez 822648 et validez sur Go. Une fois le téléchargement d'Atlas Pro ONTV v4.0.2 terminé, cliquez sur Installer puis Ouvrir.",
          "Entrez votre code PIN à 12 chiffres reçu après votre commande sur atlasprontv.net pour charger immédiatement vos chaînes et la VOD.",
        ],
      },
    ],
    faqs: [
      {
        question: "Pourquoi le menu Options pour développeurs n'apparaît-il pas sur mon Fire Stick ?",
        answer:
          "Sur Fire OS récent, Amazon masque ce menu par défaut. Allez dans Paramètres → Ma Fire TV → À propos et cliquez 7 fois de suite sur la première ligne pour le débloquer.",
      },
      {
        question: "Quel code choisir sur Fire Stick : 822648 ou 388685 ?",
        answer:
          "Le code 822648 installe l'application principale Atlas Pro ONTV v4.0.2. Le code 388685 installe la variante Atlas Pro Max v7.0.0.",
      },
      {
        question: "Faut-il supprimer le fichier APK après installation ?",
        answer:
          "Oui, Downloader propose de supprimer le fichier d'installation une fois l'application installée : acceptez pour préserver l'espace mémoire de votre Fire TV Stick.",
      },
    ],
  },
  {
    slug: "installer-atlas-pro-android-tv",
    category: "smart-tv-boitiers",
    h1: "Installer Atlas Pro sur Android TV et Google TV",
    title: "Installer Atlas Pro sur Android TV & Google TV — Tuto 2026",
    description:
      "Installez l'APK officielle Atlas Pro ONTV v4.0.2 (code 822648) sur votre téléviseur Android TV ou Google TV Sony, Philips ou Xiaomi.",
    heroImage: "/images/guides/installer-atlas-pro-android-tv.webp",
    heroAlt: "Installation Atlas Pro ONTV APK sur Android TV et Google TV code 822648",
    datePublished: "2026-01-19",
    dateModified: "2026-12-01",
    directAnswer:
      "Les téléviseurs Sony Bravia, Philips, Xiaomi TV et TCL équipés d'Android TV ou Google TV permettent d'installer directement l'APK Atlas Pro ONTV v4.0.2 sans boîtier externe. Il suffit de télécharger Downloader depuis le Google Play Store du téléviseur, d'autoriser les sources inconnues et d'entrer le code 822648.",
    keyTakeaways: [
      "Compatible nativement avec Sony, Philips, Xiaomi, Hisense et TCL sous Android TV / Google TV.",
      "Téléchargez Downloader directement depuis le Google Play Store du téléviseur.",
      "Utilisez le code officiel 822648 pour Atlas Pro ONTV v4.0.2.",
      "Activez les autorisations d'installation inconnue dans Paramètres → Sécurité et restrictions.",
    ],
    tableTitle: "Étapes de configuration selon votre version Android TV",
    tableHeaders: ["Interface TV", "Chemin autorisation APK", "Code Downloader recommandé"],
    tableRows: [
      ["Android TV 9 à 11", "Paramètres → Préférences → Sécurité et restrictions", APP_FACTS.ontv.downloaderCode],
      ["Google TV (Android 12+)", "Paramètres → Confidentialité → Sécurité → Applis inconnues", APP_FACTS.ontv.downloaderCode],
      ["Ancien Android TV (RAM limitée)", "Paramètres → Sécurité → Sources inconnues", APP_FACTS.nineX.downloaderCode],
    ],
    sections: [
      {
        heading: "Télécharger Downloader sur Google Play Store",
        paragraphs: [
          "Ouvrez le Google Play Store depuis votre téléviseur Android TV ou Google TV. Sur Google TV où l'onglet Play Store est parfois discret, utilisez la recherche vocale ou l'onglet Applications et tapez « Downloader by AFTVnews ».",
          "Avant de lancer l'installation de l'APK, autorisez Downloader dans Paramètres → Sécurité et restrictions → Sources inconnues.",
        ],
      },
      {
        heading: "Installer Atlas Pro ONTV v4.0.2 et saisir votre code",
        paragraphs: [
          "Dans Downloader, saisissez 822648 puis cliquez sur Go. Une fois l'APK téléchargée, suivez les invites à l'écran et cliquez sur Ouvrir. Renseignez votre code PIN à 12 chiffres pour démarrer.",
        ],
      },
    ],
    faqs: [
      {
        question: "Quelle différence entre Android TV et Samsung Tizen ?",
        answer:
          "Android TV et Google TV exécutent des applications Android (.apk) comme Atlas Pro ONTV 822648, contrairement à Samsung Tizen et LG webOS qui demandent un lecteur du store TV ou un boîtier HDMI.",
      },
      {
        question: "Mon téléviseur Google TV refuse d'afficher Downloader dans la barre de recherche ?",
        answer:
          "Utilisez l'assistant vocal en disant « Ouvrir Google Play Store » ou cherchez « Downloader AFTVnews » dans la section Applications.",
      },
      {
        question: "Puis-je connecter le même code sur deux TV Android en même temps ?",
        answer:
          "Une formule 1 écran limite à une connexion simultanée. Pour deux téléviseurs actifs au même moment, choisissez la formule 2 écrans (60 €/an).",
      },
    ],
  },
];
