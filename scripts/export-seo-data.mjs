import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const NEXT_APP_DIR = path.join(ROOT, ".next", "server", "app");
const OUT_FILE = path.join(ROOT, "scripts", ".seo-export.json");

async function walkHtmlFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walkHtmlFiles(full)));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

function htmlFileToUrlPath(filePath) {
  const rel = path.relative(NEXT_APP_DIR, filePath).replace(/\\/g, "/");
  if (rel === "_not-found.html") return null;
  const segments = rel
    .replace(/\.html$/, "")
    .split("/")
    .filter((s) => !(s.startsWith("(") && s.endsWith(")")));
  if (segments.length === 1 && segments[0] === "index") return "/";
  const withoutIndex = segments[segments.length - 1] === "index"
    ? segments.slice(0, -1)
    : segments;
  return `/${withoutIndex.join("/")}` || "/";
}

function decodeHtmlEntities(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

function stripTags(html) {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function getAttr(tag, name) {
  const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i");
  const m = tag.match(re);
  return m ? decodeHtmlEntities(m[1] ?? m[2] ?? "") : "";
}

function extractPageSignals(html, urlPath) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? stripTags(titleMatch[1]) : "";

  const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];
  let description = "";
  let robots = "";
  for (const tag of metaTags) {
    const name = getAttr(tag, "name").toLowerCase();
    if (name === "description") description = getAttr(tag, "content");
    if (name === "robots") robots = getAttr(tag, "content").toLowerCase();
  }

  const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
  let canonical = "";
  const hreflangs = {};
  for (const tag of linkTags) {
    const rel = getAttr(tag, "rel").toLowerCase();
    if (rel === "canonical") canonical = getAttr(tag, "href");
    if (rel === "alternate") {
      const hl = getAttr(tag, "hreflang");
      if (hl) hreflangs[hl] = getAttr(tag, "href");
    }
  }

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  const h1s = h1Matches.map((m) => stripTags(m[1]));

  const jsonLdMatches = [
    ...html.matchAll(
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
    ),
  ];
  const jsonLds = jsonLdMatches.map((m) => m[1].trim());

  const anchorTags = html.match(/<a\b[^>]*>/gi) ?? [];
  const links = anchorTags.map((tag) => ({
    href: getAttr(tag, "href"),
    target: getAttr(tag, "target"),
    rel: getAttr(tag, "rel"),
  }));

  const imgTags = html.match(/<img\b[^>]*>/gi) ?? [];
  const images = imgTags.map((tag) => ({
    src: getAttr(tag, "src"),
    alt: getAttr(tag, "alt"),
  }));

  const bodyText = stripTags(
    html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ")
  );

  return {
    path: urlPath,
    title,
    description,
    robots,
    canonical,
    hreflangs,
    h1Count: h1s.length,
    h1s,
    jsonLds,
    links,
    images,
    bodyText,
  };
}

async function extractGuideDirectAnswers() {
  const guidesDir = path.join(ROOT, "src", "lib", "guides-data");
  const files = await fs.readdir(guidesDir);
  const results = [];
  for (const file of files) {
    if (!file.endsWith(".ts") || file === "types.ts" || file === "categories.ts" || file === "catalog.ts") {
      continue;
    }
    const content = await fs.readFile(path.join(guidesDir, file), "utf-8");
    const slugMatches = [...content.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
    const daMatches = [...content.matchAll(/directAnswer:\s*\n?\s*"([^"]+)"/g)].map((m) => m[1]);
    for (let i = 0; i < Math.min(slugMatches.length, daMatches.length); i += 1) {
      const words = daMatches[i].trim().split(/\s+/).filter(Boolean).length;
      results.push({ slug: slugMatches[i], wordCount: words, text: daMatches[i] });
    }
  }
  return results;
}

async function main() {
  const htmlFiles = await walkHtmlFiles(NEXT_APP_DIR);
  const pages = [];
  for (const file of htmlFiles) {
    const urlPath = htmlFileToUrlPath(file);
    if (!urlPath) continue;
    const html = await fs.readFile(file, "utf-8");
    pages.push(extractPageSignals(html, urlPath));
  }

  const guideDirectAnswers = await extractGuideDirectAnswers();
  const payload = {
    generatedAt: new Date().toISOString(),
    pagesCount: pages.length,
    pages,
    guideDirectAnswers,
  };

  await fs.writeFile(OUT_FILE, JSON.stringify(payload, null, 2), "utf-8");
  console.log(`Exported SEO data for ${pages.length} prerendered HTML routes -> scripts/.seo-export.json`);
}

main().catch((err) => {
  console.error("export-seo-data failed:", err);
  process.exit(1);
});
