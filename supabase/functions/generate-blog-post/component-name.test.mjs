import assert from "node:assert/strict";
import test from "node:test";
import { pascalCase } from "./component-name.mjs";

test("numeric house article slug produces a legal React identifier", () => {
  assert.equal(pascalCase("5-dom-i-7-dom-roman-ili-seryeznye-otnosheniya"), "Article5DomI7DomRomanIliSeryeznyeOtnosheniya");
});

test("existing alphabetic component names remain unchanged", () => {
  assert.equal(pascalCase("goroskop-na-3-dekabrya-2026"), "GoroskopNa3Dekabrya2026");
});

test("empty or fully stripped names still produce legal identifiers", () => {
  assert.equal(pascalCase(""), "Article");
  assert.equal(pascalCase("---"), "Article");
  assert.equal(pascalCase("123"), "Article123");
});