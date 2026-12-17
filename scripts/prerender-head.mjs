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
  for (const m of appSource.matchAll(/^import\s+(\w+)\s+from\s+["'](\.\/pages\/[^"']+)["'];?\s*$/gm)) imports.set(m[1], m[2]);
  const routes = [];
  for (const m of appSource.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<(\w+)\s*\/>\}\s*\/>/g)) {
    const [, path, component] = m;
    if (path === "/" || /[:*]/.test(path) || !imports.has(component)) continue;
    routes.push({ path, file: imports.get(component) });
  }
  return routes;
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
  let html = template;
  html = setTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`);
  html = setTag(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${esc(url)}" />`);
  const metas = [
    ["name", "description", description],
    ["property", "og:url", url],
    ["property", "og:title", head.ogTitle ?? title],
    ["property", "og:description", head.ogDescription ?? description],
    ["name", "twitter:title", head.ogTitle ?? title],
    ["name", "twitter:description", head.ogDescription ?? description],
    ["property", "og:type", head.ogType],
    ["property", "og:image", head.ogImage],
    ["name", "twitter:image", head.ogImage],
    ["name", "robots", head.robots],
  ];
  for (const [attr, key, value] of metas) {
    if (!value) continue;
    html = setTag(html, metaPattern(attr, key), `<meta ${attr}="${key}" content="${esc(value)}" />`);
  }
  return html;
}

export async function prerenderHead({ root = process.cwd(), outDir = "dist", logger = console } = {}) {
  const read = (p) => readFile(resolve(root, p), "utf8");
  const template = await read(join(outDir, "index.html"));
  const routes = parseRoutes(await read("src/App.tsx"));
  const catalog = parseCatalog(await read("src/data/blogPosts.ts"));
  let written = 0;
  const skipped = [];
  for (const { path, file } of routes) {
    let source = "";
    for (const ext of [".tsx", ".jsx", "/index.tsx"]) {
      try { source = await read(join("src", `${file}${ext}`)); break; } catch { /* next */ }
    }
    const fromCatalog = catalog.get(path) ?? {};
    const head = { ...extractHead(source) };
    head.title ??= fromCatalog.title && `${fromCatalog.title} | НейроДзен`;
    head.description ??= fromCatalog.description;
    if (!head.title || !head.description) { skipped.push(path); continue; }
    const target = resolve(root, outDir, `${path.replace(/^\/+|\/+$/g, "")}.html`);
    if (!target.startsWith(resolve(root, outDir))) { skipped.push(path); continue; }
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, renderHead(template, path, head));
    written += 1;
  }
  logger.log(`[prerender-head] wrote ${written} pages` + (skipped.length ? `, skipped ${skipped.length}: ${skipped.join(", ")}` : ""));
  return { written, skipped };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  // A failure here must never block a deployment: the site still works without these files.
  prerenderHead().catch((error) => console.warn(`[prerender-head] skipped: ${error.message}`));
}
