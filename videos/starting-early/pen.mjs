// Project-local B9 pen kit: single-stroke handwritten alphabet, wobble, figure/shape builders.
// All coordinates are logical (360x640 portrait plane, y down). Output scale is applied at render.

// ---------- deterministic RNG ----------
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const R = rng(20261202);
const rr = (a, b) => a + (b - a) * R();

// ---------- glyphs (units: cap height 10, x-height 6, baseline 0, y up) ----------
function A(cx, cy, rx, ry, a0, a1) {
  const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 10));
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + (a1 - a0) * (i / n)) * Math.PI) / 180;
    out.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  return out;
}
const dot = (x, y) => [[x, y], [x + 0.08, y + 0.25]];
const G = {
  a: { w: 7.6, s: [A(3, 3, 3, 3, 25, 385), [[6, 6], [6, 0]]] },
  b: { w: 7.6, s: [[[0, 10], [0, 0]], A(3, 3, 3, 3, 180, -180)] },
  c: { w: 6.8, s: [A(3, 3, 3, 3, 40, 320)] },
  d: { w: 7.6, s: [A(3, 3, 3, 3, 25, 385), [[6, 10], [6, 0]]] },
  e: { w: 7.2, s: [[[0.3, 3], [6, 3], ...A(3, 3, 3, 3, 0, 320)]] },
  f: { w: 5.0, s: [[...A(4.4, 8.6, 1.5, 1.4, 20, 180), [2.9, 0]], [[1.2, 6], [4.8, 6]]] },
  g: { w: 7.6, s: [A(3, 3, 3, 3, 25, 385), [[6, 6], [6, -1.5], ...A(3, -1.5, 3, 2, 0, -160)]] },
  h: { w: 7.6, s: [[[0, 10], [0, 0]], [...A(3, 3.4, 3, 2.6, 180, 0), [6, 0]]] },
  i: { w: 2.6, s: [[[0, 6], [0, 0]], dot(0, 8.2)] },
  j: { w: 4, s: [[[1.6, 6], [1.6, -1.5], ...A(0, -1.5, 1.6, 2, 0, -160)], dot(1.6, 8.2)] },
  k: { w: 6.4, s: [[[0, 10], [0, 0]], [[5, 6], [0.2, 2.4], [5.4, 0]]] },
  l: { w: 2.6, s: [[[0, 10], [0, 0.6], [0.6, 0]]] },
  m: { w: 10.6, s: [[[0, 6], [0, 0]], [...A(2.3, 4, 2.3, 2, 180, 0), [4.6, 0]], [...A(6.9, 4, 2.3, 2, 180, 0), [9.2, 0]]] },
  n: { w: 7.6, s: [[[0, 6], [0, 0]], [...A(3, 3.4, 3, 2.6, 180, 0), [6, 0]]] },
  o: { w: 7.6, s: [A(3, 3, 3, 3, 95, 455)] },
  p: { w: 7.6, s: [[[0, 6], [0, -3.6]], A(3, 3, 3, 3, 180, -180)] },
  q: { w: 7.6, s: [A(3, 3, 3, 3, 25, 385), [[6, 6], [6, -3.6]]] },
  r: { w: 5.2, s: [[[0, 6], [0, 0]], A(3, 3.4, 3, 2.6, 180, 55)] },
  s: { w: 6.4, s: [[...A(2.8, 4.5, 2.5, 1.5, 15, 270), ...A(2.8, 1.5, 2.6, 1.5, 90, -170)]] },
  t: { w: 5.0, s: [[[1.8, 9], [1.8, 1.1], ...A(3.3, 1.1, 1.5, 1.1, 180, 310)], [[0.2, 6], [4.4, 6]]] },
  u: { w: 7.6, s: [[[0, 6], [0, 2.6], ...A(3, 2.6, 3, 2.6, 180, 360), [6, 6]], [[6, 6], [6, 0]]] },
  v: { w: 7.0, s: [[[0, 6], [3, 0], [6, 6]]] },
  w: { w: 10.2, s: [[[0, 6], [2.2, 0], [4.5, 4.8], [6.8, 0], [9, 6]]] },
  x: { w: 7.0, s: [[[0, 6], [6, 0]], [[6, 6], [0, 0]]] },
  y: { w: 7.0, s: [[[0, 6], [3.2, 0.6]], [[6, 6], [3.4, 0], [1.6, -3.6]]] },
  z: { w: 7.0, s: [[[0, 6], [6, 6], [0, 0], [6, 0]]] },
  A: { w: 8.6, s: [[[0, 0], [3.5, 10], [7, 0]], [[1.4, 3.8], [5.6, 3.8]]] },
  B: { w: 7.6, s: [[[0, 0], [0, 10]], [[0, 10], [2.8, 10], ...A(2.8, 7.5, 2.6, 2.5, 90, -90), [0, 5]], [[0, 5], [3.2, 5], ...A(3.2, 2.5, 2.9, 2.5, 90, -90), [0, 0]]] },
  C: { w: 9.6, s: [A(5, 5, 4.8, 5, 50, 310)] },
  D: { w: 8.4, s: [[[0, 0], [0, 10]], [[0, 10], [2, 10], ...A(2, 5, 5, 5, 90, -90), [0, 0]]] },
  E: { w: 7.2, s: [[[5.6, 10], [0, 10], [0, 0], [5.6, 0]], [[0, 5], [4.6, 5]]] },
  F: { w: 6.8, s: [[[5.6, 10], [0, 10], [0, 0]], [[0, 5], [4.6, 5]]] },
  G: { w: 10.6, s: [[...A(5, 5, 4.8, 5, 50, 360), [5.6, 5]]] },
  H: { w: 8.6, s: [[[0, 0], [0, 10]], [[6.6, 0], [6.6, 10]], [[0, 5], [6.6, 5]]] },
  I: { w: 2.6, s: [[[0, 0], [0, 10]]] },
  J: { w: 7.0, s: [[[5, 10], [5, 3], ...A(2.5, 3, 2.5, 3, 0, -180)]] },
  K: { w: 7.6, s: [[[0, 0], [0, 10]], [[6, 10], [0.2, 4], [6.4, 0]]] },
  L: { w: 6.6, s: [[[0, 10], [0, 0], [5.6, 0]]] },
  M: { w: 10.6, s: [[[0, 0], [0.5, 10], [4.5, 3], [8.5, 10], [9, 0]]] },
  N: { w: 9.0, s: [[[0, 0], [0, 10], [7, 0], [7, 10]]] },
  O: { w: 11, s: [A(5, 5, 5, 5, 95, 455)] },
  P: { w: 7.6, s: [[[0, 0], [0, 10], [3, 10], ...A(3, 7.5, 3, 2.5, 90, -90), [0, 5]]] },
  R: { w: 8.0, s: [[[0, 0], [0, 10], [3, 10], ...A(3, 7.5, 3, 2.5, 90, -90), [0, 5]], [[2.6, 5], [6.4, 0]]] },
  S: { w: 8.4, s: [[...A(3.8, 7.5, 3.6, 2.5, 15, 270), ...A(3.8, 2.5, 3.9, 2.5, 90, -170)]] },
  T: { w: 8.0, s: [[[0, 10], [7, 10]], [[3.5, 10], [3.5, 0]]] },
  U: { w: 9.0, s: [[[0, 10], [0, 3.5], ...A(3.5, 3.5, 3.5, 3.5, 180, 360), [7, 10]]] },
  V: { w: 8.6, s: [[[0, 10], [3.5, 0], [7, 10]]] },
  W: { w: 11.6, s: [[[0, 10], [2.5, 0], [5, 8], [7.5, 0], [10, 10]]] },
  Y: { w: 8.6, s: [[[0, 10], [3.5, 5]], [[7, 10], [3.5, 5], [3.5, 0]]] },
  0: { w: 8.4, s: [A(3.5, 5, 3.4, 5, 95, 455)] },
  1: { w: 5.4, s: [[[0.6, 7.8], [2.8, 10], [2.8, 0]]] },
  2: { w: 8.2, s: [[...A(3.4, 7, 3.2, 3, 160, -25), [0, 0], [6.8, 0]]] },
  3: { w: 7.8, s: [[...A(3.2, 7.6, 2.9, 2.4, 150, -90), ...A(3.2, 2.6, 3.4, 2.6, 90, -150)]] },
  4: { w: 8.0, s: [[[5, 0], [5, 10], [0, 3], [7, 3]]] },
  5: { w: 7.8, s: [[[6.2, 10], [1, 10], [0.5, 5.8], ...A(3.2, 3.1, 3.3, 3.1, 125, -150)]] },
  6: { w: 7.8, s: [[...A(5, 4, 4.8, 6, 75, 180), ...A(3.3, 3, 3.3, 3, 180, 540)]] },
  7: { w: 7.6, s: [[[0, 10], [6.6, 10], [2.4, 0]]] },
  8: { w: 7.6, s: [A(3.3, 7.5, 2.7, 2.5, -90, 270), A(3.3, 2.5, 3.3, 2.5, 90, 450)] },
  9: { w: 7.8, s: [A(3.3, 7, 3.3, 3, 0, 362), [[6.6, 7], [6.2, 0]]] },
  '.': { w: 3.0, s: [dot(0.4, 0)] },
  ',': { w: 3.0, s: [[[0.8, 0.6], [0, -1.8]]] },
  '?': { w: 6.8, s: [[...A(3, 7.5, 3, 2.5, 160, -70), [3, 3.6]], dot(3, 0)] },
  '!': { w: 3.0, s: [[[0.5, 10], [0.5, 3]], dot(0.5, 0)] },
  '-': { w: 5.4, s: [[[0, 4], [4, 4]]] },
  "'": { w: 2.6, s: [[[0.5, 10], [0.3, 7.6]]] },
  '…': { w: 9.0, s: [dot(0.4, 0), dot(3.2, 0), dot(6, 0)] },
  '$': { w: 7.6, s: [[...A(3.4, 6.6, 3, 1.9, 15, 270), ...A(3.4, 2.9, 3.1, 1.9, 90, -170)], [[3.5, 10], [3.4, -1]]] },
  '%': { w: 8.0, s: [[[6.2, 10], [0, 0]], A(1.4, 8.3, 1.4, 1.6, 90, 450), A(5.2, 1.7, 1.4, 1.6, 90, 450)] },
  '/': { w: 6.0, s: [[[0, -0.5], [4.6, 10]]] },
  '×': { w: 7.0, s: [[[0, 1], [5, 6]], [[5, 1], [0, 6]]] },
  '+': { w: 7.0, s: [[[0, 3.5], [5, 3.5]], [[2.5, 1], [2.5, 6]]] },
  ':': { w: 3.0, s: [dot(0.4, 5), dot(0.4, 0)] },
  '(': { w: 4.0, s: [A(4, 4, 3, 6.5, 125, 235)] },
  ')': { w: 4.0, s: [A(-1, 4, 3, 6.5, 55, -55)] },
  ' ': { w: 4.2, s: [] },
};

export function measure(str, cap) {
  let w = 0;
  for (const ch of str) w += (G[ch] || G[' ']).w + (/[A-Z]/.test(ch) ? 1 : 0);
  return (w - 1.6) * (cap / 10);
}

// returns array of strokes (each: {pts, glyph, word})
export function text(str, x, yb, cap, { align = 'left', jitter = 0.25 } = {}) {
  const s = cap / 10;
  if (align === 'center') x -= measure(str, cap) / 2;
  if (align === 'right') x -= measure(str, cap);
  const out = [];
  let word = 0;
  for (const ch of str) {
    const g = G[ch];
    if (!g) throw new Error(`missing glyph ${JSON.stringify(ch)}`);
    if (ch === ' ') { word++; x += g.w * s; continue; }
    const dy = rr(-0.25, 0.25) * s, slant = rr(-0.04, 0.03);
    for (const st of g.s) {
      out.push({
        pts: st.map(([gx, gy]) => [x + (gx + gy * slant) * s + rr(-jitter, jitter) * s * 0.3, yb - gy * s + dy + rr(-jitter, jitter) * s * 0.3]),
        kind: 'glyph', word,
      });
    }
    x += (g.w + (/[A-Z]/.test(ch) ? 1 : 0)) * s;
  }
  return out;
}

// ---------- geometry ----------
export function arc(cx, cy, rx, ry, a0, a1, step = 8) {
  // y-down degrees, clockwise visually for increasing angle
  const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / step));
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + (a1 - a0) * (i / n)) * Math.PI) / 180;
    out.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  return out;
}

export function polyLen(pts) {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return L;
}

// resample polyline at spacing and add low-frequency perpendicular wobble
export function wobble(pts, amp = 0.45, spacing = 2.5) {
  const L = polyLen(pts);
  if (L < 1e-6) return pts;
  const n = Math.max(2, Math.ceil(L / spacing));
  const res = [];
  let seg = 1, acc = 0;
  const segLen = (i) => Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  for (let k = 0; k <= n; k++) {
    const d = (L * k) / n;
    while (seg < pts.length - 1 && acc + segLen(seg) < d) { acc += segLen(seg); seg++; }
    const sl = segLen(seg) || 1e-6;
    const u = Math.min(1, Math.max(0, (d - acc) / sl));
    const [x0, y0] = pts[seg - 1], [x1, y1] = pts[seg];
    res.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, (x1 - x0) / sl, (y1 - y0) / sl]);
  }
  const p1 = rr(0, 6.28), p2 = rr(0, 6.28), f1 = rr(0.035, 0.06), f2 = rr(0.09, 0.15);
  return res.map(([x, y, tx, ty], k) => {
    const d = (L * k) / n;
    const env = Math.min(1, d / 6, (L - d) / 6) * 0.6 + 0.4;
    const o = amp * env * (Math.sin(d * f1 + p1) * 0.7 + Math.sin(d * f2 + p2) * 0.3);
    return [x - ty * o, y + tx * o];
  });
}

export const line = (x0, y0, x1, y1) => [[x0, y0], [x1, y1]];

export function circle(cx, cy, r, start = -100, sweep = 372) {
  // slightly irregular hand-drawn circle with overlap
  const out = [];
  const n = Math.ceil(sweep / 6);
  const k1 = rr(0.02, 0.05), ph = rr(0, 6.28);
  for (let i = 0; i <= n; i++) {
    const a = ((start + (sweep * i) / n) * Math.PI) / 180;
    const rad = r * (1 + k1 * Math.sin(2 * a + ph) - 0.015 * (i / n));
    out.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
  }
  return out;
}

export function box(x0, y0, x1, y1) {
  return [[x0 + 1, y0], [x1, y0 + 0.5], [x1 - 0.5, y1], [x0, y1 - 0.4], [x0 + 0.4, y0 - 1.2]];
}

export function arrow(x0, y0, x1, y1, head = 7) {
  const a = Math.atan2(y1 - y0, x1 - x0);
  const h1 = [x1 - head * Math.cos(a - 0.45), y1 - head * Math.sin(a - 0.45)];
  const h2 = [x1 - head * Math.cos(a + 0.45), y1 - head * Math.sin(a + 0.45)];
  return [[[x0, y0], [x1, y1]], [h1, [x1, y1], h2]];
}

// round-headed stick figure: ordered strokes, semantic order head → face → body → limbs
export function stickman(cx, hy, { r = 21, arms = 'down', smile = true, pony = false, armTo = null } = {}) {
  const st = [];
  const neck = hy + r, hip = hy + r + 56, foot = hip + 48;
  st.push({ pts: circle(cx, hy, r), part: 'head' });
  st.push({ pts: [[cx - 7, hy - 6], [cx - 7.3, hy + 1]], part: 'eye', amp: 0.1 });
  st.push({ pts: [[cx + 7, hy - 6], [cx + 6.7, hy + 1]], part: 'eye', amp: 0.1 });
  if (smile) st.push({ pts: arc(cx, hy + 3, 8, 6.5, 30, 150), part: 'mouth', amp: 0.15 });
  if (pony) st.push({ pts: [[cx + r * 0.62, hy - r * 0.78], [cx + r + 9, hy - r * 0.55], [cx + r + 12, hy - 2], [cx + r + 6, hy + 8]], part: 'hair', amp: 0.3 });
  st.push({ pts: [[cx, neck], [cx + 0.8, hip]], part: 'body' });
  const sh = neck + 12;
  const left = armTo?.left || [cx - 22, sh + 30];
  const right = armTo?.right || [cx + 22, sh + 30];
  st.push({ pts: [[cx, sh], [(cx + left[0]) / 2 - 2, (sh + left[1]) / 2 + 2], left], part: 'arm' });
  st.push({ pts: [[cx, sh], [(cx + right[0]) / 2 + 2, (sh + right[1]) / 2 + 2], right], part: 'arm' });
  st.push({ pts: [[cx - 14, foot], [cx + 0.8, hip], [cx + 15, foot]], part: 'legs' });
  return st;
}
