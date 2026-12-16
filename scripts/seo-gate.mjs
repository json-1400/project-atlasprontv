import fs from "node:fs/promises";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const FAST_MODE = process.argv.includes("--fast");
const BANNED_EXTERNAL_DOMAINS = ["apkpure", "uptodown", "apkmirror", "aptoide"];
const NOINDEX_STATIC_ROUTES = ["/commande", "/suivi", "/confirmation", "/support/merci"];

function runCmd(cmd) {
  console.log(`\n▶ ${cmd}`);
  execSync(cmd, { stdio: "inherit", cwd: ROOT });
}

function collectJsonLdIds(node, acc) {
  if (Array.isArray(node)) {
    for (const item of node) collectJsonLdIds(item, acc);
    return;
  }
  if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) {
      if (key === "@id" && typeof value === "string") acc.push(value);
      collectJsonLdIds(value, acc);
    }
  }
}

async function main() {
  runCmd("npm run typecheck");
  if (!FAST_MODE) {
    runCmd("npm run build");
  }
  runCmd("node scripts/export-seo-data.mjs");

  const [exportRaw, keywordMapRaw, entitiesRaw, emailRaw, robotsRaw] = await Promise.all([
    fs.readFile(path.join(ROOT, "scripts", ".seo-export.json"), "utf-8"),
    fs.readFile(path.join(ROOT, "seo-agent", "config", "keyword-map.json"), "utf-8"),
    fs.readFile(path.join(ROOT, "entities.json"), "utf-8"),
    fs.readFile(path.join(ROOT, "src", "emails", "OrderConfirmationEmail.tsx"), "utf-8"),
    fs.readFile(path.join(ROOT, "src", "app", "robots.ts"), "utf-8"),
  ]);

  const exportData = JSON.parse(exportRaw);
  const keywordMap = JSON.parse(keywordMapRaw);
  const entities = JSON.parse(entitiesRaw);
  const errors = [];

  const validEntityIds = new Set(
    Object.values(entities.entities).map((e) => e["@id"])
  );

  const pageMap = new Map(exportData.pages.map((p) => [p.path, p]));
  const expectedIndexablePaths = new Set(keywordMap.routes.map((r) => r.path));
  const validInternalPrefixes = new Set([
    ...expectedIndexablePaths,
    "/commande",
    "/commande/12-mois",
    "/commande/6-mois",
    "/commande/3-mois",
    "/commande/2-ecrans",
    "/commande/3-ecrans",
    "/commande/4-ecrans",
    "/confirmation",
    "/suivi",
    "/support/merci",
  ]);

  // 1. Check 100% keyword-map sync + metadata + H1 + schema + links + media
  const seenTitles = new Map();
  const seenDescriptions = new Map();

  for (const expectedRoute of keywordMap.routes) {
    const p = pageMap.get(expectedRoute.path);
    if (!p) {
      errors.push(`Missing prerendered HTML for keyword-map route: ${expectedRoute.path}`);
      continue;
    }

    if (p.robots.includes("noindex")) {
      errors.push(`Indexable route marked noindex: ${p.path}`);
    }

    if (p.title.length < 30 || p.title.length > 68) {
      errors.push(`Title length out of bounds (${p.title.length} chars) on ${p.path}: "${p.title}"`);
    }
    if (seenTitles.has(p.title)) {
      errors.push(`Duplicate title on ${p.path} and ${seenTitles.get(p.title)}`);
    } else {
      seenTitles.set(p.title, p.path);
    }

    if (p.description.length < 110 || p.description.length > 165) {
      errors.push(`Description length out of bounds (${p.description.length} chars) on ${p.path}`);
    }
    if (seenDescriptions.has(p.description)) {
      errors.push(`Duplicate description on ${p.path} and ${seenDescriptions.get(p.description)}`);
    } else {
      seenDescriptions.set(p.description, p.path);
    }

    const expectedCanonical = `${entities.siteUrl}${p.path === "/" ? "" : p.path}`;
    if (p.canonical !== expectedCanonical) {
      errors.push(`Canonical mismatch on ${p.path}: got "${p.canonical}", expected "${expectedCanonical}"`);
    }
    if (p.hreflangs["fr-FR"] !== expectedCanonical || p.hreflangs["x-default"] !== expectedCanonical) {
      errors.push(`Missing/invalid hreflang fr-FR or x-default on ${p.path}`);
    }

    if (p.h1Count !== 1) {
      errors.push(`Expected exactly 1 <h1> on ${p.path}, found ${p.h1Count}`);
    }

    if (p.jsonLds.length === 0) {
      errors.push(`Missing JSON-LD @graph on ${p.path}`);
    } else {
      for (const rawJson of p.jsonLds) {
        try {
          const parsed = JSON.parse(rawJson);
          if (!Array.isArray(parsed["@graph"])) {
            errors.push(`JSON-LD missing @graph array on ${p.path}`);
          }
          if (rawJson.includes("AggregateRating")) {
            errors.push(`Forbidden AggregateRating schema detected on ${p.path}`);
          }
          const ids = [];
          collectJsonLdIds(parsed, ids);
          for (const id of ids) {
            if (
              id.startsWith(`${entities.siteUrl}/#`) &&
              !validEntityIds.has(id)
            ) {
              errors.push(`Unknown entity @id "${id}" on ${p.path} (not in entities.json)`);
            }
          }
        } catch (err) {
          errors.push(`Invalid JSON-LD on ${p.path}: ${err.message}`);
        }
      }
    }

    if (/garantie anti-freeze/i.test(p.bodyText)) {
      errors.push(`Forbidden promise "garantie anti-freeze" found on ${p.path}`);
    }

    for (const link of p.links) {
      if (!link.href || link.href.startsWith("#") || link.href.startsWith("mailto:")) continue;
      if (link.href.startsWith("/")) {
        const cleanHref = link.href.split("?")[0].split("#")[0];
        if (!validInternalPrefixes.has(cleanHref)) {
          errors.push(`Broken internal link "${link.href}" on ${p.path}`);
        }
      } else if (link.href.startsWith("http")) {
        const lower = link.href.toLowerCase();
        for (const banned of BANNED_EXTERNAL_DOMAINS) {
          if (lower.includes(banned)) {
            errors.push(`Banned external APK mirror link "${link.href}" on ${p.path}`);
          }
        }
        if (link.target === "_blank") {
          const relTokens = link.rel.toLowerCase().split(/\s+/);
          if (!relTokens.includes("noopener") || !relTokens.includes("noreferrer")) {
            errors.push(`External target="_blank" missing rel="noopener noreferrer" on ${p.path}: ${link.href}`);
          }
        }
      }
    }

    for (const img of p.images) {
      if (!img.alt || img.alt.trim().length < 5) {
        errors.push(`Missing or weak alt text on ${p.path}: ${img.src}`);
      }
      if (img.src.startsWith("/images/")) {
        const localImg = path.join(ROOT, "public", img.src.replace(/^\//, ""));
        try {
          await fs.access(localImg);
        } catch {
          errors.push(`Missing image file on disk for ${p.path}: ${img.src}`);
        }
      }
    }
  }

  // 2. Check noindex on transactional routes
  for (const noIdxPath of NOINDEX_STATIC_ROUTES) {
    const p = pageMap.get(noIdxPath);
    if (p && !p.robots.includes("noindex")) {
      errors.push(`Transactional route ${noIdxPath} must emit noindex`);
    }
  }

  // 3. Check robots.ts does not disallow noindex routes
  for (const forbiddenDisallow of ["/commande", "/confirmation", "/suivi", "/support/merci"]) {
    if (robotsRaw.includes(forbiddenDisallow)) {
      errors.push(`robots.ts must NEVER disallow noindex route ${forbiddenDisallow}`);
    }
  }

  // 4. Check APP_FACTS codes presence on /applications/*
  const appFactChecks = [
    ["/applications/ontv-apk", "822648"],
    ["/applications/ontv-apk", "v4.0.2"],
    ["/applications/max-apk", "388685"],
    ["/applications/max-apk", "999217"],
    ["/applications/9x-apk", "4858164"],
    ["/applications/9x-apk", "1003269"],
    ["/applications/ibo-apk", "2681120"],
    ["/applications/ibo-apk", "135290"],
    ["/applications/pc-windows", "v2.4.1"],
  ];
  for (const [routePath, token] of appFactChecks) {
    const p = pageMap.get(routePath);
    if (!p || !p.bodyText.includes(token)) {
      errors.push(`Missing verified APP_FACTS token "${token}" on ${routePath}`);
    }
  }

  // 5. Check guide directAnswer strictly 40-70 words
  if (exportData.guideDirectAnswers.length !== 20) {
    errors.push(`Expected 20 guide directAnswers, found ${exportData.guideDirectAnswers.length}`);
  }
  for (const g of exportData.guideDirectAnswers) {
    if (g.wordCount < 40 || g.wordCount > 70) {
      errors.push(`Guide "${g.slug}" directAnswer has ${g.wordCount} words (must be 40-70)`);
    }
  }

  // 6. Check OrderConfirmationEmail does NOT contain /suivi or APK links
  if (emailRaw.includes("/suivi") || emailRaw.includes("ontv-apk") || emailRaw.includes(".apk")) {
    errors.push("OrderConfirmationEmail.tsx must NOT contain /suivi or APK download links");
  }

  if (errors.length > 0) {
    console.error(`\n❌ SEO GATE FAILED (${errors.length} errors):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(`\n✅ SEO GATE PASSED: ${keywordMap.routes.length} indexable routes, 20 guides, JSON-LD, links, media & facts verified.`);
}

main().catch((err) => {
  console.error("seo-gate failed:", err);
  process.exit(1);
});
