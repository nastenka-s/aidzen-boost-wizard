import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { withServiceIntroduction } from './service-introduction.mjs';
import { pascalCase } from './component-name.mjs';

const original = { title: 'Тестовая статья', slug: 'test-introduction', keywords: 'астрология', readingMinutes: 7, metaTitle: 'Тест', metaDescription: 'Описание', intro: ['Исходный лид.'], sections: [{ h2: 'Основной раздел', paragraphs: ['Исходный текст.'] }], faq: [], relatedSlugs: [], conclusion: 'Персональную карту можно рассчитать в Нейродзене. Первые три расчёта бесплатны.' };
const source = fs.readFileSync(new URL('./index.ts', import.meta.url), 'utf8').split('// ============== Handler ==============')[0].replace(/^import .*;\n/gm, '');
const context = vm.createContext({ Deno: { env: { get: () => '' } }, withServiceIntroduction, pascalCase });
vm.runInContext(ts.transpileModule(source + '\nglobalThis.renderers = {buildDzenHtml, buildTsxPage};', { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText, context);
const { buildDzenHtml, buildTsxPage } = context.renderers;

test('new article moves the existing closing prose to the beginning without rewriting the body', () => {
  const a = withServiceIntroduction(original, 'https://aidzen.ru');
  assert.equal(a.intro[0], original.conclusion + ' Рассчитать личный прогноз: https://aidzen.ru');
  assert.equal(a.intro[1], original.intro[0]);
  assert.deepEqual(a.sections, original.sections);
  assert.equal(a.conclusion, '');
  assert.equal(original.conclusion.startsWith('Персональную'), true);
  assert.deepEqual(withServiceIntroduction(a, 'https://aidzen.ru'), a);
});

test('daily forecasts without a service closing get the service introduction and retain all prose', () => {
  const a = withServiceIntroduction({ ...original, conclusion: 'Решения остаются за вами.' }, 'https://aidzen.ru');
  assert.match(a.intro[0], /Нейродзен/);
  assert.match(a.intro[0], /Первые три расчёта бесплатны/);
  assert.equal(a.intro[1], 'Решения остаются за вами.');
  assert.equal(a.conclusion, '');
});

test('new Dzen and static page place service first with clickable introduction and no conclusion', () => {
  const a = withServiceIntroduction(original, 'https://aidzen.ru');
  const html = buildDzenHtml(a, 'https://example.com/cover.png');
  const page = buildTsxPage(a, new Map(), 'https://example.com/cover.png');
  assert(html.indexOf('Нейродзене') < html.indexOf('Основной раздел'));
  assert(html.includes('<h2>Вступление</h2>'));
  assert(html.includes('<a href="https://aidzen.ru">Рассчитать личный прогноз: aidzen.ru</a>'));
  assert(!html.includes('Заключение'));
  assert(page.indexOf('Нейродзен: три бесплатных расчёта') < page.indexOf('Основной раздел'));
  assert(!page.includes('Заключение'));
  assert.equal(page.split('Нейродзен: три бесплатных расчёта').length - 1, 1);
  const parsed = ts.createSourceFile('Article.tsx', page, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  assert.equal(parsed.parseDiagnostics.length, 0);
});

test('unmarked legacy payloads keep the old layout and closing section', () => {
  const html = buildDzenHtml(original, '');
  const page = buildTsxPage(original, new Map(), '');
  assert(!html.includes('<h2>Вступление</h2>'));
  assert(html.includes('<h2>Заключение</h2>'));
  assert(page.indexOf('Нейродзен: три бесплатных расчёта') > page.indexOf('Основной раздел'));
  assert(page.includes('Заключение'));
});

// Feed the actual generated HTML to the browser check without publishing a test article.
if (process.env.INTRO_FIXTURE_PATH) fs.writeFileSync(process.env.INTRO_FIXTURE_PATH, JSON.stringify({
  newHtml: buildDzenHtml(withServiceIntroduction(original, 'https://aidzen.ru'), ''),
  oldHtml: buildDzenHtml(original, ''),
}));