import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parseRoutes, extractHead, parseCatalog, renderHead } from "./prerender-head.mjs";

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
