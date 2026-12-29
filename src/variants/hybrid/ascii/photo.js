// A photo that dissolves into characters and back. live: { img, on }
import { DIM, INK, HOT } from './AsciiCanvas';

export const photo = () => {
  let p = 0; let cells = null; let key = '';
  const sample = (img, g) => {
    const c = document.createElement('canvas');
    c.width = g.cols; c.height = g.rows;
    const x = c.getContext('2d', { willReadFrequently: true });
    // Closer than the photo's own crop, so the face gets enough characters to read.
    const W = img.naturalWidth; const H = img.naturalHeight;
    const s = Math.max((g.cols * g.cw) / W, (g.rows * g.ch) / H) * 1.95;
    const w = (g.cols * g.cw) / s; const h = (g.rows * g.ch) / s;
    x.drawImage(img, W * 0.507 - w / 2, (H - h) * 0.36, w, h, 0, 0, g.cols, g.rows);
    const d = x.getImageData(0, 0, g.cols, g.rows).data;
    const lum = []; const warm = [];
    for (let i = 0; i < d.length; i += 4) {
      lum.push((0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]) / 255);
      const px = ((i / 4) % g.cols) / g.cols - 0.5;
      warm.push(d[i] - d[i + 2] > 34 && Math.abs(px) > 0.24); // city lights, not skin
    }
    const sorted = [...lum].sort((a, b) => a - b);
    const lo = sorted[Math.floor(sorted.length * 0.05)]; const hi = sorted[Math.floor(sorted.length * 0.97)];
    return { warm, lum: lum.map((v) => Math.min(1, Math.max(0, (v - lo) / (hi - lo || 1))) ** 0.75) };
  };
  return (g, { t, dt, live, still }) => {
    const { img, on } = live;
    if (!img || !img.complete || !img.naturalWidth) return false;
    const k = `${g.cols}x${g.rows}`;
    if (k !== key) { cells = sample(img, g); key = k; }
    p = still ? Number(Boolean(on)) : Math.min(1, Math.max(0, p + (on ? dt : -dt) / 0.7));
    if (p === 0) return false;
    for (let y = 0; y < g.rows; y += 1) {
      for (let x = 0; x < g.cols; x += 1) {
        const i = y * g.cols + x;
        const noise = Math.abs(Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1;
        const edge = p * 1.35 - (y / g.rows) - noise * 0.3; // sweeps down with a ragged front
        if (edge < 0) continue;
        g.solid[i] = 1;
        if (edge < 0.09 && p < 1) { g.put(x, y, '#', HOT); continue; }
        const shimmer = still ? 0 : 0.05 * Math.sin(t * 3 + noise * 40);
        const l = cells.lum[i] + shimmer;
        g.shade(x, y, l, cells.warm[i] && l > 0.4 ? HOT : l > 0.42 ? INK : DIM);
      }
    }
    return true;
  };
};
