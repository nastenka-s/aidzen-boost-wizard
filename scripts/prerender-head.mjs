// Writes one HTML file per known page into the build output, each with that
// page's own title, description and canonical address, so search robots that
// do not run scripts stop seeing every page as a copy of the home page.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const SITE = "https://aidzen.ru";

const esc = (value) =>
  String(value).replace(/&(?!(?:amp|quot|lt|gt|#\d+);)/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function parseRoutes(appSource) {
  const imports = new Map();
  for (const m of appSource.matchAll(/^import\s+([\p{L}\p{N}_$]+)\s+from\s+["'](\.\/pages\/[^"']+)["'];?\s*$/gmu)) imports.set(m[1], m[2]);
  const routes = [];
  for (const m of appSource.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<([\p{L}\p{N}_$]+)\s*\/>\}\s*\/>/gu)) {
    const [, path, component] = m;
    if (path === "/" || /[:*]/.test(path) || !imports.has(component)) continue;
    routes.push({ path, file: imports.get(component) });
  }
  return routes;
}

// Every fixed address the app declares, whatever the shape of its <Route> line.
export function literalPaths(appSource) {
  return [...appSource.matchAll(/<Route\s+path="(\/[^":*]+)"/g)].map((m) => m[1]);
}

export function extractHead(pageSource) {
  const block = pageSource.match(/<Helmet>([\s\S]*?)<\/Helmet>/)?.[1] ?? "";
  const head = {};
  const title = block.match(/<title>([^<{]+)<\/title>/)?.[1]?.trim();
  if (title) head.title = title;
  const constant = (name) => {
    const raw = pageSource.match(new RegExp(`const\\s+${name}\\s*=\\s*("(?:[^"\\\\]|\\\\.)*")\\s*;`))?.[1];
    try { return raw ? JSON.parse(raw) : undefined; } catch { return undefined; }
  };
  const meta = (attr, key) => {
    const m = block.match(new RegExp(`<meta\\s+${attr}="${key}"\\s+content=(?:"([^"]+)"|\\{(\\w+)\\})`));
    return (m?.[1] ?? (m?.[2] && constant(m[2])))?.trim() || undefined;
  };
  const fields = {
    description: ["name", "description"], ogTitle: ["property", "og:title"],
    ogDescription: ["property", "og:description"], ogImage: ["property", "og:image"],
    ogType: ["property", "og:type"], robots: ["name", "robots"],
  };
  for (const [field, [attr, key]] of Object.entries(fields)) {
    const value = meta(attr, key);
    if (value) head[field] = value;
  }
  const heading = pageSource.match(/<h1[^>]*>\s*([^<{]+?)\s*<\/h1>/)?.[1];
  if (heading) head.heading = heading;
  return head;
}

export function parseCatalog(catalogSource) {
  const catalog = new Map();
  const re = /"?title"?:\s*"((?:[^"\\]|\\.)*)",\s*"?desc"?:\s*"((?:[^"\\]|\\.)*)",\s*"?date"?:\s*"[^"]*",\s*"?link"?:\s*"([^"]+)"/g;
  for (const m of catalogSource.matchAll(re)) {
    catalog.set(m[3], { title: JSON.parse(`"${m[1]}"`), description: JSON.parse(`"${m[2]}"`) });
  }
  return catalog;
}

function setTag(html, pattern, tag) {
  if (pattern.test(html)) return html.replace(pattern, () => tag);
  return html.replace(/<\/head>/i, () => `  ${tag}\n</head>`);
}

const metaPattern = (attr, key) => new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`, "i");

export function renderHead(template, path, head) {
  const url = `${SITE}${path}`;
  const title = head.title;
  const description = head.description;
  // The bare logo is not a share picture: such pages keep the site's share image.
  const ogImage = head.ogImage && !/\/logo\.png$/.test(head.ogImage) ? head.ogImage : undefined;
  let html = template;
  if (title) html = setTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`);
  html = setTag(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${esc(url)}" />`);
  const metas = [
    ["name", "description", description],
    ["property", "og:url", url],
    ["property", "og:title", head.ogTitle ?? title],
    ["property", "og:description", head.ogDescription ?? description],
    ["name", "twitter:title", head.ogTitle ?? title],
    ["name", "twitter:description", head.ogDescription ?? description],
    ["property", "og:type", head.ogType],
    ["property", "og:image", ogImage],
    ["name", "twitter:image", ogImage],
    ["name", "robots", head.robots],
  ];
  for (const [attr, key, value] of metas) {
    if (!value) continue;
    html = setTag(html, metaPattern(attr, key), `<meta ${attr}="${key}" content="${esc(value)}" />`);
  }
  return html;
}

const NAV = [
  ["/", "Главная"], ["/blog", "Блог"], ["/natal-chart-calculator", "Натальная карта"],
  ["/matrica-sudby-rasschitat", "Матрица судьбы"], ["/astrologicheskaya-sovmestimost", "Совместимость"],
];
const LEGAL = [["/dataprocessingpolicy", "Политика обработки данных"], ["/publicoffer", "Публичная оферта"]];
export const fallbackLinks = [...NAV, ...LEGAL].map(([href]) => href);
const EMPTY_ROOT = '<div id="root"></div>';

// What a reader or a robot sees before the app's scripts start: the page's heading and summary
// inside real header, main and footer landmarks. The app replaces it as soon as it loads.
export function renderBody(html, { heading, text } = {}) {
  if (!html.includes(EMPTY_ROOT)) return html;
  const links = (items) => items.map(([href, label]) => `<a href="${href}" style="color:#7c3aed;text-decoration:none;margin-right:16px;white-space:nowrap;display:inline-block;line-height:1.9">${label}</a>`).join("");
  const main = (heading ? `<h1 style="font-size:28px;line-height:1.25;margin:0 0 16px">${esc(heading)}</h1>` : "")
    + (text ? `<p style="font-size:17px;line-height:1.6;margin:0;color:#4b4453">${esc(text)}</p>` : "");
  const body = `<div style="max-width:760px;margin:0 auto;padding:24px 16px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1b1720">`
    + `<header style="margin-bottom:32px"><a href="/" style="font-weight:700;font-size:20px;color:#1b1720;text-decoration:none;display:block;margin-bottom:12px">НейроДзен</a><nav>${links(NAV)}</nav></header>`
    + `<main>${main}</main>`
    + `<footer style="margin-top:40px;font-size:14px"><p style="margin:0 0 8px;color:#6b6472">© НейроДзен</p>${links(LEGAL)}</footer></div>`;
  return html.replace(EMPTY_ROOT, () => `<div id="root">${body}</div>`);
}

const withoutBrand = (title) => title?.replace(/\s*[|—–-]\s*Нейро[Дд]зен\s*$/, "");

export async function prerenderHead({ root = process.cwd(), outDir = "dist", logger = console } = {}) {
  const read = (p) => readFile(resolve(root, p), "utf8");
  const template = await read(join(outDir, "index.html"));
  const appSource = await read("src/App.tsx");
  const routes = parseRoutes(appSource);
  const catalog = parseCatalog(await read("src/data/blogPosts.ts"));
  const done = new Set();
  const skipped = [];
  for (const { path, file } of routes) {
    let source = "";
    for (const ext of [".tsx", ".jsx", "/index.tsx"]) {
      try { source = await read(join("src", `${file}${ext}`)); break; } catch { /* next */ }
    }
    const fromCatalog = catalog.get(path) ?? {};
    const head = { ...extractHead(source) };
    head.title ??= (fromCatalog.title ?? head.heading) && `${fromCatalog.title ?? head.heading} | НейроДзен`;
    head.description ??= fromCatalog.description;
    const target = resolve(root, outDir, `${path.replace(/^\/+|\/+$/g, "")}.html`);
    if (!target.startsWith(resolve(root, outDir))) { skipped.push(path); continue; }
    await mkdir(dirname(target), { recursive: true });
    const page = renderHead(template, path, head);
    await writeFile(target, renderBody(page, { heading: withoutBrand(head.title) ?? head.heading, text: head.description }));
    done.add(path);
  }
  // The home page keeps its own head and gains the same readable body.
  const homeTitle = template.match(/<title>([^<]*)<\/title>/)?.[1];
  const homeText = template.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1];
  await writeFile(resolve(root, outDir, "index.html"), renderBody(template, { heading: homeTitle, text: homeText }));
  // The "not found" page is the signal that every fixed address has its own file, so the
  // server may answer 404 for the rest. It is written only when nothing was left out.
  const missing = literalPaths(appSource).filter((p) => !done.has(p));
  if (missing.length === 0 && done.size > 0) {
    const notFound = renderHead(template, "/404", { title: "Страница не найдена | НейроДзен", robots: "noindex, follow" })
      .replace(/\s*<link\s+rel="canonical"[^>]*>/i, "").replace(/\s*<meta\s+property="og:url"[^>]*>/i, "");
    await writeFile(resolve(root, outDir, "404.html"), renderBody(notFound));
  }
  logger.log(`[prerender-head] wrote ${done.size} pages` + (missing.length ? `, no 404 page; left out ${missing.length}: ${missing.join(", ")}` : ", 404 page ready"));
  return { written: done.size, skipped: missing };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  // A failure here must never block a deployment: the site still works without these files.
  prerenderHead().catch((error) => console.warn(`[prerender-head] skipped: ${error.message}`));
}
