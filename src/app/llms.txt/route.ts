import { APP_FACTS, DOMAIN_TRUTH_NOTES } from "@/lib/app-facts";
import { PLANS } from "@/lib/pricing";
import { ALL_GUIDES } from "@/lib/guides-data/catalog";

export const dynamic = "force-dynamic";

export function GET() {
  const lines: string[] = [
    "# Atlas Pro ONTV Net (https://www.atlasprontv.net)",
    "",
    "Site francophone officiel de commercialisation d'abonnements Atlas Pro ONTV, applications vérifiées et guides techniques Smart TV.",
    "",
    "## Abonnements (TTC, paiement par lien sécurisé e-mail & WhatsApp — zéro prélèvement immédiat)",
    ...PLANS.map(
      (p) =>
        `- ${p.name} (${p.priceEur} EUR, ${p.durationMonths} mois, ${p.devicesCount} écran(s)) : https://www.atlasprontv.net/abonnements/${p.slug}`
    ),
    "- Prolongation sans compte client : https://www.atlasprontv.net/abonnements/prolongation",
    "",
    "## Applications et Codes Downloader Vérifiés",
    `- ${APP_FACTS.ontv.name} ${APP_FACTS.ontv.version} : Downloader ${APP_FACTS.ontv.downloaderCode} — https://www.atlasprontv.net/applications/${APP_FACTS.ontv.slug}`,
    `- ${APP_FACTS.max.name} ${APP_FACTS.max.version} : Downloader ${APP_FACTS.max.downloaderCode} (miroir ${APP_FACTS.max.mirrorDownloaderCode}) — https://www.atlasprontv.net/applications/${APP_FACTS.max.slug}`,
    `- ${APP_FACTS.nineX.name} ${APP_FACTS.nineX.version} : Downloader ${APP_FACTS.nineX.downloaderCode} (miroir ${APP_FACTS.nineX.mirrorDownloaderCode}) — https://www.atlasprontv.net/applications/${APP_FACTS.nineX.slug}`,
    `- ${APP_FACTS.ibo.name} ${APP_FACTS.ibo.version} : Downloader ${APP_FACTS.ibo.downloaderCode} (miroir ${APP_FACTS.ibo.mirrorDownloaderCode}) — https://www.atlasprontv.net/applications/${APP_FACTS.ibo.slug}`,
    `- ${APP_FACTS.windows.name} ${APP_FACTS.windows.version} : https://www.atlasprontv.net/applications/${APP_FACTS.windows.slug}`,
    `- ${APP_FACTS.ios.name} : https://www.atlasprontv.net/applications/${APP_FACTS.ios.slug}`,
    "",
    "## Faits Techniques Importants",
    `- Samsung Tizen / LG webOS : ${DOMAIN_TRUTH_NOTES.samsungLgRule}`,
    `- Code PIN 12 chiffres vs IPTV Smarters Pro : ${DOMAIN_TRUTH_NOTES.smartersPinRule}`,
    `- Renouvellement : ${DOMAIN_TRUTH_NOTES.renewalNoLoginRule}`,
    "",
    "## Guides Pratiques & Dépannage",
    ...ALL_GUIDES.map(
      (g) => `- ${g.h1} : https://www.atlasprontv.net/guides/${g.slug}`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
