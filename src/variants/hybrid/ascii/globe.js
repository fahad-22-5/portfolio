// A turning Earth in characters, with pins and a flight path from home.
import { DIM, INK, HOT } from './AsciiCanvas';
import { INDIA, SPAIN, SAUDI, within } from './places';

const RAD = Math.PI / 180;

// Hand-drawn coastlines, [lon, lat]. Rough on purpose: one character covers about 3 degrees.
const LAND = [
  [[-168, 66], [-156, 71], [-125, 70], [-95, 72], [-80, 73], [-65, 65], [-56, 53], [-60, 47], [-66, 44], [-74, 40], [-76, 35], [-81, 31], [-80, 25], [-83, 29], [-90, 30], [-97, 27], [-97, 20], [-91, 18], [-87, 21], [-88, 16], [-83, 14], [-83, 9], [-78, 9], [-80, 7], [-86, 11], [-95, 16], [-105, 20], [-109, 25], [-117, 33], [-124, 40], [-124, 48], [-133, 56], [-145, 60], [-158, 57], [-164, 55], [-158, 59], [-165, 62]],
  [[-73, 78], [-60, 82], [-30, 83], [-18, 78], [-22, 70], [-40, 65], [-44, 60], [-53, 66], [-56, 74]],
  [[-78, 8], [-72, 12], [-62, 10], [-50, 2], [-35, -6], [-39, -15], [-48, -27], [-58, -36], [-66, -46], [-68, -54], [-74, -50], [-71, -30], [-70, -18], [-79, -7], [-80, 0]],
  [[-6, 35], [10, 37], [11, 33], [20, 31], [32, 31], [37, 21], [43, 12], [51, 12], [42, -2], [40, -12], [35, -22], [31, -30], [20, -35], [17, -29], [12, -17], [13, -6], [9, 1], [8, 4], [-4, 5], [-9, 5], [-16, 12], [-17, 21], [-10, 30]],
  [[49, -12], [50, -16], [47, -25], [44, -24], [44, -17]],
  [[-9, 43], [-9, 37], [-5, 36], [0, 39], [3, 42], [8, 44], [12, 42], [16, 38], [18, 40], [13, 45], [19, 42], [22, 37], [26, 40], [28, 36.5], [36, 36], [34, 31], [35, 28], [39, 21], [43, 13], [52, 16], [59, 22], [56, 26], [51, 24], [48, 30], [56, 27], [62, 25], [67, 24], [70, 21], [73, 17], [77, 8], [80, 13], [85, 19], [91, 22], [95, 16], [98, 10], [103, 2], [103, 6], [100, 13], [106, 9], [109, 13], [106, 20], [114, 22], [121, 28], [122, 37], [118, 39], [125, 39], [127, 35], [129, 37], [128, 41], [135, 44], [141, 52], [140, 58], [155, 59], [157, 51], [163, 58], [178, 63], [180, 69], [160, 70], [140, 73], [110, 76], [80, 73], [68, 69], [44, 68], [38, 64], [30, 60], [24, 58], [20, 55], [10, 54], [10, 57], [8, 57], [8, 54], [4, 52], [-2, 49], [-5, 48], [-1, 46], [-2, 43.5]],
  [[5, 59], [5, 62], [14, 68], [26, 71], [41, 67], [38, 64], [30, 60], [22, 60], [22, 63], [25, 66], [18, 62], [18, 60], [13, 55.5], [11, 59], [7, 58]],
  [[-5, 50], [1, 51], [0, 53], [-2, 56], [-3, 59], [-6, 57], [-3, 54]],
  [[-10, 52], [-6, 52], [-6, 55], [-9, 54]],
  [[-24, 65], [-18, 66.5], [-14, 65], [-18, 63.5], [-22, 64]],
  [[130, 32], [135, 34], [140, 35], [142, 40], [145, 44], [141, 45], [139, 38], [132, 35]],
  [[80, 6], [82, 7], [80, 10]],
  [[95, 5], [99, 3], [106, -3], [106, -6], [101, -3]],
  [[105, -6], [114, -7], [114, -8.5], [106, -7.5]],
  [[109, 1], [117, 7], [119, 5], [116, -4], [110, -3]],
  [[119, -5], [120, 1], [125, 1], [122, -4]],
  [[120, 18], [122, 18], [126, 8], [122, 7], [121, 13]],
  [[131, -1], [141, -3], [150, -10], [143, -9], [138, -8], [133, -4]],
  [[114, -22], [122, -18], [130, -12], [136, -12], [140, -17], [142, -11], [146, -19], [153, -27], [150, -37], [144, -39], [138, -35], [131, -31], [118, -35], [115, -33]],
  [[173, -35], [178, -38], [174, -42], [168, -46], [167, -45], [172, -41]],
];
const WATER = [
  [[-94, 60], [-88, 64], [-78, 62], [-78, 55], [-82, 52], [-88, 56]],
  [[28, 42], [31, 46], [41, 42], [35, 41.5]],
  [[47, 45], [53, 46], [54, 37], [49, 38]],
];

// 2-degree land map, filled one row at a time from where each coastline crosses it.
let map = null;
function landMap() {
  if (map) return map;
  map = new Uint8Array(180 * 90);
  const fill = (poly, value) => {
    for (let r = 0; r < 90; r += 1) {
      const lat = 89 - r * 2;
      const cuts = [];
      poly.forEach(([x1, y1], i) => {
        const [x2, y2] = poly[(i + 1) % poly.length];
        if ((y1 > lat) !== (y2 > lat)) cuts.push(((x2 - x1) * (lat - y1)) / (y2 - y1) + x1);
      });
      cuts.sort((a, b) => a - b);
      for (let i = 0; i + 1 < cuts.length; i += 2) {
        for (let c = Math.ceil((cuts[i] + 179) / 2); c * 2 - 179 < cuts[i + 1]; c += 1) if (c >= 0 && c < 180) map[r * 180 + c] = value;
      }
    }
  };
  LAND.forEach((p) => fill(p, 1));
  WATER.forEach((p) => fill(p, 0));
  map.fill(1, 80 * 180); // Antarctica
  return map;
}
const isLand = (lat, lon) => {
  const c = Math.floor((((lon + 180) % 360) + 360) % 360 / 2);
  return landMap()[Math.min(89, Math.max(0, Math.floor((90 - lat) / 2))) * 180 + Math.min(179, c)];
};

const vec = ({ lat, lon }) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

export function distanceKm(a, b) {
  const [p, q] = [vec(a), vec(b)];
  return Math.acos(Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2])) * 6371;
}

// Countries that light up when their pin is the destination. The name goes out at sea
// (`sea`, ending there when `before`) so it does not cover the country.
const COUNTRIES = {
  india: { shape: INDIA, name: 'INDIA', sea: { lat: 12, lon: 85 } },
  spain: { shape: SPAIN, name: 'SPAIN', sea: { lat: 40, lon: -10 }, before: true },
  saudi: { shape: SAUDI, name: 'SAUDI ARABIA', sea: { lat: 9, lon: 54 } },
};
Object.values(COUNTRIES).forEach((c) => {
  const lons = c.shape.flat().map((p) => p[0]); const lats = c.shape.flat().map((p) => p[1]);
  c.box = [Math.min(...lons), Math.max(...lons), Math.min(...lats), Math.max(...lats)];
});

// live: { pins: [{ name, country, lat, lon }], home: pin, to: pin | null }
export const globe = () => {
  let lon = 20; let lat = 18; let ready = false; const lit = {};
  return (g, { t, dt, live, still, drag }) => {
    const { pins = [], home, to } = live;
    if (to) {
      // Aim between home and the destination so the whole trip is on the visible side.
      const aimLon = to === home ? home.lon : (home.lon + to.lon * 1.6) / 2.6;
      const aimLat = Math.min(32, to.lat * 0.7);
      const k = still || !ready ? 1 : 1 - Math.exp(-dt * 3);
      const gap = ((((aimLon - lon) % 360) + 540) % 360) - 180;
      lon += gap * k; lat += (aimLat - lat) * k;
    } else if (!still) lon -= dt * 12;
    ready = true;
    const L0 = (lon + (still ? 0 : 7 * Math.sin(t * 0.35)) - drag.yaw * 57) * RAD;
    const P0 = lat * RAD;
    const cl = Math.cos(L0); const sl = Math.sin(L0); const cp = Math.cos(P0); const sp = Math.sin(P0);
    const toView = ([x, y, z]) => { const x1 = x * cl - z * sl; const z1 = x * sl + z * cl; return [x1, y * cp - z1 * sp, y * sp + z1 * cp]; };
    // The destination's whole country lights up, spreading out from the pin.
    const glow = [];
    pins.forEach((pin) => {
      const c = COUNTRIES[pin.country];
      if (!c) return;
      const was = lit[pin.country] || 0;
      const now = still ? Number(pin === to) : Math.min(1, Math.max(0, was + (pin === to ? dt : -dt) / 0.6));
      lit[pin.country] = now;
      const [w, e, s, n] = c.box;
      if (now > 0) glow.push({ ...c, pin, reach: now * Math.hypot(e - w, n - s) });
    });
    const red = (lo, la) => glow.some(({ box: [w, e, s, n], shape, pin, reach }) => lo > w && lo < e && la > s && la < n
      && Math.hypot(lo - pin.lon, la - pin.lat) < reach && within(shape, lo, la));
    const R = Math.min(0.88, (g.cols * g.cw * 0.88) / (g.rows * g.ch));

    for (let row = 0; row < g.rows; row += 1) {
      for (let col = 0; col < g.cols; col += 1) {
        const x = g.ux(col) / R; const y = g.uy(row) / R;
        const r2 = x * x + y * y;
        if (r2 > 1) continue;
        const z = Math.sqrt(1 - r2);
        const y1 = y * cp + z * sp; const z1 = -y * sp + z * cp;
        const la = Math.asin(y1) / RAD; const lo = Math.atan2(x * cl + z1 * sl, -x * sl + z1 * cl) / RAD;
        const land = isLand(la, lo);
        const light = Math.max(0, -0.42 * x + 0.5 * y + 0.76 * z);
        if (red(lo, la)) g.put(col, row, '#', HOT);
        else if (land) g.shade(col, row, 0.3 + 0.75 * light, INK);
        else if (r2 > 0.93) g.put(col, row, ':', DIM);
        else if ((col + row * 2) % 4 === 0) g.put(col, row, light > 0.55 ? '.' : "'", DIM);
      }
    }

    if (home && to && to !== home) {
      const a = vec(home); const b = vec(to);
      const w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
      const at = (s) => {
        const p = Math.sin((1 - s) * w) / Math.sin(w); const q = Math.sin(s * w) / Math.sin(w);
        const up = 1 + 0.22 * w * Math.sin(Math.PI * s);
        const v = toView([a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q]);
        return v[2] > -0.05 ? g.fromUnit(v[0] * up * R, v[1] * up * R) : null;
      };
      const onRed = ([x, y]) => g.glyph[y * g.cols + x] === '#' && g.tone[y * g.cols + x] === HOT;
      for (let i = 0; i <= 60; i += 2) { const c = at(i / 60); if (c && !onRed(c)) g.put(c[0], c[1], '*', HOT); }
      const c = at(still ? 0.5 : (t * 0.28) % 1);
      if (c && !onRed(c)) { g.put(c[0] - 1, c[1], '[', HOT); g.put(c[0], c[1], '#', HOT); g.put(c[0] + 1, c[1], ']', HOT); }
    }

    pins.forEach((pin) => {
      const v = toView(vec(pin));
      if (v[2] < 0.08) return;
      const [x, y] = g.fromUnit(v[0] * R, v[1] * R);
      const active = pin === to;
      const country = lit[pin.country] > 0.3 && COUNTRIES[pin.country];
      const tone = country ? INK : HOT; // cream on the red country
      g.put(x, y, active && !still && Math.floor(t * 2.5) % 2 ? 'O' : '@', tone);
      if (country) {
        const label = ` ${country.name} `;
        const sea = toView(vec(country.sea));
        const [sx, sy] = g.fromUnit(sea[0] * R, sea[1] * R);
        if (sea[2] > 0.08) g.text(country.before ? sx - label.length : sx, sy, label, HOT);
      } else if (active || pin === home) {
        const left = x + pin.name.length + 3 > g.cols;
        g.text(left ? x - pin.name.length - 2 : x + 1, y, ` ${pin.name} `, tone);
      }
    });
    return true;
  };
};
