import { DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import type { GuideArticle } from "./types";

export const QUALITE_GUIDES: readonly GuideArticle[] = [
  {
    slug: "eviter-buffering-coupures-dns-1-1-1-1",
    category: "qualite-4k-chaines",
    h1: "Limiter les Coupures et le Buffering avec le DNS 1.1.1.1",
    title: "Réduire le Buffering et les Coupures avec DNS 1.1.1.1",
    description:
      "Optimisez la fluidité de vos flux HD/4K le soir : passez en Ethernet, configurez DNS Cloudflare 1.1.1.1 et ajustez le tampon.",
    heroImage: "/images/guides/eviter-buffering-coupures-dns-1-1-1-1.webp",
    heroAlt: "Optimiser la fluidité IPTV et éviter le buffering avec DNS 1.1.1.1",
    datePublished: "2026-02-05",
    dateModified: "2026-12-01",
    directAnswer:
      "Pour limiter les mises en mémoire tampon (buffering) durant les pics d'audience du soir, privilégiez trois optimisations réseau concrètes : relier votre TV ou box en câble Ethernet RJ45 (ou Wi-Fi 5 GHz proche), configurer les DNS manuels Cloudflare 1.1.1.1 / 1.0.0.1 et augmenter la taille du tampon dans les paramètres du lecteur.",
    keyTakeaways: [
      "Un câble Ethernet élimine 80 % des micro-pertes de paquets liées au Wi-Fi 2,4 GHz.",
      "Définissez DNS 1 sur 1.1.1.1 et DNS 2 sur 1.0.0.1 pour accélérer la résolution.",
      "Vérifiez que votre débit réel sur la TV dépasse 15 Mbps en HD et 30 Mbps en 4K.",
      "Évitez les téléchargements lourds ou consoles en ligne sur la même ligne pendant un direct.",
    ],
    tableTitle: "Débits recommandés et leviers d'optimisation réseau",
    tableHeaders: ["Qualité de flux", "Débit stable minimal", "Optimisation prioritaire"],
    tableRows: [
      ["HD 720p / FHD 1080p", "15 à 20 Mbps", "Wi-Fi 5 GHz ou Ethernet + DNS 1.1.1.1"],
      ["Full HD 50 fps (Sport)", "25 Mbps stables", "Câble Ethernet RJ45 + Tampon moyen/grand"],
      ["4K UHD / HEVC", "35 Mbps+ stables", "Ethernet Gigabit + Décodeur matériel récent"],
    ],
    sections: [
      {
        heading: "1. Configurer les DNS 1.1.1.1 / 1.0.0.1 sur TV ou Box",
        paragraphs: [
          "Par défaut, la box de votre fournisseur internet utilise ses propres serveurs DNS qui peuvent être ralentis en soirée. Dans les paramètres réseau de votre Android TV, Fire TV Stick, Apple TV ou box, passez le réglage IP en statique (ou DHCP manuel) et saisissez 1.1.1.1 en DNS principal puis 1.0.0.1 en DNS secondaire.",
        ],
      },
      {
        heading: "2. Réglage du tampon et choix du flux adapté",
        paragraphs: [
          "Si une chaîne 4K rencontre des pauses répétées alors que votre connexion est limitée ou éloignée du routeur, sélectionnez la déclinaison FHD ou HD de cette même chaîne. Aucun service ne peut compenser une coupure Wi-Fi locale : privilégiez toujours une liaison filaire lorsque c'est possible.",
        ],
      },
    ],
    faqs: [
      {
        question: "Un VPN est-il obligatoire avec Atlas Pro ONTV en France ?",
        answer:
          "Dans la majorité des cas en France, le passage au DNS 1.1.1.1 et une connexion stable suffisent. Un VPN peut toutefois aider ponctuellement si votre opérateur applique une limitation de bande passante sur certains routages en soirée.",
      },
      {
        question: "Changer le DNS vers 1.1.1.1 présente-t-il un risque pour ma box ?",
        answer:
          "Non, 1.1.1.1 est le résolveur DNS public gratuit de Cloudflare. Vous pouvez revenir en mode automatique à tout moment.",
      },
      {
        question: "Pourquoi ça coupe quand deux écrans regardent en même temps ?",
        answer:
          "Si vous avez une formule 1 écran, un seul flux simultané est autorisé : la deuxième connexion coupe la première. Passez sur une offre Multi-Écrans 12 mois pour 2 à 4 appareils simultanés.",
      },
    ],
  },
  {
    slug: "liste-bouquets-chaines-vod-atlas-pro",
    category: "qualite-4k-chaines",
    h1: "Organisation des Bouquets TV et du Catalogue VOD Atlas Pro",
    title: "Bouquets TV, Sport & Catalogue VOD Atlas Pro — Aperçu 2026",
    description:
      "Découvrez l'organisation des bouquets France, cinéma, sport, documentaires, jeunesse, replay EPG et VOD d'Atlas Pro ONTV.",
    heroImage: "/images/guides/liste-bouquets-chaines-vod-atlas-pro.webp",
    heroAlt: "Organisation des bouquets TV, sport, replay et catalogue VOD Atlas Pro",
    datePublished: "2026-02-07",
    dateModified: "2026-12-01",
    directAnswer:
      "Atlas Pro ONTV structure ses contenus en dossiers thématiques clairs pour simplifier la navigation à la télécommande : bouquets France généralistes et TNT, sport en direct, cinéma, documentaires, jeunesse, chaînes internationales ainsi que deux sections dédiées à la VOD (films et séries avec pistes audio et sous-titres).",
    keyTakeaways: [
      "Classement logique par pays et par thématique (FR Général, Sport, Cinéma, Jeunesse).",
      "Guide des programmes (EPG) intégré pour visualiser la grille horaire en direct.",
      "Section Films (VOD) et Séries classées par genre, année et langue.",
      "Possibilité de masquer les groupes inutiles et d'ajouter vos chaînes favorites.",
    ],
    tableTitle: "Structure des sections disponibles dans l'interface",
    tableHeaders: ["Section", "Contenu principal", "Fonctionnalités utiles"],
    tableRows: [
      ["Live TV — France & Francophonie", "TNT, info, divertissement, chaînes régionales & BE/CH", "Favoris, EPG, contrôle parental"],
      ["Live TV — Sport & Événements", "Flux dédiés HD/FHD/HEVC multi-sources", "Sources de secours multiples"],
      ["Films & Séries (VOD)", "Catalogue classé par genres et nouveautés", "Reprise de lecture, choix audio/sous-titres"],
    ],
    sections: [
      {
        heading: "Optimiser l'affichage avec les favoris et groupes masqués",
        paragraphs: [
          "Pour gagner du temps au quotidien, ouvrez les paramètres de votre lecteur Atlas Pro ONTV v4.0.2 et masquez les dossiers de pays dont vous n'avez pas l'utilité. Ajoutez ensuite vos 15 à 20 chaînes préférées dans l'onglet Favoris.",
        ],
      },
      {
        heading: "Compatibilité des sections sur Smart TV et mobiles",
        paragraphs: [
          "L'accès aux catégories Live TV, Films et Séries reste identique que vous passiez par Atlas Pro ONTV (822648), Atlas Pro Max (388685) ou via IBO Player sur Smart TV Samsung / LG. " +
            DOMAIN_TRUTH_NOTES.samsungLgRule,
        ],
      },
    ],
    faqs: [
      {
        question: "Puis-je protéger certaines catégories par code PIN parental ?",
        answer:
          "Oui, dans les paramètres d'Atlas Pro ONTV, vous pouvez définir un code de contrôle parental pour verrouiller les catégories de votre choix.",
      },
      {
        question: "Les films et séries sont-ils disponibles en version française ?",
        answer:
          "Les sections VOD francophones regroupent des contenus en VF ainsi que des versions originales sous-titrées en français selon les titres.",
      },
      {
        question: "Comment mettre à jour la liste si de nouveaux ajouts sortent ?",
        answer:
          "Utilisez l'option d'actualisation de playlist dans les paramètres de l'application (voir notre guide Chaînes manquantes / actualiser).",
      },
    ],
  },
];
