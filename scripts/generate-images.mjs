import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "images");

function escXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildFlatBannerSvg({ width, height, badge, title, subtitle, accent = "#008060", meta = "ATLAS PRO ONTV NET" }) {
  const safeBadge = escXml(badge);
  const safeTitle = escXml(title);
  const safeSubtitle = escXml(subtitle);
  const safeMeta = escXml(meta);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#F6F6F7"/>
  <rect x="48" y="48" width="${width - 96}" height="${height - 96}" rx="12" fill="#FFFFFF" stroke="#E3E3E3" stroke-width="2"/>
  <rect x="48" y="48" width="${width - 96}" height="12" fill="${accent}"/>
  <rect x="96" y="108" width="290" height="44" rx="6" fill="#ECFDF5" stroke="${accent}" stroke-width="1.5"/>
  <text x="116" y="137" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" fill="${accent}">${safeBadge}</text>
  <text x="96" y="${Math.round(height * 0.42)}" font-family="Arial, Helvetica, sans-serif" font-size="48" font-weight="700" fill="#0F172A">${safeTitle}</text>
  <text x="96" y="${Math.round(height * 0.54)}" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="400" fill="#475569">${safeSubtitle}</text>
  <rect x="96" y="${height - 156}" width="320" height="54" rx="8" fill="#0F172A"/>
  <text x="120" y="${height - 121}" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" fill="#FFFFFF">${safeMeta}</text>
  <rect x="${width - 316}" y="${height - 156}" width="220" height="54" rx="8" fill="${accent}"/>
  <text x="${width - 282}" y="${height - 121}" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" fill="#FFFFFF">atlasprontv.net</text>
</svg>`;
}

function buildLogoSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="64" fill="#0F172A"/>
  <rect x="48" y="48" width="416" height="416" rx="48" fill="#1E293B" stroke="#008060" stroke-width="12"/>
  <polygon points="204,160 204,352 356,256" fill="#008060"/>
  <text x="256" y="424" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="36" font-weight="700" fill="#FFFFFF">ATLAS PRO</text>
</svg>`;
}

async function renderWebp(outPath, svgString) {
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await sharp(Buffer.from(svgString, "utf-8"))
    .webp({ quality: 86 })
    .toFile(outPath);
}

const PLAN_SPECS = [
  { slug: "3-mois", title: "Formule 3 Mois — 20 EUR", sub: "1 Écran actif · Sans renouvellement auto", badge: "DÉCOUVERTE" },
  { slug: "6-mois", title: "Formule 6 Mois — 30 EUR", sub: "1 Écran actif · Code PIN + Xtream & M3U", badge: "INTERMÉDIAIRE" },
  { slug: "12-mois", title: "Formule 12 Mois — 40 EUR", sub: "1 Écran actif · Offre annuelle phare France", badge: "LE PLUS CHOISI" },
  { slug: "2-ecrans", title: "Multi-Écrans 2 TV — 60 EUR", sub: "2 Connexions simultanées pendant 12 mois", badge: "DUO 12 MOIS" },
  { slug: "3-ecrans", title: "Multi-Écrans 3 TV — 80 EUR", sub: "3 Connexions simultanées pendant 12 mois", badge: "FAMILLE 12 MOIS" },
  { slug: "4-ecrans", title: "Multi-Écrans 4 TV — 100 EUR", sub: "4 Connexions simultanées pendant 12 mois", badge: "MAXI 12 MOIS" },
];

const APP_SPECS = [
  { slug: "ontv-apk", title: "Atlas Pro ONTV v4.0.2", sub: "Code Downloader officiel : 822648 · Android TV & Fire TV", badge: "APK OFFICIELLE 2026" },
  { slug: "max-apk", title: "Atlas Pro Max v7.0.0", sub: "Code Downloader : 388685 (Miroir 999217)", badge: "ÉDITION MAX" },
  { slug: "9x-apk", title: "Atlas Pro 9X v9.8.0", sub: "Code Downloader : 4858164 (Miroir 1003269)", badge: "COMPATIBILITÉ 9X" },
  { slug: "ibo-apk", title: "IBO Player v3.8.0", sub: "Downloader 2681120 · Activation MAC Samsung & LG", badge: "SMART TV & ANDROID" },
  { slug: "pc-windows", title: "Atlas Pro PC Windows v2.4.1", sub: "Client Windows 10/11 et lecteurs Xtream Codes", badge: "WINDOWS DESKTOP" },
  { slug: "apple-ios", title: "Atlas Pro sur iOS & Apple TV", sub: "Lecteurs App Store via Xtream Codes / M3U", badge: "IPHONE · IPAD · TVOS" },
];

const GUIDE_SPECS = [
  { slug: "installer-atlas-pro-samsung-smart-tv", badge: "SMART TV SAMSUNG", title: "Samsung Smart TV (Tizen OS)", sub: "Lecteur store (IBO / HOT) ou boîtier HDMI externe" },
  { slug: "installer-atlas-pro-lg-smart-tv", badge: "SMART TV LG", title: "LG Smart TV (webOS)", sub: "Configuration store LG webOS ou stick HDMI" },
  { slug: "installer-atlas-pro-fire-tv-stick", badge: "FIRE TV STICK", title: "Amazon Fire TV Stick", sub: "Installation rapide via Downloader code 822648" },
  { slug: "installer-atlas-pro-android-tv", badge: "ANDROID TV", title: "Android TV & Google TV", sub: "Téléviseurs Sony, Philips, TCL, Xiaomi via APK v4.0.2" },
  { slug: "installer-atlas-pro-box-android", badge: "BOX ANDROID", title: "Box Android & Nvidia Shield", sub: "Mi Box, Shield TV, Formuler — installation directe" },
  { slug: "installer-atlas-pro-tv-tcl", badge: "TV TCL", title: "Téléviseur TCL (Google TV)", sub: "Méthode Google TV directe ou lecteur / HDMI" },
  { slug: "installer-atlas-pro-freebox", badge: "FREEBOX", title: "Freebox Pop, Mini 4K & Ultra", sub: "Compatibilité Android TV sur Pop / Mini 4K et alternatives" },
  { slug: "installer-atlas-pro-pc-windows", badge: "WINDOWS 10 / 11", title: "PC Windows v2.4.1 & Lecteurs", sub: "Connexion Xtream Codes / M3U sur ordinateur" },
  { slug: "connexion-serveur-impossible-atlas-pro", badge: "DÉPANNAGE RÉSEAU", title: "Connexion au Serveur Impossible", sub: "6 étapes : DNS 1.1.1.1, version v4.0.2 et redémarrage" },
  { slug: "code-invalide-details-non-valides-dns", badge: "DÉPANNAGE ACCÈS", title: "Code Invalide / Détails Non Valides", sub: "Vérification PIN 12 chiffres, casse et Smarters Pro" },
  { slug: "code-atlas-pro-expire-renouveler", badge: "RENOUVELLEMENT", title: "Code Expiré : Vérifier & Prolonger", sub: "Contrôle d'échéance et prolongation sans compte client" },
  { slug: "ecran-noir-chargement-infini-atlas-pro", badge: "DÉPANNAGE VIDÉO", title: "Écran Noir ou Chargement Infini", sub: "Réglage lecteur interne EXO/VLC, format flux et cache" },
  { slug: "chaines-manquantes-actualiser-playlist", badge: "PLAYLIST & EPG", title: "Chaînes Manquantes ou VOD Vide", sub: "Actualisation des bouquets et contrôle parental" },
  { slug: "application-atlas-pro-plante-crash", badge: "STABILITÉ APK", title: "Application qui Plante ou Crash", sub: "Vider le cache, libérer l'espace et passer en v4.0.2" },
  { slug: "retrouver-entrer-code-apres-mise-a-jour", badge: "MISE À JOUR", title: "Retrouver son Code après Mise à Jour", sub: "Récupération e-mail, suivi commande et réinsertion PIN" },
  { slug: "eviter-buffering-coupures-dns-1-1-1-1", badge: "QUALITÉ 4K & DNS", title: "Limiter le Buffering (DNS 1.1.1.1)", sub: "Optimisation Ethernet, débit fibre et tampon lecteur" },
  { slug: "liste-bouquets-chaines-vod-atlas-pro", badge: "BOUQUETS & VOD", title: "Organisation Bouquets & VOD 2026", sub: "Structure des catégories TV, Sport, Replay et Cinéma" },
  { slug: "atlas-pro-ontv-vs-atlas-pro-max", badge: "COMPARATIF APK", title: "Atlas Pro ONTV vs Atlas Pro Max", sub: "Différences techniques v4.0.2 (822648) vs v7.0.0 (388685)" },
  { slug: "meilleur-abonnement-iptv-france-2026-avis", badge: "GUIDE D'ACHAT 2026", title: "Choisir son Abonnement en France", sub: "Critères techniques, compatibilité TV et support client" },
  { slug: "alternatives-tv-non-compatible-apk", badge: "ALTERNATIVES TV", title: "TV Non Compatible APK (Samsung/LG)", sub: "Comparatif lecteurs Smart TV vs Stick HDMI externe" },
];

function buildIcoBuffer(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  const dirBuffers = [];
  let offset = 6 + entries.length * 16;

  for (const entry of entries) {
    const dir = Buffer.alloc(16);
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, 0);
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, 1);
    dir.writeUInt8(0, 2);
    dir.writeUInt8(0, 3);
    dir.writeUInt16LE(1, 4);
    dir.writeUInt16LE(32, 6);
    dir.writeUInt32LE(entry.png.length, 8);
    dir.writeUInt32LE(offset, 12);
    dirBuffers.push(dir);
    offset += entry.png.length;
  }

  return Buffer.concat([header, ...dirBuffers, ...entries.map((e) => e.png)]);
}

async function generateBrandLogoAndFavicons() {
  const sourcePng = path.join(OUT_DIR, "atlasprontv-logo.png");
  const appDir = path.join(ROOT, "src", "app");
  const publicDir = path.join(ROOT, "public");

  let hasSourcePng = false;
  try {
    await fs.access(sourcePng);
    hasSourcePng = true;
  } catch {
    hasSourcePng = false;
  }

  if (!hasSourcePng) {
    await renderWebp(path.join(OUT_DIR, "og", "logo.webp"), buildLogoSvg());
    return;
  }

  await fs.mkdir(path.join(OUT_DIR, "og"), { recursive: true });
  await sharp(sourcePng)
    .resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 90 })
    .toFile(path.join(OUT_DIR, "atlasprontv-logo.webp"));

  await sharp(sourcePng)
    .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 90 })
    .toFile(path.join(OUT_DIR, "og", "logo.webp"));

  await sharp(sourcePng)
    .resize(192, 192, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(appDir, "icon.png"));

  await sharp(sourcePng)
    .resize(180, 180, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(appDir, "apple-icon.png"));

  const icoEntries = [];
  for (const size of [16, 32, 48]) {
    const png = await sharp(sourcePng)
      .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    icoEntries.push({ size, png });
  }

  const icoBuffer = buildIcoBuffer(icoEntries);
  await fs.writeFile(path.join(appDir, "favicon.ico"), icoBuffer);
  await fs.writeFile(path.join(publicDir, "favicon.ico"), icoBuffer);
}

async function main() {
  await generateBrandLogoAndFavicons();
  await renderWebp(
    path.join(OUT_DIR, "og", "brand-og.webp"),
    buildFlatBannerSvg({
      width: 1200,
      height: 630,
      badge: "SERVICE FRANCOPHONE 2026",
      title: "Atlas Pro ONTV Net France",
      subtitle: "Abonnements 3 à 12 mois · Multi-écrans · Applications & Guides TV",
    })
  );
  await renderWebp(
    path.join(OUT_DIR, "og", "hero-home.webp"),
    buildFlatBannerSvg({
      width: 1200,
      height: 675,
      badge: "ATLAS PRO ONTV v4.0.2",
      title: "Votre Accès TV & VOD en France",
      subtitle: "Formules 1 à 4 écrans · Lien sécurisé par e-mail et WhatsApp",
    })
  );

  for (const plan of PLAN_SPECS) {
    await renderWebp(
      path.join(OUT_DIR, "plans", `${plan.slug}.webp`),
      buildFlatBannerSvg({
        width: 1200,
        height: 900,
        badge: plan.badge,
        title: plan.title,
        subtitle: plan.sub,
      })
    );
  }

  for (const app of APP_SPECS) {
    await renderWebp(
      path.join(OUT_DIR, "apps", `${app.slug}.webp`),
      buildFlatBannerSvg({
        width: 1200,
        height: 675,
        badge: app.badge,
        title: app.title,
        subtitle: app.sub,
      })
    );
  }

  for (const guide of GUIDE_SPECS) {
    await renderWebp(
      path.join(OUT_DIR, "guides", `${guide.slug}.webp`),
      buildFlatBannerSvg({
        width: 1200,
        height: 675,
        badge: guide.badge,
        title: guide.title,
        subtitle: guide.sub,
      })
    );
  }

  console.log("Generated WebP assets successfully.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
