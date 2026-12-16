import { APP_FACTS, DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import type { GuideArticle } from "./types";

export const DEPANNAGE_GUIDES_A: readonly GuideArticle[] = [
  {
    slug: "connexion-serveur-impossible-atlas-pro",
    category: "depannage",
    h1: "Corriger « Connexion au Serveur Impossible » sur Atlas Pro",
    title: "Connexion au Serveur Impossible Atlas Pro — 6 Solutions",
    description:
      "Erreur « Connexion au serveur impossible » sur Atlas Pro ? Vérifiez DNS 1.1.1.1, version v4.0.2, cache et blocage FAI en 5 minutes.",
    heroImage: "/images/guides/connexion-serveur-impossible-atlas-pro.webp",
    heroAlt: "Dépannage erreur connexion au serveur impossible Atlas Pro ONTV",
    datePublished: "2026-01-26",
    dateModified: "2026-12-01",
    directAnswer:
      "Le message « Connexion au serveur impossible » signale presque toujours un blocage réseau local, un DNS opérateur filtrant, une application obsolète ou une coupure Wi-Fi temporaire. Passez votre téléviseur ou box sur les DNS Cloudflare 1.1.1.1, vérifiez que vous utilisez Atlas Pro ONTV v4.0.2 (Downloader 822648), videz le cache et redémarrez votre box internet.",
    keyTakeaways: [
      "Redémarrez électriquement votre box internet et votre boîtier TV pendant 60 secondes.",
      "Configurez le DNS manuel 1.1.1.1 / 1.0.0.1 pour contourner les résolutions FAI lentes.",
      "Mettez à jour vers Atlas Pro ONTV v4.0.2 (822648) si votre APK est ancienne.",
      "Testez en partage de connexion 4G/5G pour isoler un éventuel blocage du routeur.",
    ],
    tableTitle: "Diagnostic rapide — Connexion au serveur impossible",
    tableHeaders: ["Symptôme observé", "Cause probable", "Action immédiate"],
    tableRows: [
      ["Fonctionne en 4G, pas en Wi-Fi box", "Filtrage DNS ou pare-feu FAI", "Passer le DNS appareil sur 1.1.1.1"],
      ["Erreur immédiate au lancement", "APK obsolète ou cache corrompu", "Installer ONTV v4.0.2 (822648) + vider cache"],
      ["Aucune app ne charge sur la TV", "Perte IP / Wi-Fi instable", "Redémarrer box + câble Ethernet"],
    ],
    sections: [
      {
        heading: "1. Tester via partage de connexion mobile 4G/5G",
        paragraphs: [
          "Activez le partage de connexion sur votre smartphone et connectez-y votre TV ou Fire TV Stick pendant deux minutes. Si Atlas Pro se connecte immédiatement en 4G/5G, votre code fonctionne parfaitement : le blocage provient uniquement de votre box internet ou de ses DNS.",
        ],
      },
      {
        heading: "2. Configurer le DNS 1.1.1.1 et mettre l'APK à jour",
        paragraphs: [
          `Dans les paramètres réseau de votre Android TV ou Fire Stick, passez les paramètres IP en statique (ou modifiez le DNS du routeur) avec DNS 1 : 1.1.1.1 et DNS 2 : 1.0.0.1. Assurez-vous également d'avoir la version ${APP_FACTS.ontv.version} via Downloader ${APP_FACTS.ontv.downloaderCode}.`,
        ],
      },
    ],
    faqs: [
      {
        question: "Mon abonnement est-il expiré si je vois « Connexion au serveur impossible » ?",
        answer:
          "Pas forcément. Un code expiré affiche généralement un message d'expiration ou d'erreur d'authentification, alors que « Connexion au serveur impossible » indique un problème entre l'application et le réseau.",
      },
      {
        question: "Dois-je désinstaller l'ancienne version avant d'installer la v4.0.2 ?",
        answer:
          "Oui, en cas d'erreur persistante, notez votre code actif, désinstallez l'ancienne APK puis réinstallez proprement via le code Downloader 822648.",
      },
      {
        question: "Le support peut-il vérifier l'état de mon serveur ?",
        answer:
          "Oui, vous pouvez consulter /suivi ou ouvrir un ticket sur /support en précisant votre numéro de commande et votre opérateur internet.",
      },
    ],
  },
  {
    slug: "code-invalide-details-non-valides-dns",
    category: "depannage",
    h1: "Résoudre « Code Invalide » ou « Détails Non Valides »",
    title: "Code Invalide / « Détails Non Valides » Atlas Pro — Diagnostic",
    description:
      "Pourquoi Atlas Pro affiche « Code invalide » ou « Détails non valides » ? Rappel PIN 12 chiffres vs Smarters Pro, casse et DNS.",
    heroImage: "/images/guides/code-invalide-details-non-valides-dns.webp",
    heroAlt: "Résoudre erreur code invalide et détails non valides Atlas Pro",
    datePublished: "2026-01-27",
    dateModified: "2026-12-01",
    directAnswer:
      "L'erreur « Code invalide » ou « Détails non valides » provient le plus souvent d'une confusion d'application : un code PIN à 12 chiffres ne fonctionne pas dans IPTV Smarters Pro qui attend des identifiants Xtream Codes. Elle peut aussi venir d'un espace involontaire à la fin d'un champ, d'une confusion entre 0 et O, ou d'un abonnement arrivé à expiration.",
    keyTakeaways: [
      "Un code PIN à 12 chiffres ne fonctionne PAS dans IPTV Smarters Pro.",
      "Smarters Pro, IBO Player et iOS exigent uniquement Xtream Codes ou lien M3U.",
      "Vérifiez l'absence d'espace avant/après les champs copiés-collés.",
      "Contrôlez la date d'échéance de votre commande sur /suivi.",
    ],
    tableTitle: "Correspondance exacte entre type d'accès et application",
    tableHeaders: ["Votre type d'accès", "Applications compatibles", "Applications incompatibles"],
    tableRows: [
      ["Code PIN 12 chiffres", "Atlas Pro ONTV (822648), Max (388685), 9X (4858164)", "IPTV Smarters Pro, IBO Player, iOS"],
      ["Xtream Codes (Host + User + Pass)", "IPTV Smarters Pro, IBO Player, Windows, iOS, ONTV", "—"],
      ["Lien M3U", "IBO Player, Smart IPTV, VLC, Lecteurs iOS/PC", "Champs PIN uniquement"],
    ],
    sections: [
      {
        heading: "Vérifier que vous utilisez la bonne méthode de connexion",
        paragraphs: [
          DOMAIN_TRUTH_NOTES.smartersPinRule,
          "Si vous êtes sur Samsung Tizen, LG webOS ou iPhone, demandez vos paramètres Xtream Codes complets lors de la commande ou au support.",
        ],
      },
      {
        heading: "Contrôler la saisie et les caractères ambigus",
        paragraphs: [
          "Lorsque vous saisissez manuellement des identifiants Xtream avec une télécommande TV, vérifiez les caractères 0 (zéro) vs O (lettre), I (i majuscule) vs l (L minuscule), ainsi que le préfixe http:// de l'URL serveur.",
        ],
      },
    ],
    faqs: [
      {
        question: "Pourquoi mon code à 12 chiffres dit « Détails non valides » dans IPTV Smarters ?",
        answer: DOMAIN_TRUTH_NOTES.smartersPinRule,
      },
      {
        question: "Puis-je recevoir mes accès Xtream Codes si j'ai déjà un code actif ?",
        answer:
          "Contactez notre support sur /support avec votre numéro de commande et votre adresse e-mail afin de vérifier les identifiants associés à votre dossier.",
      },
      {
        question: "Un blocage DNS peut-il provoquer « Détails non valides » ?",
        answer:
          "Oui, si l'application ne parvient pas à joindre l'hôte d'authentification à cause d'un filtre DNS opérateur, passez en DNS 1.1.1.1 et retentez.",
      },
    ],
  },
  {
    slug: "code-atlas-pro-expire-renouveler",
    category: "depannage",
    h1: "Code Atlas Pro Expiré : Diagnostic et Prolongation Rapide",
    title: "Code Atlas Pro Expiré — Comment Vérifier et Renouveler",
    description:
      "Votre code Atlas Pro affiche expiré ? Vérifiez la date d'échéance et prolongez sans compte client en quelques clics.",
    heroImage: "/images/guides/code-atlas-pro-expire-renouveler.webp",
    heroAlt: "Vérifier et prolonger un code Atlas Pro expiré sans compte client",
    datePublished: "2026-01-28",
    dateModified: "2026-12-01",
    directAnswer:
      "Lorsqu'un message indique que votre code Atlas Pro est expiré, votre période de 3, 6 ou 12 mois est arrivée à son terme sans renouvellement automatique. Aucun espace client ni connexion par mot de passe n'est requis pour prolonger : il suffit de passer commande sur /abonnements/prolongation pour recevoir votre nouvel accès.",
    keyTakeaways: [
      "Aucun prélèvement automatique : un code expiré s'arrête proprement à l'échéance.",
      "La prolongation se fait sans connexion à un espace client sur /abonnements/prolongation.",
      "Vérifiez la date d'expiration de votre dernière commande sur /suivi.",
      "Profitez de la prolongation pour passer en 12 mois (40 €) ou en Multi-Écrans.",
    ],
    tableTitle: "Options disponibles lors de l'expiration",
    tableHeaders: ["Besoin", "Formule conseillée", "Tarif TTC"],
    tableRows: [
      ["Prolongation économique 1 TV", "12 Mois — 1 Écran", "40 €"],
      ["Prolongation courte 1 TV", "6 Mois — 1 Écran", "30 €"],
      ["Passer à 2 TV en simultané", "Multi-Écrans 2 Écrans (12 Mois)", "60 €"],
    ],
    sections: [
      {
        heading: "Vérifier l'échéance avant de recommander",
        paragraphs: [
          "Utilisez l'outil en ligne /suivi avec votre numéro de commande et votre e-mail pour consulter la date de fin d'activation enregistrée. Vous pouvez aussi regarder la date affichée dans les paramètres de votre application Atlas Pro ONTV.",
        ],
      },
      {
        heading: "Prolonger directement sans compte client",
        paragraphs: [
          DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
          "Sélectionnez simplement votre durée sur la page Prolongation, saisissez vos coordonnées et recevez votre lien de paiement sécurisé par e-mail et WhatsApp.",
        ],
      },
    ],
    faqs: [
      {
        question: "Faut-il se connecter à un espace membre pour renouveler ?",
        answer: DOMAIN_TRUTH_NOTES.renewalNoLoginRule,
      },
      {
        question: "Vais-je perdre mes chaînes favorites après prolongation ?",
        answer:
          "Si vous prolongez avec un nouvel accès ou une réactivation sur la même application, pensez à recharger la playlist. Sur certaines apps comme IBO Player, la configuration MAC reste conservée.",
      },
      {
        question: "Puis-je passer d'un abonnement 3 mois à 12 mois ?",
        answer:
          "Oui, sélectionnez librement la durée 12 mois (40 €) ou une offre Multi-Écrans lors de votre nouvelle demande.",
      },
    ],
  },
  {
    slug: "ecran-noir-chargement-infini-atlas-pro",
    category: "depannage",
    h1: "Corriger l'Écran Noir et le Chargement Infini sur Atlas Pro",
    title: "Écran Noir ou Chargement Infini Atlas Pro — Solutions",
    description:
      "Écran noir avec son ou roue qui tourne sur Atlas Pro ? Changez le lecteur interne (EXO/VLC), le format MPEGTS/HLS et le DNS.",
    heroImage: "/images/guides/ecran-noir-chargement-infini-atlas-pro.webp",
    heroAlt: "Corriger écran noir et chargement infini sur Atlas Pro ONTV",
    datePublished: "2026-01-30",
    dateModified: "2026-12-01",
    directAnswer:
      "Un écran noir avec le son seul ou une icône de chargement infinie provient généralement d'un codec vidéo inadapté au lecteur interne, d'une saturation mémoire du téléviseur ou d'une micro-coupure réseau. Basculez entre le lecteur EXO et VLC dans les réglages de l'application, passez le décodage matériel en logiciel (ou inversement) et videz le cache.",
    keyTakeaways: [
      "Testez l'alternance lecteur EXO / lecteur natif / VLC dans les paramètres.",
      "En cas de son sans image (H.265/HEVC), basculez le décodeur sur Logiciel (SW).",
      "Passez le format de flux de MPEGTS (.ts) vers HLS (.m3u8) si les flux tournent en boucle.",
      "Débranchez la TV ou la box 30 secondes pour vider la mémoire vive saturée.",
    ],
    tableTitle: "Correspondance problème vidéo → réglage à modifier",
    tableHeaders: ["Symptôme", "Réglage dans l'application", "Effet attendu"],
    tableRows: [
      ["Son présent mais image noire", "Décodeur Matériel (HW) → Logiciel (SW)", "Restaure l'affichage des flux HEVC / 4K"],
      ["Roue de chargement infinie", "Format flux MPEGTS → HLS (.m3u8)", "Améliore la reprise sur Wi-Fi instable"],
      ["Blocage sur VOD uniquement", "Lecteur interne → Lecteur externe VLC/MX", "Meilleure gestion des sous-titres et pistes audio"],
    ],
    sections: [
      {
        heading: "Modifier le moteur de lecture interne",
        paragraphs: [
          "Ouvrez les paramètres de votre application Atlas Pro ONTV v4.0.2, allez dans Paramètres du lecteur et inversez le mode actuel (si vous êtes sur Natif/EXO, testez VLC ou IJK). Sur les Smart TV Samsung et LG via IBO Player, testez également le changement de type de flux entre HLS et MPEGTS.",
        ],
      },
      {
        heading: "Vérifier qu'une seconde session n'est pas ouverte",
        paragraphs: [
          "Si vous possédez une formule 1 écran et qu'un second appareil (téléphone, tablette ou autre TV) est resté allumé sur une chaîne, le serveur coupe ou fige le second flux. Fermez complètement l'application sur l'autre appareil.",
        ],
      },
    ],
    faqs: [
      {
        question: "Pourquoi seules les chaînes 4K affichent un écran noir ?",
        answer:
          "Certains anciens téléviseurs ou box HD ne décodent pas matériellement le flux HEVC 4K 50fps. Sélectionnez la version FHD/HD de la chaîne ou passez en décodeur Logiciel.",
      },
      {
        question: "Est-ce que vider le cache efface mon abonnement ?",
        answer:
          "Non : « Vider le cache » dans les paramètres Android supprime uniquement les fichiers temporaires. Attention toutefois à ne pas cliquer sur « Effacer les données » sans avoir noté votre code.",
      },
      {
        question: "Le chargement infini vient-il parfois de mon FAI ?",
        answer:
          "Oui, un routage saturé le soir peut être contourné en paramétrant le DNS Cloudflare 1.1.1.1.",
      },
    ],
  },
];
