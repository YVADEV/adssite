/**
 * Imports rendered WordPress page HTML (.btContent) for recovered SEO copy.
 * Does not rewrite medical text.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WP = "https://alvernadental.com";
const OUT = path.join(ROOT, "content/wp-pages.json");

const PAGE_MAP = {
  "/": "/",
  "/servicii/implant-dentar/": "/servicii/implant-dentar/",
  "/servicii/aparat-dentar/": "/servicii/aparat-dentar/",
  "/servicii/ortodontie/": "/servicii/ortodontie/",
  "/servicii/augmentarea-osoasa/": "/servicii/augmentarea-osoasa/",
  "/turism-dentar/": "/turism-dentar/",
  "/servicii/profilaxie/": "/servicii/profilaxie/",
  "/servicii/fatete-dentare/": "/servicii/fatete-dentare/",
  "/servicii/stomatologie-copii/": "/servicii/pedodontie/",
  "/servicii/endodontie/": "/servicii/endodontie/",
  "/servicii/coroana-dentara/": "/servicii/coroana-dentara/",
  "/servicii/dentist-cluj/": "/servicii/dentist-cluj/",
  "/servicii/estetica-dentara/": "/servicii/estetica-dentara/",
  "/servicii/protetica/": "/servicii/protetica/",
  "/servicii/chirurgie-dentara/": "/servicii/chirurgie-dentara/",
  "/servicii/odontologie/": "/servicii/odontologie/",
  "/servicii/aparat-dentar/spark/": "/servicii/aparat-dentar/spark/",
  "/servicii/aparat-dentar/gutiera-de-contentie/": "/servicii/aparat-dentar/gutiera-de-contentie/",
  "/servicii/urgente-stomatologice/": "/urgente-stomatologice-cluj/",
  "/oferte-speciale/": "/oferte-speciale/",
};

const INTERNAL_PATH_MAP = {
  ...PAGE_MAP,
  "/blog/": "/blog/",
  "/contact/": "/contact/",
  "/echipa/": "/echipa/",
  "/tarife/": "/tarife/",
  "/testimoniale/": "/testimoniale/",
  "/studii-de-caz/": "/cazuri/",
  "/cazuri/": "/cazuri/",
  "/servicii/": "/servicii/",
  "/echipa/parvu-andreea/": "/echipa/andreea-parvu/",
  "/echipa/andreea-parvu/": "/echipa/andreea-parvu/",
  "/echipa/radu-nichimis/": "/echipa/radu-nichimis/",
  "/echipa/laura-grigorean/": "/echipa/laura-grigorean/",
  "/echipa/corina-holici/": "/echipa/corina-holici/",
};

const TEAM_FALLBACK = new Set([
  "/echipa/raul-muresan/",
  "/echipa/rares-harmath-3/",
  "/echipa/valentina-nichimis/",
  "/echipa/ruxandra-darabantiu/",
  "/echipa/bogdan-holici/",
  "/echipa/manuela-bolboaca-3/",
  "/echipa/andreea-crisan/",
]);

function withSlash(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

function decodeHtml(value) {
  return String(value ?? "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&hellip;/g, "…");
}

function stripTags(html) {
  return decodeHtml(String(html ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function extractBtContent(html) {
  const start = html.search(/<div[^>]*class="[^"]*btContent[^"]*"/i);
  if (start < 0) return "";
  const slice = html.slice(start);
  const foot = slice.search(/<footer\b|class="[^"]*btFooter|id="footer"/i);
  return slice.slice(0, foot > 0 ? foot : slice.length);
}

function sanitizeHtml(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<form[\s\S]*?<\/form>/gi, "")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, "")
    .replace(/\s(on\w+|style|data-[a-z0-9_-]+)=["'][^"']*["']/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .trim();
}

function trimChrome(html) {
  const parts = html.split(/(?=<h2\b)/i);
  const kept = [];
  for (const part of parts) {
    const heading = stripTags((part.match(/^<h2\b[^>]*>([\s\S]*?)<\/h2>/i) || ["", ""])[1]);
    if (/articole recente/i.test(heading) || /^servicii alverna dental$/i.test(heading)) break;
    kept.push(part);
  }
  return kept.join("").trim();
}

function rewriteHref(href, postSlugs) {
  if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) return href;
  let abs;
  try {
    abs = new URL(href, WP);
  } catch {
    return href;
  }
  const host = abs.hostname.replace(/^www\./, "");
  if (host !== "alvernadental.com") return abs.toString();
  const p = withSlash(abs.pathname);
  if (INTERNAL_PATH_MAP[p]) return INTERNAL_PATH_MAP[p];
  if (TEAM_FALLBACK.has(p)) return "/echipa/";
  const slug = p.replace(/^\/|\/$/g, "");
  if (postSlugs.has(slug)) return `/${slug}/`;
  if (p.startsWith("/author/") || p.startsWith("/category/") || p.startsWith("/tag/")) return "/blog/";
  return p;
}

function rewriteHtml(html, postSlugs) {
  let out = html.replace(/\bhref=["']([^"']+)["']/gi, (_, u) => `href="${rewriteHref(u, postSlugs)}"`);
  out = out.replace(/\bsrc=["']([^"']+)["']/gi, (all, u) => {
    try {
      const abs = new URL(u, WP).toString();
      return `src="${abs}"`;
    } catch {
      return all;
    }
  });
  return out;
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { Accept: "text/html" } });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.text();
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json();
}

async function main() {
  const posts = await fetchJson(`${WP}/wp-json/wp/v2/posts?per_page=100`);
  const postSlugs = new Set(posts.map((p) => p.slug));
  const out = { generatedAt: new Date().toISOString(), source: WP, pages: {} };

  for (const [wpPath, nextPath] of Object.entries(PAGE_MAP)) {
    const sourceUrl = `${WP}${wpPath}`;
    const pageHtml = await fetchText(sourceUrl);
    const h1 = pageHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const title = h1 ? stripTags(h1[1]) : nextPath;
    let html = extractBtContent(pageHtml);
    html = sanitizeHtml(html);
    html = trimChrome(html);
    html = rewriteHtml(html, postSlugs);
    out.pages[nextPath] = {
      sourceUrl,
      wpPath,
      title,
      html,
      charCount: stripTags(html).length,
      wordCount: stripTags(html).split(/\s+/).filter(Boolean).length,
    };
    console.error(nextPath, out.pages[nextPath].wordCount);
  }

  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(out, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
