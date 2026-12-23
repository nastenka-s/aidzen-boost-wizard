// Preserve the entire provider artwork in both a 16:9 card and a central square crop.
export const COVER_LAYOUT = { width: 1600, height: 900, artwork: 840, x: 380, y: 30 };
export function coverLayoutSvg(base64) {
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) throw new Error('Invalid cover PNG base64');
  const { width, height, artwork, x, y } = COVER_LAYOUT;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="bg"><stop stop-color="#16131e"/><stop offset="0.5" stop-color="#393044"/><stop offset="1" stop-color="#16131e"/></linearGradient></defs><rect width="${width}" height="${height}" fill="url(#bg)"/><image x="${x}" y="${y}" width="${artwork}" height="${artwork}" preserveAspectRatio="xMidYMid meet" xlink:href="data:image/png;base64,${base64}"/></svg>`;
}