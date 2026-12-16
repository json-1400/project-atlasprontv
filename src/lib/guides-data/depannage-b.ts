import { APP_FACTS, DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import type { GuideArticle } from "./types";

export const DEPANNAGE_GUIDES_B: readonly GuideArticle[] = [
  {
    slug: "chaines-manquantes-actualiser-playlist",
    category: "depannage",
    h1: "Chaînes ou VOD Manquantes : Actualiser Votre Playlist",
    title: "Chaînes Manquantes ou VOD Vide — Actualiser Atlas Pro",
    description:
      "Des chaînes ou films manquent dans votre bouquet Atlas Pro ? Forcer l'actualisation des contenus et vérifier le contrôle parental.",
    heroImage: "/images/guides/chaines-manquantes-actualiser-playlist.webp",
    heroAlt: "Actualiser playlist chaînes et catalogue VOD Atlas Pro ONTV",
    datePublished: "2026-02-01",
    dateModified: "2026-12-01",
    directAnswer:
      "Lorsque des chaînes ou des catégories VOD n'apparaissent plus, la cause vient généralement d'une playlist mise en cache localement, d'un filtre de contrôle parental activé ou d'une recherche filtrée restée active. Utilisez le bouton d'actualisation des contenus dans les paramètres de votre application, vérifiez les groupes masqués et redémarrez le lecteur.",
    keyTakeaways: [
      "Utilisez « Actualiser les chaînes et VOD » (ou Refresh Playlist) dans l'application.",
      "Vérifiez qu'aucun filtre de catégorie ou contrôle parental ne masque un groupe.",
      "Assurez-vous que l'heure système de la TV est réglée automatiquement pour l'EPG.",
      "Sur Smart TV via IBO Player, relancez le téléchargement de la playlist au démarrage.",
    ],
    tableTitle: "Actions pour restaurer les chaînes et le guide TV (EPG)",
    tableHeaders: ["Élément manquant", "Vérification", "Action corrective"],
    tableRows: [
      ["Nouvelles chaînes absentes", "Cache playlist ancien", "Cliquer sur Actualiser Live TV / VOD"],
      ["Catégorie entière disparue", "Contrôle parental / Groupes masqués", "Décocher les masques dans Paramètres"],
      ["Programme TV (EPG) vide", "Date et heure de la box / TV", "Activer Fuseau horaire automatique (Paris) + Actualiser EPG"],
    ],
    sections: [
      {
        heading: "Forcer le rechargement complet de la liste",
        paragraphs: [
          "Dans Atlas Pro ONTV v4.0.2 ou Atlas Pro Max v7.0.0, ouvrez le menu Paramètres puis sélectionnez « Mettre à jour les contenus » ou « Actualiser Live, Films et Séries ». Patientez jusqu'à la fin de la barre de progression sans quitter l'écran.",
        ],
      },
      {
        heading: "Vérifier l'heure système pour l'EPG et le Replay",
        paragraphs: [
          "Si le guide des programmes affiche un décalage d'une heure ou reste vide, contrôlez l'horloge système de votre téléviseur ou box Android (Fuseau Europe/Paris automatique) puis relancez l'actualisation EPG.",
        ],
      },
    ],
    faqs: [
      {
        question: "Pourquoi certaines chaînes portent-elles la mention « En maintenance » ou restent muettes ?",
        answer:
          "Les flux peuvent basculer entre plusieurs sources (FHD, HEVC, Backup). Testez les variantes disponibles dans le même dossier pays.",
      },
      {
        question: "Comment retrouver une catégorie masquée par erreur ?",
        answer:
          "Rendez-vous dans Paramètres → Contrôle parental / Gérer les groupes et réactivez l'ensemble des bouquets souhaités.",
      },
      {
        question: "Une mise à jour de l'APK change-t-elle mes chaînes ?",
        answer: `La mise à jour vers ONTV ${APP_FACTS.ontv.version} (${APP_FACTS.ontv.downloaderCode}) améliore la gestion de l'EPG et de la VOD sans modifier la structure de votre abonnement.`,
      },
    ],
  },
  {
    slug: "application-atlas-pro-plante-crash",
    category: "depannage",
    h1: "Réparer l'Application Atlas Pro qui Plante ou Redémarre",
    title: "Application Atlas Pro qui Plante ou Crash — Correctifs",
    description:
      "Votre application Atlas Pro se ferme toute seule sur TV ou Fire Stick ? Videz le cache, libérez du stockage et passez en v4.0.2.",
    heroImage: "/images/guides/application-atlas-pro-plante-crash.webp",
    heroAlt: "Corriger crash et fermeture soudaine application Atlas Pro ONTV",
    datePublished: "2026-02-02",
    dateModified: "2026-12-01",
    directAnswer:
      "Une application Atlas Pro qui se ferme brusquement ou revient sur l'écran d'accueil TV souffre le plus souvent d'un manque d'espace de stockage sur le boîtier, d'un cache corrompu ou d'une ancienne version APK incompatible avec une mise à jour Android récente. Libérez au moins 1 Go de stockage, videz le cache et installez ONTV v4.0.2.",
    keyTakeaways: [
      "Conservez au moins 1 Go d'espace libre sur Fire TV Stick ou box Android.",
      "Videz le cache de l'application dans Paramètres → Applications.",
      "Installez la version 2026 Atlas Pro ONTV v4.0.2 via Downloader 822648.",
      "Sur ancien boîtier à faible RAM, testez Atlas Pro 9X v9.8.0 (code 4858164).",
    ],
    tableTitle: "Solutions selon la fréquence des fermetures",
    tableHeaders: ["Moment du crash", "Cause probable", "Correctif"],
    tableRows: [
      ["Dès l'ouverture", "Version APK obsolète ou données corrompues", "Désinstaller puis réinstaller ONTV v4.0.2 (822648)"],
      ["Pendant le chargement VOD", "Stockage saturé (< 500 Mo libres)", "Supprimer applis inutiles et fichiers APK Downloader"],
      ["Après 15 min de zapping", "RAM saturée sur vieux boîtier", "Fermer les applis en arrière-plan ou tester 9X (4858164)"],
    ],
    sections: [
      {
        heading: "Nettoyer la mémoire et le stockage du téléviseur",
        paragraphs: [
          "Les Fire TV Stick et box Android d'entrée de gamme n'embarquent souvent que 8 Go de mémoire, dont 4 Go occupés par le système. Allez dans Paramètres → Applications → Gérer les applications installées, supprimez les apps inutilisées et videz le cache d'Atlas Pro.",
        ],
      },
      {
        heading: "Passer sur la dernière version 2026",
        paragraphs: [
          `Avant de réinstaller, notez bien votre code PIN à 12 chiffres ou vos accès Xtream. Supprimez ensuite l'ancien paquet puis téléchargez proprement ${APP_FACTS.ontv.name} ${APP_FACTS.ontv.version} (Downloader ${APP_FACTS.ontv.downloaderCode}).`,
        ],
      },
    ],
    faqs: [
      {
        question: "Quelle application est la plus légère sur une ancienne Android Box ?",
        answer: `Si ONTV ${APP_FACTS.ontv.version} reste lente sur un boîtier ancien (1 Go de RAM), testez ${APP_FACTS.nineX.name} ${APP_FACTS.nineX.version} via le code Downloader ${APP_FACTS.nineX.downloaderCode}.`,
      },
      {
        question: "Puis-je éviter les crashs sur Smart TV Samsung / LG ?",
        answer: DOMAIN_TRUTH_NOTES.samsungLgRule,
      },
      {
        question: "Où retrouver mon code si je désinstalle l'application ?",
        answer:
          "Votre code figure dans votre e-mail d'activation Atlas Pro ONTV Net ainsi que dans notre outil /suivi avec votre numéro de commande.",
      },
    ],
  },
  {
    slug: "retrouver-entrer-code-apres-mise-a-jour",
    category: "depannage",
    h1: "Retrouver et Entrer Votre Code Atlas Pro après Mise à Jour",
    title: "Retrouver et Ressaisir son Code Atlas Pro après Mise à Jour",
    description:
      "Suite à une mise à jour APK, votre code a disparu ? Retrouvez vos identifiants dans votre e-mail ou via /suivi et reconnectez-vous.",
    heroImage: "/images/guides/retrouver-entrer-code-apres-mise-a-jour.webp",
    heroAlt: "Retrouver et saisir votre code Atlas Pro après mise à jour",
    datePublished: "2026-02-04",
    dateModified: "2026-12-01",
    directAnswer:
      "Après une réinstallation ou une mise à jour majeure d'Atlas Pro ONTV, l'application peut vous demander de saisir à nouveau votre code d'activation. Vous pouvez retrouver vos identifiants dans votre e-mail d'activation reçu lors de votre commande, consulter le statut sur /suivi ou contacter le support avec votre adresse e-mail d'achat.",
    keyTakeaways: [
      "Conservez précieusement l'e-mail d'activation envoyé après votre règlement.",
      "Utilisez la page /suivi avec votre numéro de commande et votre e-mail.",
      "Vérifiez que vous saisissez le code PIN dans ONTV/Max, jamais dans Smarters Pro.",
      "Pour prolonger un code arrivé à échéance, aucun compte client n'est nécessaire.",
    ],
    tableTitle: "Où retrouver vos accès selon votre situation",
    tableHeaders: ["Source disponible", "Où regarder", "Action"],
    tableRows: [
      ["E-mail de livraison", "Boîte de réception / archive (« Activation Atlas Pro »)", "Recopier le code PIN 12 chiffres ou Xtream"],
      ["Numéro de commande connu", "Page /suivi sur atlasprontv.net", "Consulter l'état et la date de validité"],
      ["E-mail introuvable", "Page /support", "Ouvrir un ticket avec l'e-mail utilisé lors du paiement"],
    ],
    sections: [
      {
        heading: "Ressaisir proprement votre code dans la nouvelle version",
        paragraphs: [
          "Une fois Atlas Pro ONTV v4.0.2 ouverte, choisissez l'onglet Code PIN / Activation si vous utilisez un code à 12 chiffres. Saisissez les 12 chiffres sans tiret ni espace, puis patientez 10 à 20 secondes le temps du chargement initial.",
        ],
      },
      {
        heading: "Rappel important si vous utilisez un autre lecteur",
        paragraphs: [
          DOMAIN_TRUTH_NOTES.smartersPinRule,
          "Si vous venez de changer d'appareil vers Samsung Tizen, LG webOS ou iPhone, demandez vos accès Xtream Codes API auprès de notre assistance.",
        ],
      },
    ],
    faqs: [
      {
        question: "Mon code fonctionne-t-il encore après avoir mis à jour vers la v4.0.2 ?",
        answer:
          "Oui, la mise à jour logicielle ne consomme ni ne réinitialise la durée restante de votre abonnement.",
      },
      {
        question: "Puis-je récupérer mon code sans connaître mon mot de passe d'espace client ?",
        answer:
          "Oui, notre boutique ne crée pas d'espace client contraignant : vos commandes sont retrouvées via votre numéro de commande et votre e-mail.",
      },
      {
        question: "Que faire si mon code était en réalité expiré ?",
        answer: DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
      },
    ],
  },
];
