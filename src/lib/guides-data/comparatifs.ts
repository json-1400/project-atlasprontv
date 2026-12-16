import { APP_FACTS, DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import type { GuideArticle } from "./types";

export const COMPARATIFS_GUIDES: readonly GuideArticle[] = [
  {
    slug: "atlas-pro-ontv-vs-atlas-pro-max",
    category: "comparatifs",
    h1: "Atlas Pro ONTV vs Atlas Pro Max : Lequel Choisir ?",
    title: "Atlas Pro ONTV vs Atlas Pro Max — Comparatif Technique 2026",
    description:
      "Comparaison factuelle entre Atlas Pro ONTV v4.0.2 (Downloader 822648) et Atlas Pro Max v7.0.0 (388685) : interface, lecteurs et usage.",
    heroImage: "/images/guides/atlas-pro-ontv-vs-atlas-pro-max.webp",
    heroAlt: "Comparatif technique Atlas Pro ONTV v4.0.2 vs Atlas Pro Max v7.0.0",
    datePublished: "2026-02-09",
    dateModified: "2026-12-01",
    directAnswer:
      "Atlas Pro ONTV v4.0.2 (code Downloader 822648) et Atlas Pro Max v7.0.0 (code Downloader 388685, miroir 999217) sont deux applications Android destinées aux téléviseurs et boîtiers TV. ONTV v4.0.2 est la version de référence recommandée en 2026 sur Fire TV Stick et Android TV ; Max v7.0.0 constitue une alternative appréciée pour son ergonomie télécommande.",
    keyTakeaways: [
      `ONTV ${APP_FACTS.ontv.version} utilise le code Downloader ${APP_FACTS.ontv.downloaderCode}.`,
      `Max ${APP_FACTS.max.version} utilise le code Downloader ${APP_FACTS.max.downloaderCode} (miroir ${APP_FACTS.max.mirrorDownloaderCode}).`,
      "Les deux acceptent un code PIN 12 chiffres et les identifiants Xtream Codes.",
      "Aucune des deux APK ne s'installe directement sur Samsung Tizen, LG webOS ou iOS.",
    ],
    tableTitle: "Comparatif factuel ONTV v4.0.2 vs Max v7.0.0",
    tableHeaders: ["Critère", "Atlas Pro ONTV", "Atlas Pro Max"],
    tableRows: [
      ["Version 2026", APP_FACTS.ontv.version, APP_FACTS.max.version],
      ["Code Downloader", APP_FACTS.ontv.downloaderCode, `${APP_FACTS.max.downloaderCode} (Miroir ${APP_FACTS.max.mirrorDownloaderCode})`],
      ["Support Android TV / Fire TV", "Oui (référence)", "Oui (alternatif)"],
      ["Connexion PIN 12 chiffres", "Oui", "Oui"],
      ["Samsung Tizen / LG webOS", "Non (passer par IBO ou HDMI)", "Non (passer par IBO ou HDMI)"],
    ],
    sections: [
      {
        heading: "Quand privilégier Atlas Pro ONTV v4.0.2 (822648) ?",
        paragraphs: [
          "Pour une première installation sur Amazon Fire TV Stick, Google TV, Xiaomi Box ou Nvidia Shield, ONTV v4.0.2 offre le meilleur équilibre entre simplicité, stabilité des flux et suivi des mises à jour 2026.",
        ],
      },
      {
        heading: "Quand passer sur Atlas Pro Max (388685) ou 9X (4858164) ?",
        paragraphs: [
          "Si votre boîtier Android affiche des ralentissements dans l'interface ou si vous souhaitez tester une présentation différente des menus VOD et EPG, vous pouvez essayer Atlas Pro Max v7.0.0 ou Atlas Pro 9X v9.8.0.",
        ],
      },
    ],
    faqs: [
      {
        question: "Mon abonnement change-t-il selon que j'installe ONTV ou Max ?",
        answer:
          "Votre commande sur atlasprontv.net est livrée pour le service choisi. Demandez au support si votre activation est liée à l'édition ONTV ou Max avant de changer d'application.",
      },
      {
        question: "Puis-je installer ONTV ou Max sur IPTV Smarters Pro ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
      {
        question: "Comment choisir sur une Smart TV Samsung ou LG ?",
        answer: DOMAIN_TRUTH_NOTES.samsungLgRule,
      },
    ],
  },
  {
    slug: "meilleur-abonnement-iptv-france-2026-avis",
    category: "comparatifs",
    h1: "Comment Choisir un Abonnement IPTV en France en 2026",
    title: "Critères d'un Bon Abonnement IPTV en France en 2026",
    description:
      "Comment évaluer objectivement un abonnement IPTV en France en 2026 : compatibilité matérielle, support francophone et transparence.",
    heroImage: "/images/guides/meilleur-abonnement-iptv-france-2026-avis.webp",
    heroAlt: "Critères objectifs pour choisir un abonnement IPTV en France en 2026",
    datePublished: "2026-02-11",
    dateModified: "2026-12-01",
    directAnswer:
      "Choisir un service IPTV fiable en France en 2026 repose sur quatre critères vérifiables : la transparence tarifaire sans reconduction tacite, la compatibilité réelle avec votre équipement (APK Android vs lecteur store Samsung/LG), la présence d'un support client réactif en français et la possibilité d'utiliser des identifiants standards (Xtream/M3U) en plus du code PIN.",
    keyTakeaways: [
      "Méfiez-vous des promesses marketing irréalistes et des abonnements à vie.",
      "Vérifiez la compatibilité exacte avec votre téléviseur avant tout achat.",
      "Privilégiez un paiement transparent sans prélèvement automatique caché.",
      "Choisissez le nombre d'écrans simultanés réellement nécessaires à votre foyer.",
    ],
    tableTitle: "Grille d'évaluation transparente d'une offre en 2026",
    tableHeaders: ["Critère", "Ce qu'il faut vérifier", "Approche Atlas Pro ONTV Net"],
    tableRows: [
      ["Tarification", "Prix TTC clair selon durée et écrans", "20 € (3M), 30 € (6M), 40 € (12M), 60–100 € Multi-Écrans"],
      ["Paiement", "Absence de renouvellement automatique caché", "Lien de paiement manuel e-mail & WhatsApp, zéro débit immédiat"],
      ["Support & Guides", "Documentation claire par appareil", "20 guides dédiés + support tickets & WhatsApp en français"],
      ["Renouvellement", "Simplicité pour prolonger", "Prolongation directe sans compte client sur /abonnements/prolongation"],
    ],
    sections: [
      {
        heading: "Adapter la durée et le nombre d'écrans à votre usage",
        paragraphs: [
          "Si vous souhaitez tester la compatibilité avec votre connexion internet, la formule 3 mois (20 €) constitue un point d'entrée raisonnable. Pour un usage annuel régulier sur un téléviseur, l'offre 12 mois à 40 € revient à 3,33 €/mois.",
          "Dès que deux personnes souhaitent regarder des programmes différents en même temps, orientez-vous directement vers la gamme Multi-Écrans 12 mois (2, 3 ou 4 écrans).",
        ],
      },
      {
        heading: "Vérifier le matériel TV avant de commander",
        paragraphs: [
          DOMAIN_TRUTH_NOTES.samsungLgRule,
          "Pensez également à consulter les avis vérifiés sur notre fiche Trustpilot publique avant de finaliser votre choix.",
        ],
      },
    ],
    faqs: [
      {
        question: "Existe-t-il un abonnement qui ne coupe jamais, même avec un mauvais Wi-Fi ?",
        answer:
          "Non, aucune solution IPTV ne peut compenser une connexion internet instable à domicile. Un débit minimal de 15 à 30 Mbps et, si possible, un câble Ethernet ou le DNS 1.1.1.1 restent indispensables.",
      },
      {
        question: "Pourquoi les offres Multi-Écrans ne sont-elles proposées qu'en 12 mois ?",
        answer:
          "Les formules 2, 3 et 4 connexions simultanées (60 €, 80 € et 100 €) sont structurées exclusivement sur 12 mois afin d'offrir le meilleur coût annuel par écran.",
      },
      {
        question: "Puis-je renouveler facilement sans retenir de mot de passe client ?",
        answer: DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
      },
    ],
  },
  {
    slug: "alternatives-tv-non-compatible-apk",
    category: "comparatifs",
    h1: "Alternatives pour Regarder Atlas Pro sur une TV Sans APK",
    title: "TV Non Compatible APK (Samsung/LG) — Meilleures Alternatives",
    description:
      "Votre TV bloque les fichiers APK ? Comparez les lecteurs Smart TV (IBO/HOT) et les boîtiers HDMI externes dès 30–50 €.",
    heroImage: "/images/guides/alternatives-tv-non-compatible-apk.webp",
    heroAlt: "Alternatives boîtiers HDMI et lecteurs Smart TV pour TV sans APK",
    datePublished: "2026-02-14",
    dateModified: "2026-12-01",
    directAnswer:
      "Si votre téléviseur (Samsung Tizen, LG webOS, Hisense VIDAA, Panasonic ou ancien téléviseur) ne permet pas d'installer de fichiers APK Android, deux voies fiables existent : passer par un lecteur présent sur le store de la TV (IBO Player, HOT Player ou Smart IPTV) ou ajouter un boîtier HDMI externe comme un Amazon Fire TV Stick ou une box Google TV.",
    keyTakeaways: [
      "Option 1 (0 € matériel) : installer IBO Player, HOT Player ou Smart IPTV sur le store TV.",
      "Option 2 (30–60 €) : brancher un Fire TV Stick, Chromecast Google TV ou Xiaomi Box S.",
      "Un boîtier HDMI débloque l'APK officielle Atlas Pro ONTV v4.0.2 (822648).",
      "Vous pouvez réutiliser le boîtier HDMI sur n'importe quel autre téléviseur en déplacement.",
    ],
    tableTitle: "Lecteur Store TV vs Boîtier HDMI externe",
    tableHeaders: ["Critère", "Lecteur Store TV (IBO / HOT)", "Boîtier HDMI (Fire TV / Google TV)"],
    tableRows: [
      ["Coût matériel", "0 € (téléviseur existant)", "Env. 35 € à 60 € une seule fois"],
      ["Application utilisable", "IBO Player / HOT Player / Smart IPTV", "Atlas Pro ONTV v4.0.2 (APK 822648)"],
      ["Connexion", "Xtream Codes / M3U + adresse MAC", "Code PIN 12 chiffres direct"],
      ["Fluidité sur vieilles TV", "Dépend du processeur de la TV", "Élevée et indépendante de la TV"],
    ],
    sections: [
      {
        heading: "Quand choisir le lecteur du store Smart TV ?",
        paragraphs: [
          "Si votre téléviseur Samsung Tizen ou LG webOS a moins de 4 ans et que vous souhaitez garder une seule télécommande sans brancher de périphérique supplémentaire, l'installation d'IBO Player ou HOT Player depuis la boutique officielle du téléviseur fonctionne très bien avec nos accès Xtream/M3U.",
        ],
      },
      {
        heading: "Quand préférer un stick ou une box HDMI externe ?",
        paragraphs: [
          "Pour les téléviseurs Hisense VIDAA, Panasonic, Philips Saphi, TCL Roku ou les anciennes TV Samsung/LG devenues lentes, un Fire TV Stick ou une box Android TV transforme instantanément votre écran en Smart TV complète compatible avec Atlas Pro ONTV v4.0.2.",
        ],
      },
    ],
    faqs: [
      {
        question: "Puis-je brancher un Fire TV Stick sur une vieille TV Samsung ou LG ?",
        answer:
          "Oui, il suffit que le téléviseur dispose d'un port HDMI libre. Peu importe l'âge ou le système d'origine de l'écran.",
      },
      {
        question: "Est-ce que je peux utiliser IPTV Smarters Pro avec mon code 12 chiffres sur ces TV ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
      {
        question: "Quel guide suivre selon ma marque de téléviseur ?",
        answer:
          "Consultez nos tutoriels dédiés Samsung Tizen, LG webOS, TV TCL et Fire TV Stick dans la catégorie Smart TV & Boîtiers.",
      },
    ],
  },
];
