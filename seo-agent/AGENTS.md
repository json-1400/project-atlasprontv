# `seo-agent/` — Gouvernance SEO, GEO & Croissance `atlasprontv.net`

## 1. Architecture 3 Silos (Zéro Cannibalisation)
1. **Root Hub (`/`)** : `atlas pro ontv`, `atlas pro iptv`, `iptv france`, `atlas pro officiel`.
2. **Silo 1 Commercial (`/abonnements/**`)** : 6 SKUs (`3-mois`, `6-mois`, `12-mois`, `2-ecrans`, `3-ecrans`, `4-ecrans`) + `/abonnements/multi-ecrans` + `/abonnements/prolongation`.
3. **Silo 2 Applications (`/applications/**`)** : codes Downloader vérifiés dans `src/lib/app-facts.ts` + `AppConversionBridge`.
4. **Silo 3 Guides (`/guides/**`)** : 4 hubs catégories + 20 guides GEO/AEO (`directAnswer` 40–70 mots, 4 points clés, ≥1 tableau, ≥3 FAQs JSON-LD).

Toutes les routes indexables (46) sont synchronisées 1:1 avec `seo-agent/config/keyword-map.json`.

## 2. Règles Factuelles Non-Négociables
- **Samsung Tizen & LG webOS** : aucun APK Android direct ; proposer lecteur store TV (`IBO Player`, `HOT Player`, `Smart IPTV`) OU boîtier HDMI (`Fire TV Stick`, `Android TV`, `Google TV`).
- **IPTV Smarters Pro** : les codes PIN 12 chiffres ne fonctionnent pas dans Smarters Pro (utiliser Xtream Codes API ou M3U).
- **Prolongation** : aucune connexion à un espace client requise (`/abonnements/prolongation`).
- **Interdictions** : zéro lien miroir APK tiers (`apkpure`, `uptodown`, `apkmirror`), zéro `AggregateRating` fabriqué, zéro promesse `garantie anti-freeze`.

## 3. Cadence Hebdomadaire
Exécuter `python seo-agent/crawl/run_weekly_cycle.py --dry-run` (ou complet avec variables GSC/GA4/PSI) chaque lundi via `.github/workflows/seo-weekly.yml`.
