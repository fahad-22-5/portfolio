// A flat country map with one city pinned. While live.on, red floods out from the city.
import { DIM, INK, HOT } from './AsciiCanvas';
import { USA, UK, within } from './places';

const country = (shape, city) => () => {
  const all = shape.flat();
  const lons = all.map((p) => p[0]); const lats = all.map((p) => p[1]);
  const [w, e, s, n] = [Math.min(...lons), Math.max(...lons), Math.min(...lats), Math.max(...lats)];
  const squash = Math.cos(((s + n) / 2) * (Math.PI / 180));
  const reach = Math.max(...all.map(([x, y]) => Math.hypot((x - city.lon) * squash, y - city.lat)));
  let flood = 0; let cells = null; let key = '';

  return (g, { dt, live, still }) => {
    const half = (g.cols * g.cw) / (g.rows * g.ch); // half-width in units of the half-height
    const deg = Math.max((n - s) / 1.88, ((e - w) * squash) / (half * 1.94)); // degrees per unit
    const k = `${g.cols}x${g.rows}`;
    if (k !== key) {
      key = k; cells = [];
      for (let y = 0; y < g.rows; y += 1) {
        for (let x = 0; x < g.cols; x += 1) {
          const lon = (w + e) / 2 + (g.ux(x) * deg) / squash; const lat = (s + n) / 2 + g.uy(y) * deg;
          if (within(shape, lon, lat)) cells.push([x, y, Math.hypot((lon - city.lon) * squash, lat - city.lat) / reach]);
        }
      }
    }
    const want = live.on ? 1.1 : 0;
    const step = still ? 2 : dt / 0.7;
    flood = flood < want ? Math.min(want, flood + step) : Math.max(want, flood - step);
    cells.forEach(([x, y, d]) => {
      const front = flood > 0 && Math.abs(d - flood) < 0.07;
      if (d < flood) g.put(x, y, front ? '@' : '#', HOT);
      else g.put(x, y, (x + y * 2) % 3 ? '+' : ':', (x + y * 2) % 3 ? INK : DIM);
    });
    // The pin and its name, cut out of the map so they stay readable on red.
    const [px, py] = g.fromUnit(((city.lon - (w + e) / 2) * squash) / deg, (city.lat - (s + n) / 2) / deg);
    const tone = flood > 0.2 ? INK : HOT;
    const label = ` ${city.name} `;
    g.text(px + label.length < g.cols ? px + 1 : px - label.length, py, label, tone);
    g.put(px, py, '@', tone);
    return flood !== want;
  };
};

export const usa = country(USA, { name: 'NEW YORK', lon: -73.9, lat: 40.75 });
export const uk = country(UK, { name: 'LONDON', lon: -0.12, lat: 51.52 });
