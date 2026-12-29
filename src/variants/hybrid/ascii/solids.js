// Solid objects for AsciiCanvas: small signed-distance shapes, lit from the upper left.
import { DIM, INK, HOT } from './AsciiCanvas';

const { abs, cos, sin, max, min, sqrt } = Math;
const hypot = (a, b, c = 0) => sqrt(a * a + b * b + c * c); // Math.hypot is several times slower
const LIGHT = [-0.48, 0.66, 0.58];

const box = (x, y, z, a, b, c) => {
  const dx = abs(x) - a; const dy = abs(y) - b; const dz = abs(z) - c;
  return hypot(max(dx, 0), max(dy, 0), max(dz, 0)) + min(max(dx, dy, dz), 0);
};
const cyl = (x, y, z, r, h) => {
  const dr = hypot(x, z) - r; const dy = abs(y) - h;
  return hypot(max(dr, 0), max(dy, 0)) + min(max(dr, dy), 0);
};

// Marches one ray per character. `bound` is a radius that contains the whole object.
// `mat(p, n, lum)` may return a tone, or [char, tone].
export function render(g, sdf, { yaw = 0, pitch = 0.42, scale = 1.35, cx = 0, cy = 0, bound = 1.4, mat }) {
  const c1 = cos(yaw); const s1 = sin(yaw); const c2 = cos(pitch); const s2 = sin(pitch);
  // View vector to object space: undo the tilt, then the turn.
  const obj = (x, y, z) => { const y1 = y * c2 + z * s2; const z1 = -y * s2 + z * c2; return [x * c1 - z1 * s1, y1, x * s1 + z1 * c1]; };
  const d = obj(0, 0, -1);
  const l = obj(...LIGHT);
  const e = 0.012;
  const n = [0, 0, 0];
  for (let row = 0; row < g.rows; row += 1) {
    for (let col = 0; col < g.cols; col += 1) {
      const vx = (g.ux(col) - cx) * scale; const vy = (g.uy(row) - cy) * scale;
      const deep = bound * bound - vx * vx - vy * vy;
      if (deep <= 0) continue;
      const near = sqrt(deep);
      const o = obj(vx, vy, near);
      let t = 0; let hit = false;
      for (let i = 0; i < 40 && t < near * 2; i += 1) {
        const k = sdf(o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t);
        if (k < 0.008) { hit = true; break; }
        t += k * 0.92;
      }
      if (!hit) continue;
      const p = [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t];
      const k1 = sdf(p[0] + e, p[1] - e, p[2] - e); const k2 = sdf(p[0] - e, p[1] - e, p[2] + e);
      const k3 = sdf(p[0] - e, p[1] + e, p[2] - e); const k4 = sdf(p[0] + e, p[1] + e, p[2] + e);
      n[0] = k1 - k2 - k3 + k4; n[1] = k3 - k1 - k2 + k4; n[2] = k2 - k1 - k3 + k4;
      const len = sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]) || 1; n[0] /= len; n[1] /= len; n[2] /= len;
      const facing = -(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]);
      const lum = 0.14 + 0.72 * max(0, n[0] * l[0] + n[1] * l[1] + n[2] * l[2]) + 0.5 * (1 - max(0, facing)) ** 3;
      const m = mat && mat(p, n, lum);
      if (Array.isArray(m)) g.put(col, row, m[0], m[1]);
      else g.shade(col, row, lum, m || INK);
    }
  }
}

// Turns while `live.on`, otherwise coasts to a stop and lets the loop sleep.
function turntable(start, speed) {
  let yaw = start; let v = 0;
  return ({ dt, live, still }) => {
    const want = live.on && !still ? speed : 0;
    v += (want - v) * min(1, dt * 4);
    yaw += v * dt;
    return [yaw, live.on || abs(v) > 0.02];
  };
}

export const server = () => {
  const turn = turntable(0.62, 1.1);
  const sdf = (x, y, z) => {
    const slot = ((y + 1) * 2) % 0.5 - 0.25; // four units with a gap between them
    return max(box(x, y, z, 0.72, 0.98, 0.6) - 0.02, abs(z) > 0.52 && abs(x) < 0.66 ? 0.05 - abs(slot) : -1);
  };
  return (g, f) => {
    const [yaw, moving] = turn(f);
    render(g, sdf, { yaw, pitch: 0.34, scale: 1.4, mat: (p, n) => {
      if (n[2] < 0.6) return INK;
      const unit = Math.floor((p[1] + 1) * 4);
      if (p[0] > 0.32 && p[0] < 0.56) return ['@', f.live.on && Math.floor(f.t * 5 + unit * 1.7) % 3 === 0 ? INK : HOT];
      return INK;
    } });
    return moving;
  };
};

export const database = () => {
  const turn = turntable(0.5, 1.2);
  const sdf = (x, y, z) => min(cyl(x, y - 0.66, z, 0.8, 0.24), cyl(x, y, z, 0.8, 0.24), cyl(x, y + 0.66, z, 0.8, 0.24));
  return (g, f) => {
    const [yaw, moving] = turn(f);
    render(g, sdf, { yaw, pitch: 0.42, scale: 1.4, mat: (p, n) => {
      const a = Math.atan2(p[0], p[2]);
      return abs(n[1]) < 0.5 && abs(((p[1] + 0.99) % 0.66) - 0.33) < 0.1 && a > -0.35 && a < 0.35 ? ['@', HOT] : INK;
    } });
    return moving;
  };
};

// A parcel riding a belt: the parcel moves, the view stays put.
export const conveyor = () => {
  let x0 = 0.1; let v = 0;
  return (g, f) => {
    v += ((f.live.on && !f.still ? 0.95 : 0) - v) * min(1, f.dt * 4);
    x0 += v * f.dt; if (x0 > 2.2) x0 = -2.2;
    const px = x0;
    const sdf = (x, y, z) => min(
      box(x, y + 0.5, z, 1.75, 0.1, 0.56) - 0.03,
      box(x - px, y + 0.02, z, 0.42, 0.34, 0.38) - 0.02,
      box(abs(x) - 1.3, y + 0.86, z, 0.07, 0.28, 0.46),
    );
    render(g, sdf, { yaw: -0.55, pitch: 0.5, scale: 1.25, cy: 0.12, bound: 2.1, mat: (p, n) => {
      if (p[1] > -0.36) return abs(p[2]) < 0.1 && n[1] > 0.5 ? HOT : INK;
      if (n[1] > 0.6) return [Math.floor((p[0] - f.t * v) * 7) % 2 ? '=' : '-', DIM];
      return DIM;
    } });
    return f.live.on || abs(v) > 0.02;
  };
};

// The model: a restless orb whose peaks run hot.
export const orb = () => {
  let a = 1.4; let v = 0;
  return (g, f) => {
    v += ((f.live.on && !f.still ? 1 : 0) - v) * min(1, f.dt * 4);
    a += v * f.dt * 1.6;
    const wob = (x, y, z) => sin(4.2 * x + a) * sin(4.2 * y + a * 0.7) * sin(4.2 * z - a);
    render(g, (x, y, z) => (hypot(x, y, z) - 0.86 - 0.2 * wob(x, y, z)) * 0.7, {
      yaw: a * 0.4, pitch: 0.3, scale: 1.25, mat: (p) => (wob(...p) > 0.32 ? HOT : INK),
    });
    return f.live.on || abs(v) > 0.02;
  };
};

// Espresso cup on a saucer. Steam thickens while `live.on`.
export const cup = () => {
  let heat = 0.35; let st = 0;
  const sdf = (x, y, z) => {
    const r = 0.56 + 0.2 * (y + 0.5);
    const wall = max(cyl(x, y, z, r, 0.5), -max(hypot(x, z) - r + 0.08, 0.3 - y));
    const handle = hypot(hypot(x - 0.72, (y - 0.02) * 0.85) - 0.29, z) - 0.075;
    return min(wall, max(handle, 0.6 - x), cyl(x, y + 0.56, z, 0.92, 0.03));
  };
  return (g, f) => {
    heat += ((f.live.on ? 1 : 0.35) - heat) * min(1, f.dt * 3);
    st += f.dt * (1.1 + heat * 2);
    render(g, sdf, { yaw: 0.25 + (f.still ? 0 : 0.3 * sin(f.t * 0.6)), pitch: 0.4, scale: 1.3, cy: -0.36, cx: -0.08, mat: (p, n) => {
      if (n[1] > 0.8 && p[1] > 0.2 && p[1] < 0.4 && hypot(p[0], p[2]) < 0.66) return ['~', HOT];
      return p[1] < -0.5 ? DIM : INK;
    } });
    const top = g.fromUnit(0, 0.2)[1];
    for (let y = top; y >= 0; y -= 1) {
      const up = (top - y) / (top || 1);
      for (let k = -1; k <= 1; k += 1) {
        const x = Math.round(g.cols * 0.47 + k * g.cols * 0.1 + sin(up * 5 - st * 1.6 + k * 2.1) * (0.6 + up * 2.2));
        const live = sin(up * 7 - st * 2.4 + k * 1.9) + heat * 1.5 - up * 1.4;
        if (live > 0.3) g.put(x, y, live > 1.3 ? '$' : live > 0.8 ? '(' : live > 0.5 ? ':' : '.', live > 1 ? INK : DIM);
      }
    }
    return true;
  };
};

// The parcel in Contact. live.stage: idle (open, tumbling) -> sending (flaps close, tape
// runs) -> sent (it leaves, and a fresh one drops in).
export const parcel = () => {
  const A = 0.95; const B = 0.6; const C = 0.7;
  let yaw = 0.6; let shut = 0; let out = 0; let stage = 'idle'; let since = 0; let rest = false;
  const flap = (u, y, w, len, half, ang) => {
    // Hinged at the top edge, u pointing inward over the opening.
    const cu = cos(ang); const su = sin(ang);
    const a = u * cu + (y - B) * su; const b = -u * su + (y - B) * cu;
    return box(a - len / 2, b, w, len / 2, 0.02, half);
  };
  const sdf = (x, y, z) => {
    if (shut >= 0.67) return box(x, y - 0.01, z, A, B + 0.01, C);
    const ang = (1 - min(1, shut * 1.5)) * 2.35;
    const body = max(box(x, y, z, A, B, C), -box(x, y - 0.12, z, A - 0.07, B, C - 0.07));
    return min(body, flap(z + C, y, x, C * 0.98, A - 0.02, ang), flap(C - z, y, x, C * 0.98, A - 0.02, ang),
      flap(x + A, y, z, 0.5, C - 0.05, ang), flap(A - x, y, z, 0.5, C - 0.05, ang));
  };
  return (g, f) => {
    const want = f.live.stage || 'idle';
    if (want !== stage) { stage = want; since = 0; rest = false; }
    since += f.dt;
    const closing = stage !== 'idle' && !rest;
    if (f.still) { shut = closing ? 1 : 0; out = 0; } else {
      shut = closing ? min(1, shut + f.dt / 0.9) : max(0, shut - f.dt / 0.5);
      if (stage === 'sent' && !rest && shut >= 1 && since > 0.5) {
        out += f.dt * (0.4 + out * 5);
        if (out > 3.4) { rest = true; out = -2.4; shut = 0; }
      } else if (out < 0) out = min(0, out + f.dt * 3.4);
      else if (stage !== 'sent' && !rest) out = 0;
      yaw += f.dt * (closing ? 1.5 : 0.45);
    }
    const tape = max(0, (shut - 0.66) / 0.34);
    render(g, sdf, {
      yaw: yaw + f.drag.yaw, pitch: 0.52 + (f.still ? 0 : 0.1 * sin(f.t * 0.7)), scale: 1.55, bound: shut >= 0.67 ? 1.34 : 1.9,
      cx: out > 0 ? out * 0.9 : 0, cy: (out > 0 ? out * 0.45 : -out * 0.8) - 0.1,
      mat: (p, n) => {
        const [x, y, z] = p;
        if (y > B - 0.05 && n[1] > 0.7 && tape && abs(z) < 0.13 && x < -A + tape * 2 * A) return ['=', HOT];
        if (tape >= 1 && abs(n[0]) > 0.7 && abs(z) < 0.13 && y > 0.18) return ['=', HOT];
        if (n[2] > 0.7 && z > C - 0.05 && y < B - 0.1) {
          // Shipping label: outline, barcode, and an address line.
          const u = x + 0.05; const v = y + 0.08;
          if (abs(u) < 0.62 && abs(v) < 0.36) {
            if (abs(u) > 0.56 || abs(v) > 0.3) return ['+', HOT];
            if (v > 0.12) return abs(u) < 0.4 ? ['-', HOT] : [' ', HOT];
            if (v < 0.02) return [sin(u * 47) + sin(u * 21) > 0 ? '|' : ' ', HOT];
            return [' ', HOT];
          }
        }
        if (shut < 0.66 && abs(x) < A - 0.06 && abs(z) < C - 0.06 && y < B - 0.05) return DIM;
        return INK;
      },
    });
    return true;
  };
};

