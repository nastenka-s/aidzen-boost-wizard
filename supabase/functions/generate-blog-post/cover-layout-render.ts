import { initWasm, Resvg } from 'npm:@resvg/resvg-wasm@2.6.2';
import { COVER_LAYOUT, coverLayoutSvg } from './cover-layout.mjs';

let ready: Promise<void> | undefined;
export async function frameCover(base64: string): Promise<string> {
  const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
  const view = new DataView(bytes.buffer);
  if (bytes.length < 24 || view.getUint32(0) !== 0x89504e47) throw new Error('Invalid cover PNG');
  // Repeated repairs and saved-payload retries must not shrink the image again.
  if (view.getUint32(16) === COVER_LAYOUT.width && view.getUint32(20) === COVER_LAYOUT.height) return base64;
  ready ??= (async () => {
    const response = await fetch('https://unpkg.com/@resvg/resvg-wasm@2.6.2/index_bg.wasm');
    if (!response.ok) throw new Error('Cover renderer unavailable');
    await initWasm(await response.arrayBuffer());
  })();
  await ready;
  const renderer = new Resvg(coverLayoutSvg(base64), { imageRendering: 1 });
  const rendered = renderer.render();
  try {
    const png = rendered.asPng();
    const result = new DataView(png.buffer, png.byteOffset, png.byteLength);
    if (result.getUint32(16) !== COVER_LAYOUT.width || result.getUint32(20) !== COVER_LAYOUT.height) throw new Error('Invalid framed cover dimensions');
    let binary = '';
    for (let offset = 0; offset < png.length; offset += 8192) binary += String.fromCharCode(...png.subarray(offset, offset + 8192));
    return btoa(binary);
  } finally { rendered.free(); renderer.free(); }
}