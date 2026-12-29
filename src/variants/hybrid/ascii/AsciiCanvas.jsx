import React, { useEffect, useRef } from 'react';

// Draws a scene as text characters on a canvas.
//
// A scene is a factory returning draw(g, { t, dt, live, still, drag }). It fills a grid
// of characters, each with a tone, and returns true while it is still moving; the
// loop sleeps once it returns false and wakes when `live` changes.
//
// Colours come from CSS (--ascii-dim / -ink / -hot / -bg on .ascii), so themes just work.

export const DIM = 1;
export const INK = 2;
export const HOT = 3;

const RAMP = ' .,:-=+*#%@';
const FONT = '"IBM Plex Mono", ui-monospace, Consolas, monospace';

function makeGrid(cols, rows, cw, ch) {
  const n = cols * rows;
  const glyph = new Array(n).fill(' ');
  const tone = new Uint8Array(n);
  const solid = new Uint8Array(n);
  return {
    cols, rows, cw, ch, glyph, tone, solid,
    light: false,
    // Cell centre in units where the half-height of the canvas is 1.
    ux: (x) => ((x + 0.5 - cols / 2) * cw * 2) / (rows * ch),
    uy: (y) => (1 - (2 * (y + 0.5)) / rows),
    fromUnit(u, v) { return [Math.floor((u * rows * ch) / (2 * cw) + cols / 2), Math.floor(((1 - v) * rows) / 2)]; },
    clear() { glyph.fill(' '); tone.fill(0); solid.fill(0); },
    put(x, y, c, k = INK) {
      if (x < 0 || y < 0 || x >= cols || y >= rows) return;
      glyph[y * cols + x] = c; tone[y * cols + x] = k;
    },
    // Brightness to character. On paper the ink is dark, so density means shadow.
    shade(x, y, lum, k = INK) {
      const l = Math.min(1, Math.max(0, lum));
      const d = this.light ? 1 - 0.82 * l : 0.08 + 0.92 * l;
      this.put(x, y, RAMP[Math.max(1, Math.min(RAMP.length - 1, Math.round(d * (RAMP.length - 1))))], k);
    },
    text(x, y, s, k = HOT) { for (let i = 0; i < s.length; i += 1) this.put(x + i, y, s[i], k); },
  };
}

export default function AsciiCanvas({ scene, live, size = 9, fps = 15, draggable = false, className = '' }) {
  const ref = useRef(null);
  const liveRef = useRef(live);
  const wakeRef = useRef(() => {});

  useEffect(() => { liveRef.current = live; wakeRef.current(); });

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const draw = scene();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const drag = { on: false, x: 0, yaw: 0, v: 0 };
    let g = null;
    let colors = [];
    let raf = 0;
    let last = 0;
    let cost = 0;
    let t = 0;
    let seen = false;
    let dead = false;

    const readColors = () => {
      const css = getComputedStyle(canvas);
      const v = (n) => css.getPropertyValue(n).trim();
      colors = [v('--ascii-bg'), v('--ascii-dim'), v('--ascii-ink'), v('--ascii-hot')];
      if (g) g.light = v('--ascii-paper') === '1';
    };

    const layout = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `600 ${size}px ${FONT}`;
      ctx.textBaseline = 'middle';
      const cw = ctx.measureText('MMMMMMMMMM').width / 10;
      const ch = size * 1.12;
      g = makeGrid(Math.floor(w / cw), Math.floor(h / ch), cw, ch);
      readColors();
    };

    const paint = () => {
      const { cols, rows, cw, ch, glyph, tone, solid } = g;
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      const ox = (canvas.clientWidth - cols * cw) / 2;
      const oy = (canvas.clientHeight - rows * ch) / 2;
      ctx.fillStyle = colors[0] || '#000';
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          if (!solid[y * cols + x]) continue;
          let e = x; while (e < cols && solid[y * cols + e]) e += 1;
          ctx.fillRect(ox + x * cw - 0.5, oy + y * ch - 0.5, (e - x) * cw + 1, ch + 1);
          x = e;
        }
      }
      // Monospaced, so each row is one string per tone instead of one call per cell.
      for (let k = 1; k <= 3; k += 1) {
        ctx.fillStyle = colors[k] || '#fff';
        for (let y = 0; y < rows; y += 1) {
          let s = '';
          let any = false;
          for (let x = 0; x < cols; x += 1) {
            const i = y * cols + x;
            if (tone[i] === k && glyph[i] !== ' ') { s += glyph[i]; any = true; } else s += ' ';
          }
          if (any) ctx.fillText(s, ox, oy + (y + 0.5) * ch);
        }
      }
    };

    const step = (dt) => {
      t += dt;
      if (!drag.on) { drag.yaw += drag.v * dt; drag.v *= Math.exp(-dt * 2.2); }
      g.clear();
      const moving = draw(g, { t, dt, live: liveRef.current || {}, still: reduced.matches, drag });
      paint();
      return moving || drag.on || Math.abs(drag.v) > 0.02;
    };

    const frame = (now) => {
      raf = 0;
      if (!g || !seen || dead || document.hidden) { last = 0; return; }
      if (last && now - last < Math.max(1000 / fps - 3, cost * 5)) { raf = requestAnimationFrame(frame); return; }
      const dt = last ? Math.min(0.12, (now - last) / 1000) : 1 / fps;
      last = now;
      const began = performance.now();
      const moving = step(dt);
      // Slow devices get fewer frames rather than a busy main thread.
      cost += (performance.now() - began - cost) * 0.2;
      if (moving && !reduced.matches) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const wake = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };
    wakeRef.current = wake;

    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }, { rootMargin: '60px' });
    const ro = new ResizeObserver(() => { layout(); wake(); });
    const mo = new MutationObserver(() => { readColors(); wake(); });
    io.observe(canvas);
    ro.observe(canvas);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    document.addEventListener('visibilitychange', wake);
    reduced.addEventListener?.('change', wake);
    layout();
    document.fonts?.load(`600 ${size}px "IBM Plex Mono"`).then(() => { if (!dead) { layout(); wake(); } }, () => {});

    const down = (e) => { drag.on = true; drag.x = e.clientX; drag.v = 0; canvas.setPointerCapture(e.pointerId); wake(); };
    const move = (e) => {
      if (!drag.on) return;
      const dx = (e.clientX - drag.x) / canvas.clientWidth;
      drag.x = e.clientX; drag.yaw += dx * 4; drag.v = Math.max(-6, Math.min(6, dx * 60));
    };
    const up = () => { drag.on = false; };
    if (draggable) {
      canvas.addEventListener('pointerdown', down);
      canvas.addEventListener('pointermove', move);
      canvas.addEventListener('pointerup', up);
      canvas.addEventListener('pointercancel', up);
    }

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect(); mo.disconnect();
      document.removeEventListener('visibilitychange', wake);
      reduced.removeEventListener?.('change', wake);
      wakeRef.current = () => {};
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
    };
  }, [scene, size, fps, draggable]);

  return <canvas ref={ref} className={`ascii ${draggable ? 'ascii--drag' : ''} ${className}`.replace(/\s+/g, ' ').trim()} aria-hidden="true" />;
}
