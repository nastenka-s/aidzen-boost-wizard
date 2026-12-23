import test from 'node:test';
import assert from 'node:assert/strict';
import { COVER_LAYOUT, coverLayoutSvg } from './cover-layout.mjs';

test('Entire original cover fits a Dzen 16:9 preview with margins', () => {
  const { width, height, artwork, x, y } = COVER_LAYOUT;
  assert.equal(width / height, 16 / 9);
  assert.ok(x > 0 && y > 0 && x + artwork < width && y + artwork < height);
});
test('A central square crop preserves every original headline pixel', () => {
  const { width, height, artwork, x, y } = COVER_LAYOUT;
  const left = (width - height) / 2;
  assert.ok(x >= left && x + artwork <= left + height);
  assert.ok(y >= 0 && y + artwork <= height);
});
test('Full artwork is contained, never cropped or distorted, with no new text', () => {
  const svg = coverLayoutSvg('iVBORw0KGgo=');
  assert.match(svg, /preserveAspectRatio="xMidYMid meet"/);
  assert.match(svg, /data:image\/png;base64,iVBORw0KGgo=/);
  assert.ok(!svg.includes('<text'));
  assert.throws(() => coverLayoutSvg('"/><script>'), /Invalid/);
});