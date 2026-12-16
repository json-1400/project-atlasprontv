import { APP_FACTS, DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import type { GuideArticle } from "./types";

export const SMART_TV_GUIDES_B: readonly GuideArticle[] = [
  {
    slug: "installer-atlas-pro-box-android",
    category: "smart-tv-boitiers",
    h1: "Installer Atlas Pro sur Box Android (Shield, Mi Box, Formuler)",
    title: "Installer Atlas Pro sur Box Android (Mi Box, Shield, Formuler)",
    description:
      "Procédure complète pour installer Atlas Pro ONTV ou Max sur votre box Android TV (Xiaomi, Nvidia Shield, Formuler) via Downloader.",
    heroImage: "/images/guides/installer-atlas-pro-box-android.webp",
    heroAlt: "Installation Atlas Pro sur Box Android Xiaomi Mi Box Nvidia Shield et Formuler",
    datePublished: "2026-01-20",
    dateModified: "2026-12-01",
    directAnswer:
      "Les box Android (Xiaomi Mi Box S, TV Box S 2e gén., Nvidia Shield TV, Chromecast avec Google TV, Formuler) offrent le meilleur environnement pour Atlas Pro ONTV v4.0.2. Installez Downloader depuis le Play Store, activez les sources inconnues, téléchargez l'APK via le code 822648 (ou 388685 pour Max) et connectez votre code à 12 chiffres.",
    keyTakeaways: [
      "Branchez de préférence la box en câble Ethernet RJ45 pour une stabilité maximale.",
      "Code 822648 recommandé sur Nvidia Shield et Xiaomi Box S.",
      "Sur Formuler, vous pouvez utiliser MyTVOnline (Xtream) ou l'APK ONTV (822648).",
      "Libérez régulièrement le cache si votre boîtier possède 8 Go de stockage interne.",
    ],
    tableTitle: "Réglage optimal par famille de Box Android",
    tableHeaders: ["Boîtier", "Application recommandée", "Connexion idéale"],
    tableRows: [
      ["Nvidia Shield TV / Pro", "Atlas Pro ONTV v4.0.2 (822648)", "Code PIN 12 chiffres + Ethernet Gigabit"],
      ["Xiaomi Mi Box S / Box 2nd Gen", "Atlas Pro ONTV (822648) ou Max (388685)", "Code PIN 12 chiffres + Wi-Fi 5 GHz"],
      ["Chromecast Google TV 4K", "Atlas Pro ONTV v4.0.2 (822648)", "Code PIN 12 chiffres"],
      ["Formuler Z10 / Z11", "Atlas Pro ONTV (822648) ou MyTVOnline", "PIN 12 chiffres (ONTV) / Xtream (MyTVOnline)"],
    ],
    sections: [
      {
        heading: "Installation rapide via Downloader",
        paragraphs: [
          "Installez Downloader depuis Google Play Store sur votre boîtier, puis autorisez l'application dans Paramètres → Sécurité et restrictions → Applis inconnues.",
          "Saisissez ensuite le code 822648 pour Atlas Pro ONTV v4.0.2 (ou 388685 pour Atlas Pro Max v7.0.0) et connectez-vous avec votre code d'activation.",
        ],
      },
      {
        heading: "Cas particulier des box Formuler (MyTVOnline 2 / 3)",
        paragraphs: [
          "Les boîtiers Formuler permettent soit d'installer l'APK officielle Atlas Pro ONTV via Downloader, soit d'utiliser leur lecteur natif MyTVOnline avec vos paramètres Xtream Codes API.",
        ],
      },
    ],
    faqs: [
      {
        question: "Puis-je utiliser un code PIN 12 chiffres dans MyTVOnline ou IPTV Smarters Pro ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
      {
        question: "Quelle box choisir si ma TV Samsung ou LG ne supporte pas les APK ?",
        answer:
          "Un Fire TV Stick 4K, un Chromecast Google TV ou une Xiaomi TV Box S 2e génération suffisent amplement et se branchent en quelques secondes sur HDMI.",
      },
      {
        question: "Comment prolonger l'abonnement de ma box sans créer de compte ?",
        answer: DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
      },
    ],
  },
  {
    slug: "installer-atlas-pro-tv-tcl",
    category: "smart-tv-boitiers",
    h1: "Comment Installer Atlas Pro sur une TV TCL",
    title: "Installer Atlas Pro sur TV TCL (Google TV ou Roku/Saphi)",
    description:
      "Selon le système de votre TV TCL (Google TV avec APK 822648 ou système fermé), suivez la méthode exacte d'installation Atlas Pro.",
    heroImage: "/images/guides/installer-atlas-pro-tv-tcl.webp",
    heroAlt: "Installation Atlas Pro sur téléviseur TCL Google TV ou Roku",
    datePublished: "2026-01-22",
    dateModified: "2026-12-01",
    directAnswer:
      "La procédure sur un téléviseur TCL dépend de son système d'exploitation. Les modèles TCL sous Android TV ou Google TV installent directement l'APK Atlas Pro ONTV v4.0.2 via Downloader (code 822648). En revanche, les modèles TCL sous Roku TV ou système propriétaire fermé nécessitent un boîtier HDMI externe comme un Fire TV Stick ou Google TV.",
    keyTakeaways: [
      "Identifiez d'abord votre système TCL : Android TV / Google TV vs Roku / système fermé.",
      "TCL Android/Google TV : installation APK directe par Downloader 822648.",
      "TCL Roku ou système fermé : branchez un stick HDMI (Fire TV Stick / Box Android).",
      "Pensez à activer l'option « Sources inconnues » dans Confidentialité sur Google TV.",
    ],
    tableTitle: "Identifier le système de votre téléviseur TCL",
    tableHeaders: ["Système TCL", "Play Store présent ?", "Solution Atlas Pro"],
    tableRows: [
      ["TCL Google TV / Android TV", "Oui", "Downloader + code 822648 (ONTV v4.0.2)"],
      ["TCL Roku TV", "Non (Roku Channel Store)", "Boîtier HDMI externe (Fire TV / Google TV)"],
      ["TCL Smart TV Linux / fermé", "Non", "Boîtier HDMI externe recommandé"],
    ],
    sections: [
      {
        heading: "Sur TCL Android TV et Google TV",
        paragraphs: [
          "Si votre écran d'accueil TCL affiche le logo Google TV ou Android TV, installez Downloader depuis le Play Store. Autorisez les sources inconnues dans Paramètres → Confidentialité → Sécurité et restrictions, puis saisissez 822648.",
        ],
      },
      {
        heading: "Sur TCL Roku TV ou modèle ancien",
        paragraphs: [
          "Les TV TCL fonctionnant sous Roku OS bloquent les applications IPTV tierces non référencées. L'ajout d'un Fire TV Stick sur port HDMI règle définitivement le blocage pour environ 30 à 45 €.",
        ],
      },
    ],
    faqs: [
      {
        question: "Comment savoir si ma TV TCL tourne sous Google TV ?",
        answer:
          "Appuyez sur le bouton Accueil de la télécommande : si vous voyez « Google TV » en haut à gauche et les icônes YouTube/Play Store, elle est compatible APK directe.",
      },
      {
        question: "Quel code Downloader saisir sur ma TCL Google TV ?",
        answer: `Utilisez le code officiel ${APP_FACTS.ontv.downloaderCode} pour Atlas Pro ONTV ${APP_FACTS.ontv.version} ou ${APP_FACTS.max.downloaderCode} pour Max.`,
      },
      {
        question: "Que faire si la TV TCL manque de mémoire vive ?",
        answer:
          "Videz le cache des applications inutilisées ou testez Atlas Pro 9X v9.8.0 (code Downloader 4858164), plus léger.",
      },
    ],
  },
  {
    slug: "installer-atlas-pro-freebox",
    category: "smart-tv-boitiers",
    h1: "Installer Atlas Pro sur Freebox (Pop, Mini 4K, Delta et Ultra)",
    title: "Installer Atlas Pro sur Freebox (Pop, Ultra, Delta, Mini 4K)",
    description:
      "Freebox Pop et Mini 4K tournent sous Android TV (APK 822648). Découvrez comment installer Atlas Pro selon votre modèle Freebox.",
    heroImage: "/images/guides/installer-atlas-pro-freebox.webp",
    heroAlt: "Installation Atlas Pro sur Player Freebox Pop et Mini 4K",
    datePublished: "2026-01-24",
    dateModified: "2026-12-01",
    directAnswer:
      "Seuls les boîtiers Freebox équipés d'Android TV — à savoir le Player Freebox Pop et la Freebox Mini 4K — permettent d'installer l'APK Atlas Pro ONTV v4.0.2 (Downloader 822648). Les Players Freebox Révolution et Devialet fonctionnent sous un système propriétaire fermé et requièrent un boîtier HDMI externe ou une Smart TV compatible.",
    keyTakeaways: [
      "Player Pop (inclus avec Pop, Delta ou Ultra) et Mini 4K : 100 % compatibles APK Android TV.",
      "Players Révolution et Devialet : système fermé, pas d'APK ni de store IPTV.",
      "Utilisez le code Downloader 822648 sur le Player Pop depuis le Play Store.",
      "En cas de blocage DNS Free, basculez le DNS de votre Player vers 1.1.1.1.",
    ],
    tableTitle: "Compatibilité des Players Freebox avec Atlas Pro",
    tableHeaders: ["Modèle Player Freebox", "Système", "Compatible APK directe ?", "Solution"],
    tableRows: [
      ["Player Pop (Pop / Delta / Ultra)", "Android TV", "Oui", "Downloader code 822648"],
      ["Freebox Mini 4K", "Android TV", "Oui", "Downloader code 822648 (ou 9X 4858164)"],
      ["Player Freebox Révolution", "Freebox OS fermé", "Non", "Fire TV Stick / Box Android sur autre port HDMI"],
      ["Player Devialet (Delta)", "Freebox OS fermé", "Non", "Fire TV Stick / Apple TV sur autre port HDMI"],
    ],
    sections: [
      {
        heading: "Installer sur Player Pop et Freebox Mini 4K",
        paragraphs: [
          "Depuis l'accueil Android TV de votre Player Freebox Pop, ouvrez le Google Play Store, installez Downloader by AFTVnews et activez l'installation depuis des sources inconnues dans les paramètres de sécurité Android.",
          "Saisissez le code 822648 pour installer Atlas Pro ONTV v4.0.2 puis renseignez votre code à 12 chiffres.",
        ],
      },
      {
        heading: "Que faire avec une Freebox Révolution ou Player Devialet ?",
        paragraphs: [
          "Ces deux players ne disposent pas du Google Play Store. Branchez simplement un Amazon Fire TV Stick ou une box Google TV sur un second port HDMI de votre téléviseur tout en conservant votre abonnement Free.",
        ],
      },
    ],
    faqs: [
      {
        question: "La Freebox Ultra avec Player Pop supporte-t-elle Atlas Pro ONTV ?",
        answer:
          "Oui, le Player TV Pop fourni avec l'offre Freebox Ultra tourne sous Android TV et accepte l'APK via Downloader 822648.",
      },
      {
        question: "Ma Freebox bloque-t-elle parfois la connexion au serveur ?",
        answer:
          "Si vous constatez un chargement infini sur réseau Free, modifiez les paramètres DNS du Player Pop vers Cloudflare 1.1.1.1 / 1.0.0.1.",
      },
      {
        question: "Dois-je choisir 1 ou 2 écrans si j'ai un Player Pop et un PC ?",
        answer:
          "Une formule 1 écran permet de regarder sur un appareil à la fois. Pour utiliser le Player Pop et le PC au même moment, prenez une formule 2 écrans (60 €/an).",
      },
    ],
  },
  {
    slug: "installer-atlas-pro-pc-windows",
    category: "smart-tv-boitiers",
    h1: "Comment Installer et Regarder Atlas Pro sur PC Windows",
    title: "Installer Atlas Pro sur PC Windows 10 & 11 — Guide 2026",
    description:
      "Utilisez Atlas Pro sur PC Windows avec le client v2.4.1 ou un lecteur Xtream Codes / M3U compatible sans émulateur lourd.",
    heroImage: "/images/guides/installer-atlas-pro-pc-windows.webp",
    heroAlt: "Regarder Atlas Pro ONTV sur PC Windows 10 et Windows 11",
    datePublished: "2026-01-25",
    dateModified: "2026-12-01",
    directAnswer:
      "Sur PC Windows 10 et Windows 11, vous pouvez utiliser le client Atlas Pro Windows v2.4.1 ou un lecteur natif compatible Xtream Codes API et playlists M3U. Cette approche évite les émulateurs Android lourds et garantit un décodage fluide en HD et 4K grâce à l'accélération matérielle de votre carte graphique.",
    keyTakeaways: [
      "Version Windows de référence : v2.4.1 pour Windows 10 et 11 (64 bits).",
      "Privilégiez la connexion Xtream Codes ou M3U sur les lecteurs PC tiers.",
      "Évitez les émulateurs Android (BlueStacks) qui surchargent inutilement le CPU.",
      "Les codes PIN 12 chiffres ne fonctionnent pas dans IPTV Smarters Pro PC.",
    ],
    tableTitle: "Méthodes de lecture sur Windows 10 / 11",
    tableHeaders: ["Méthode PC", "Identifiants", "Performance CPU", "Recommandation"],
    tableRows: [
      ["Atlas Pro Windows v2.4.1", "Xtream / Code selon édition", "Élevée (natif)", "Recommandé Windows 10/11"],
      ["Lecteur natif Xtream / VLC", "Hôte + User + Pass / M3U", "Élevée (léger)", "Très fiable en multi-tâche"],
      ["Émulateur Android + APK", "PIN 12 chiffres", "Faible (lourd)", "À éviter sauf besoin spécifique"],
    ],
    sections: [
      {
        heading: "Configurer vos identifiants Xtream sur PC",
        paragraphs: [
          "Lors de votre activation sur Atlas Pro ONTV Net, vous pouvez demander l'accès Xtream Codes / M3U en complément de votre code PIN 12 chiffres.",
          "Lancez votre client Windows v2.4.1 ou votre lecteur compatible, sélectionnez la connexion Xtream API et recopiez exactement l'URL serveur, l'identifiant et le mot de passe sans espace supplémentaire.",
        ],
      },
      {
        heading: "Optimiser l'image et la stabilité sur ordinateur",
        paragraphs: [
          "Si vous constatez des micro-saccades sur un flux 4K, activez le décodage matériel (DXVA2 / D3D11) dans les paramètres vidéo de votre lecteur et privilégiez un câble Ethernet ou le Wi-Fi 5 GHz.",
        ],
      },
    ],
    faqs: [
      {
        question: "Puis-je mettre mon code à 12 chiffres dans IPTV Smarters Pro sur Windows ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
      {
        question: "La formule 1 écran fonctionne-t-elle sur ma TV et mon PC Windows ?",
        answer:
          "Oui en alternance (un seul flux ouvert à la fois). Pour un visionnage simultané sur TV et ordinateur, choisissez une formule Multi-Écrans 12 mois (2 écrans à 60 €).",
      },
      {
        question: "Y a-t-il un code Downloader pour Windows ?",
        answer:
          "Non, Downloader est réservé à Android TV et Fire OS. Consultez notre fiche dédiée /applications/pc-windows pour les détails de la version v2.4.1.",
      },
    ],
  },
];
