import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { mkdtemp, mkdir, writeFile, cp, access } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseRoutes, extractHead, parseCatalog, renderHead, renderBody, literalPaths, fallbackLinks, prerenderHead } from "./prerender-head.mjs";

const template = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("an article page gets its own title, description and canonical address", () => {
  const head = extractHead(`<Helmet>
    <title>Трин в натальной карте | НейроДзен</title>
    <meta name="description" content="Что такое трин." />
    <link rel="canonical" href="https://www.aidzen.ru/trin" />
    <meta property="og:image" content="https://example.com/a.png" />
  </Helmet>`);
  const html = renderHead(template, "/trin", head);
  assert.equal(html.match(/<title>/g).length, 1);
  assert.match(html, /<title>Трин в натальной карте \| НейроДзен<\/title>/);
  assert.match(html, /<meta name="description" content="Что такое трин." \/>/);
  assert.deepEqual(html.match(/<link rel="canonical"[^>]*>/g), ['<link rel="canonical" href="https://aidzen.ru/trin" />']);
  assert.match(html, /<meta property="og:url" content="https:\/\/aidzen.ru\/trin" \/>/);
  assert.match(html, /<meta property="og:image" content="https:\/\/example.com\/a.png" \/>/);
  assert.equal(html.match(/name="description"/g).length, 1);
  assert.ok(!html.includes("<title>НейроДзен — натальная карта"));
});

test("dynamic, home and unknown routes are not prerendered", () => {
  const routes = parseRoutes(`import A from "./pages/A";
import Live from "./pages/Live";
<Route path="/" element={<A />} />
<Route path="/a-page" element={<A />} />
<Route path="/:slug" element={<Live />} />
<Route path="*" element={<Missing />} />`);
  assert.deepEqual(routes, [{ path: "/a-page", file: "./pages/A" }]);
});

test("computed titles are ignored and quotes are escaped", () => {
  assert.equal(extractHead("<Helmet><title>{title}</title></Helmet>").title, undefined);
  const html = renderHead(template, "/x", { title: 'Знак "Овен" <b>', description: "d" });
  assert.match(html, /<title>Знак &quot;Овен&quot; &lt;b&gt;<\/title>/);
});

test("the blog catalog supplies a fallback title and description", () => {
  const catalog = parseCatalog(`{ title: "Заголовок", desc: "Описание", date: "1", link: "/slug" },`);
  assert.deepEqual(catalog.get("/slug"), { title: "Заголовок", description: "Описание" });
});

test("a description kept in a page constant and JSON-style catalog entries are read", () => {
  const head = extractHead(`const description = "Из константы";
<Helmet><title>T</title><meta name="description" content={description} /></Helmet>`);
  assert.equal(head.description, "Из константы");
  const catalog = parseCatalog(`{ "title": "A", "desc": "B", "date": "1", "link": "/j" }`);
  assert.deepEqual(catalog.get("/j"), { title: "A", description: "B" });
});

test("a page with a non-Latin component name is still found", () => {
  const routes = parseRoutes(`import PоказателиDeneg from "./pages/PоказателиDeneg";
<Route path="/pokazateli" element={<PоказателиDeneg />} />`);
  assert.deepEqual(routes, [{ path: "/pokazateli", file: "./pages/PоказателиDeneg" }]);
});

test("the readable body has one heading inside header, main and footer landmarks", () => {
  const html = renderBody(template, { heading: 'Трин <в> карте', text: "Что такое трин." });
  for (const tag of ["header", "main", "footer", "h1"]) assert.equal(html.match(new RegExp(`<${tag}[ >]`, "g")).length, 1, tag);
  assert.match(html, /<h1[^>]*>Трин &lt;в&gt; карте<\/h1>/);
  assert.ok(!html.includes('<div id="root"></div>'));
});

test("a bare logo is never used as a page's share picture", () => {
  const html = renderHead(template, "/x", { title: "T", description: "d", ogImage: "https://aidzen.ru/logo.png" });
  assert.match(html, /<meta property="og:image" content="https:\/\/aidzen.ru\/og-image.jpg" \/>/);
});

test("the real app: every fixed address gets a file, links exist, and only then a 404 page is written", async () => {
  const root = new URL("..", import.meta.url).pathname;
  const out = await mkdtemp(join(tmpdir(), "prerender-"));
  await cp(join(root, "index.html"), join(out, "index.html"));
  const app = await readFile(join(root, "src/App.tsx"), "utf8");
  const paths = literalPaths(app);
  for (const href of fallbackLinks) assert.ok(href === "/" || paths.includes(href), href);
  const quiet = { log() {} };
  const result = await prerenderHead({ root, outDir: out, logger: quiet });
  assert.deepEqual(result.skipped, []);
  assert.equal(result.written, paths.length);
  const notFound = await readFile(join(out, "404.html"), "utf8");
  assert.match(notFound, /<meta name="robots" content="noindex, follow" \/>/);
  assert.ok(!notFound.includes('rel="canonical"'));
  const blog = await readFile(join(out, "blog.html"), "utf8");
  assert.match(blog, /<link rel="canonical" href="https:\/\/aidzen.ru\/blog" \/>/);
  assert.equal(blog.match(/<h1[ >]/g).length, 1);
  assert.equal((await readFile(join(out, "index.html"), "utf8")).match(/<main>/g).length, 1);
});

test("no 404 page is written when a fixed address has no file", async () => {
  const root = await mkdtemp(join(tmpdir(), "prerender-gap-"));
  await mkdir(join(root, "src/data"), { recursive: true });
  await mkdir(join(root, "dist"));
  await writeFile(join(root, "dist/index.html"), template);
  await writeFile(join(root, "src/data/blogPosts.ts"), "");
  await writeFile(join(root, "src/App.tsx"), `import A from "./pages/A";
<Route path="/a" element={<A />} />
<Route path="/b" element={<Wrapped><A /></Wrapped>} />`);
  const result = await prerenderHead({ root, outDir: "dist", logger: { log() {} } });
  assert.deepEqual(result.skipped, ["/b"]);
  await assert.rejects(access(join(root, "dist/404.html")));
});
